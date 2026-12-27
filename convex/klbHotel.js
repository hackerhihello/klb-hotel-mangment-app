import {
  queryGeneric as query,
  mutationGeneric as mutation,
  internalMutationGeneric as internalMutation,
  internalQueryGeneric as internalQuery,
} from "convex/server";
import { v, ConvexError } from "convex/values";
import { address, mobile } from "./contacts";
import {
  catalog,
  team,
  today,
  check,
  createOrder,
  updateOrder,
  editItem,
  available,
  done,
} from "./klbRules";
const email = v.string(),
  key = v.string();
const byEmail = (db, email, table = "klbUsers") =>
  db
    .query(table)
    .withIndex("email", (q) => q.eq("email", email))
    .unique();
const safe = ({ _id, name, role, online }) => ({ id: _id, name, role, online });
const byPhone = (db, phone) =>
  db
    .query("klbUsers")
    .withIndex("phone", (q) => q.eq("phone", phone))
    .unique();
const byLogin = (db, login) =>
  login.includes("@") ? byEmail(db, login) : byPhone(db, login);
async function adminOnly(db, token) {
  const { user } = await identify(db, token);
  if (user?.role !== "Admin")
    throw new ConvexError("Administrator access required");
}
export const requireAdmin = internalQuery({
  args: { token: v.string() },
  handler: async ({ db }, { token }) => {
    await adminOnly(db, token);
    return true;
  },
});
async function uniqueContacts(db, phone, email, id) {
  const numberOwner = phone && (await byPhone(db, phone));
  const emailOwner = email && (await byEmail(db, email));
  if (numberOwner && numberOwner._id !== id)
    throw new ConvexError("This mobile number is already linked to an account");
  if (emailOwner && emailOwner._id !== id)
    throw new ConvexError("This email is already linked to an account");
}
export const insertStaff = internalMutation({
  args: {
    token: v.string(),
    name: v.string(),
    phone: v.string(),
    email: v.optional(email),
    hash: v.string(),
    role: v.union(v.literal("Staff"), v.literal("Driver")),
  },
  handler: async ({ db }, { token, ...staff }) => {
    await adminOnly(db, token);
    await uniqueContacts(db, staff.phone, staff.email);
    return db.insert("klbUsers", { ...staff, online: false });
  },
});
export const attempt = internalMutation({
  args: { email },
  handler: async ({ db }, { email }) => {
    const account = await byLogin(db, email);
    // Both identifiers share the same attempt limit.
    const identifier = account?._id ?? email;
    const a = await byEmail(db, identifier, "klbAttempts"),
      time = Date.now();
    if (a && time - a.time < 600000) {
      if (a.count >= 10) return false;
      await db.patch(a._id, { count: a.count + 1 });
    } else if (a) await db.patch(a._id, { count: 1, time });
    else await db.insert("klbAttempts", { email: identifier, count: 1, time });
    return account;
  },
});
export const session = internalMutation({
  args: {
    email,
    key,
    userId: v.optional(v.id("klbUsers")),
    name: v.optional(v.string()),
    hash: v.optional(v.string()),
  },
  handler: async ({ db }, { email, key, name, hash, userId }) => {
    const account = await byLogin(db, email);
    if (!hash && (!account || account._id !== userId))
      throw new ConvexError("Please sign in again");
    if (hash && account) throw new ConvexError("Sign in instead");
    const user =
      account?._id ??
      (await db.insert("klbUsers", {
        name,
        email,
        hash,
        role: "Guest",
        online: false,
      }));
    await db.insert("klbSessions", {
      user,
      key,
      expires: Date.now() + 604800000,
    });
  },
});
export const promote = internalMutation({
  args: { email },
  handler: async ({ db }, { email }) => {
    const u = await byEmail(db, email.trim().toLowerCase());
    check(u, "Register first");
    await db.patch(u._id, { role: "Admin" });
  },
});
export const seed = internalMutation({
  args: { rooms: v.boolean() },
  handler: async ({ db }, { rooms }) => {
    for (const item of catalog)
      if ((rooms || !item.room) && !(await findItem(db, item.id)))
        await db.insert("klbItems", item);
  },
});
async function identify(db, token) {
  if (!token) return {};
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token),
  );
  const key = Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
  const session = await db
    .query("klbSessions")
    .withIndex("key", (q) => q.eq("key", key))
    .unique();
  if (!session || session.expires < Date.now()) return {};
  return { user: safe(await db.get(session.user)), session };
}
const findItem = (db, id) =>
  db
    .query("klbItems")
    .withIndex("item", (q) => q.eq("id", id))
    .unique();
