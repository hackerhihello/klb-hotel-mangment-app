import { it, expect } from "vitest";
import { convexTest } from "convex-test";
import { anyApi } from "convex/server";
import schema from "../convex/schema";
import {
  catalog,
  createOrder,
  updateOrder,
  available,
  today,
} from "../convex/klbRules";
const modules = {
  ...import.meta.glob("../convex/*.js"),
  "../convex/_generated/api.js": () => ({}),
};
const guest = { role: "Guest", id: "g" },
  admin = { role: "Admin", id: "a" };
const meal = {
  action: "create",
  mode: "Pickup",
  name: "Test Guest",
  phone: "9000000000",
  total: 40,
  lines: [{ id: "m0", qty: 2 }],
};
const stay = {
  ...meal,
  mode: "Stay",
  room: "r2",
  start: "2099-01-01",
  end: "2099-01-04",
  guests: 3,
  total: 14700,
};
it("calculates totals and rejects invalid quantities", () => {
  expect(createOrder(guest, { ...meal, total: 1 }, catalog, []).total).toBe(40);
  expect(() =>
    createOrder(
      guest,
      { ...meal, lines: [{ id: "m0", qty: -1 }] },
      catalog,
      [],
    ),
  ).toThrow();
});
it("counts overlapping nights and permits turnover on departure", () => {
  const o = createOrder(guest, stay, catalog, []);
  expect(o.total).toBe(14700);
  expect(() => createOrder(guest, stay, catalog, [o, o])).toThrow();
  expect(available(catalog[2], [o, o], stay.end, "2099-01-05")).toBe(2);
  expect(
    available(
      catalog[2],
      [o, { ...o, status: "Cancelled" }],
      stay.start,
      stay.end,
    ),
  ).toBe(1);
  expect(() =>
    createOrder(guest, { ...stay, guests: 5 }, catalog, []),
  ).toThrow();
});
it("restricts assignment, delivery and payment", () => {
  const o = {
    ...createOrder(guest, meal, catalog, []),
    mode: "Delivery",
    status: "Ready",
  };
  const d = { id: "d", name: "Driver", role: "Driver", online: true };
  expect(() => updateOrder(guest, o, { action: "pay" })).toThrow();
  expect(() =>
    updateOrder(admin, o, { action: "next", status: "Ready" }),
  ).toThrow();
  Object.assign(o, updateOrder(admin, o, { action: "assign" }, d));
  expect(updateOrder(d, o, { action: "next", status: "Ready" }).status).toBe(
    "Picked up",
  );
  expect(() =>
    updateOrder({ ...d, id: "other" }, o, { action: "next", status: "Ready" }),
  ).toThrow();
});
it("runs Convex registration, access controls, inventory, booking and cancellation", async () => {
  const t = convexTest(schema, modules),
    api = anyApi.klbHotel;
  await t.mutation(api.seed, { rooms: true });
  const email = "test@example.invalid";
  const token = await t.action(anyApi.klbAuth.login, {
    email,
    name: "Test Guest",
    password: "demo-password-123",
  });
  const change = (p) => t.mutation(api.change, { token, p });
  const view = () => t.query(api.view, { token });
  expect((await view()).items.length).toBe(205);
  await expect(change({ ...meal, total: 10 })).rejects.toThrow();
  await expect(
    change({ action: "role", id: "bad", role: "Admin" }),
  ).rejects.toThrow();
  const id = await change(stay);
  await change(stay);
  await expect(change(stay)).rejects.toThrow();
  expect((await t.query(api.view, { token: "" })).orders).toHaveLength(0);
  await change({ action: "cancel", id });
  await change(stay);
  await t.mutation(api.promote, { email });
  expect((await view()).user.role).toBe("Admin");
  await change({ action: "logout" });
  expect((await view()).user).toBeNull();
}, 20000);

it("only lets admins provision staff, supports both identifiers and phone-only drivers", async () => {
  const t = convexTest(schema, modules),
    api = anyApi.klbHotel,
    auth = anyApi.klbAuth;
  const password = "test-password-123",
    email = "manager@example.invalid";
  const token = await t.action(auth.login, {
    name: "Manager",
    email,
    password,
  });
  const fields = {
    token,
    role: "Staff",
    name: "Front desk",
    password,
    phone: "+91 90000 00001",
    email: "DESK@example.invalid",
  };
  const create = (extra = {}) =>
    t.action(auth.createStaff, { ...fields, ...extra });
  await expect(create()).rejects.toThrow(/Administrator/);
  await t.mutation(api.promote, { email });
  const id = await create();
  const view = (token) => t.query(api.view, { token });
  expect((await view(token)).user.role).toBe("Admin");
  expect((await view(token)).users.find((x) => x.id === id)).not.toHaveProperty(
    "hash",
  );
  const signIn = (email) => t.action(auth.login, { email, password });
  const staff = await signIn("9000000001");
  expect((await view(staff)).user).toMatchObject({ id, role: "Staff" });
  expect((await view(await signIn("desk@example.invalid"))).user.id).toBe(id);
  await expect(create({ token: staff })).rejects.toThrow(/Administrator/);
  await expect(create({ email: "", phone: "09000000001" })).rejects.toThrow(
    /mobile number/,
  );
  await expect(create({ phone: "9000000002" })).rejects.toThrow(/email/);
  await expect(create({ phone: "123" })).rejects.toThrow(/10-digit/);
  await expect(
    t.action(auth.login, { email: "9000000001", password: "incorrect123" }),
  ).rejects.toThrow(/password/);
  const driver = await create({
    role: "Driver",
    phone: "9000000002",
    email: "",
  });
  expect((await view(await signIn("+919000000002"))).user).toMatchObject({
    id: driver,
    role: "Driver",
  });
  const p = {
    action: "contacts",
    id: driver,
    phone: "9000000002",
    email: "rider@example.invalid",
  };
  await expect(t.mutation(api.change, { token: staff, p })).rejects.toThrow();
  await t.mutation(api.change, { token, p });
  expect((await view(await signIn(p.email))).user.id).toBe(driver);
  await expect(
    t.mutation(api.change, { token, p: { ...p, email: "", phone: "" } }),
  ).rejects.toThrow();
}, 30000);
