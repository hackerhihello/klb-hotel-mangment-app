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