const reservations = (db, room) =>
  db
    .query("klbOrders")
    .withIndex("room", (q) => q.eq("room", room).gt("end", today()))
    .collect();
export const view = query({
  args: { token: v.string() },
  handler: async ({ db }, { token }) => {
    const { user } = await identify(db, token);
    const items = await db.query("klbItems").collect();
    const stays = (
      await Promise.all(
        items.filter((i) => i.room).map((i) => reservations(db, i.id)),
      )
    )
      .flat()
      .filter((o) => !done(o))
      .map(({ room, start, end, status, mode }) => ({
        room,
        start,
        end,
        status,
        mode,
      }));
    let orders = [],
      users = [],
      offers = [];
    if (team(user)) {
      orders = await db.query("klbOrders").order("desc").collect();
      users = (await db.query("klbUsers").collect())
        .filter((u) => user.role === "Admin" || u.role === "Driver")
        .map((u) =>
          user.role === "Admin"
            ? { ...safe(u), email: u.email ?? "", phone: u.phone ?? "" }
            : safe(u),
        );
    } else if (user) {
      const index = user.role === "Driver" ? "driver" : "owner";
      orders = await db
        .query("klbOrders")
        .withIndex(index, (q) => q.eq(index, user.id))
        .order("desc")
        .collect();
      if (index === "driver" && user.online)
        offers = (
          await db
            .query("klbOrders")
            .withIndex("offers", (q) =>
              q
                .eq("mode", "Delivery")
                .eq("driver", undefined)
                .eq("status", "Ready"),
            )
            .collect()
        ).map(({ _id, total }) => ({ id: _id, total }));
    }
    return {
      items,
      stays,
      user: user || null,
      orders: orders.map((o) => ({ ...o, id: o._id })),
      users,
      offers,
    };
  },
});
export const change = mutation({
  args: { token: v.string(), p: v.any() },
  handler: async ({ db }, { token, p }) => {
    const { user: u, session } = await identify(db, token);
    if (!u) throw new ConvexError("Sign in to continue");
    try {
      if (p.action === "logout") {
        if (u.online) await db.patch(u.id, { online: false });
        await db.delete(session._id);
        return;
      }
      if (p.action === "online") {
        check(u.role === "Driver");
        await db.patch(u.id, { online: !u.online });
        return;
      }
      if (p.action === "contacts") {
        check(u.role === "Admin");
        const id = db.normalizeId("klbUsers", p.id);
        check(id && (await db.get(id)));
        const phone = p.phone?.trim() ? mobile(p.phone) : undefined;
        const email = p.email?.trim() ? address(p.email) : undefined;
        check(phone || email, "Keep at least one sign-in method");
        await uniqueContacts(db, phone, email, id);
        await db.patch(id, { email, phone });
        return;
      }
      if (p.action === "role") {
        check(
          u.role === "Admin" &&
            p.id !== u.id &&
            ["Guest", "Driver", "Staff", "Admin"].includes(p.role),
        );
        const id = db.normalizeId("klbUsers", p.id);
        check(id);
        await db.patch(id, { role: p.role, online: false });
        return;
      }
      if (p.action === "edit") {
        check(u.role === "Admin");
        const old = p.id ? await findItem(db, p.id) : null;
        check(!p.id || old);
        const item = editItem(old, p, old?.id ?? crypto.randomUUID());
        if (old?.room && item.units < old.units) {
          const stays = await reservations(db, item.id);
          check(
            old.units - available(old, stays, today(), "9999-12-31") <=
              item.units,
            "Existing reservations exceed this inventory",
          );
        }
        if (old) await db.patch(old._id, item);
        else await db.insert("klbItems", item);
        return;
      }
      if (p.action === "create") {
        const order = createOrder(
          u,
          p,
          await db.query("klbItems").collect(),
          p.mode === "Stay" ? await reservations(db, p.room) : [],
        );
        check(order.total === p.total, "Price changed. Review your total.");
        return await db.insert("klbOrders", order);
      }
      const id = db.normalizeId("klbOrders", p.id);
      check(id);
      const driver =
        p.action === "assign"
          ? await db.get(db.normalizeId("klbUsers", p.driver))
          : null;
      const order = await db.get(id);
      if (p.action === "assign" && !team(u)) check(order.status === "Ready");
      await db.patch(id, updateOrder(u, order, p, driver && safe(driver)));
    } catch (e) {
      throw new ConvexError(e.message);
    }
  },
});
