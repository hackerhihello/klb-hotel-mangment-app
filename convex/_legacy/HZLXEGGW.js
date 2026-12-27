import {
  a,
  b as d,
  c as l
} from "./PNHQFMYI.js";
import {
  a as o
} from "./EVCRMLF3.js";

// convex/auth.js
async function u(n, t, e) {
  let r = await n.db.query("sessions").withIndex("by_hash", (s) => s.eq("tokenHash", t)).unique(), i = r && r.expiresAt > Date.now() ? await n.db.get(r.staffId) : null;
  if (!i?.enabled) throw Error("Unauthorized");
  if (e && !e.includes(i.role)) throw Error("Forbidden");
  return i;
}
o(u, "staffSession");
var w = l({ args: { email: a.string() }, handler: /* @__PURE__ */ o(async (n, { email: t }) => await n.db.query("staff").withIndex("by_email", (e) => e.eq("email", t)).unique() || await n.db.query("staff").withIndex("by_phone", (e) => e.eq("phone", t)).unique(), "handler") }), c = d({ args: { key: a.string(), max: a.number(), windowMs: a.number() }, handler: /* @__PURE__ */ o(async (n, { key: t, max: e, windowMs: r }) => {
  let i = await n.db.query("attempts").withIndex("by_key", (h) => h.eq("key", t)).unique(), s = Date.now();
  return i && i.until > s ? i.count >= e ? !1 : (await n.db.patch(i._id, { count: i.count + 1 }), !0) : (i ? await n.db.patch(i._id, { count: 1, until: s + r }) : await n.db.insert("attempts", { key: t, count: 1, until: s + r }), !0);
}, "handler") }), m = d({ args: { email: a.string(), name: a.string(), passwordHash: a.string(), role: a.union(a.literal("Super Admin"), a.literal("Admin"), a.literal("Delivery"), a.literal("Driver")), phone: a.optional(a.string()) }, handler: /* @__PURE__ */ o(async (n, t) => {
  if (await n.db.query("staff").withIndex("by_email", (e) => e.eq("email", t.email)).unique()) throw Error("Account already exists");
  if (t.phone && await n.db.query("staff").withIndex("by_phone", (e) => e.eq("phone", t.phone)).unique()) throw Error("Phone already exists");
  return n.db.insert("staff", { ...t, enabled: !0 });
}, "handler") }), p = d({ args: { staffId: a.id("staff"), tokenHash: a.string() }, handler: /* @__PURE__ */ o(async (n, t) => n.db.insert("sessions", { ...t, expiresAt: Date.now() + 7 * 864e5 }), "handler") }), y = d({ args: { email: a.string(), passwordHash: a.string() }, handler: /* @__PURE__ */ o(async (n, { email: t, passwordHash: e }) => {
  if (!/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(e)) throw Error("Invalid password hash");
  let r = await n.db.query("staff").withIndex("by_email", (s) => s.eq("email", t.trim().toLowerCase())).unique();
  if (!r?.enabled || r.role !== "Super Admin") throw Error("Enabled Super Admin not found");
  await n.db.patch(r._id, { passwordHash: e });
  let i = await n.db.query("sessions").withIndex("by_staff", (s) => s.eq("staffId", r._id)).collect();
  for (let s of i) await n.db.delete(s._id);
  return { success: !0, role: r.role, sessionsRevoked: i.length };
}, "handler") }), q = l({ args: { tokenHash: a.string() }, handler: /* @__PURE__ */ o(async (n, { tokenHash: t }) => {
  let e = await u(n, t);
  return { id: e._id, name: e.name, email: e.email, role: e.role, phone: e.phone };
}, "handler") }), _ = l({ args: { tokenHash: a.string() }, handler: /* @__PURE__ */ o(async (n, t) => (await u(n, t.tokenHash, ["Super Admin", "Admin"]), (await n.db.query("staff").collect()).map((e) => ({ id: e._id, name: e.name, email: e.email, phone: e.phone || "", role: e.role, enabled: e.enabled, online: e.online || !1, vehicleNumber: e.vehicleNumber || "" }))), "handler") }), g = d({ args: { tokenHash: a.string(), staffId: a.id("staff"), enabled: a.boolean() }, handler: /* @__PURE__ */ o(async (n, t) => {
  let e = await u(n, t.tokenHash, ["Super Admin"]), r = await n.db.get(t.staffId);
  if (!r || r._id === e._id || r.role === "Super Admin") throw Error("This account cannot be modified");
  return await n.db.patch(r._id, { enabled: t.enabled, online: !1 }), await n.db.insert("audit", { actorId: e._id, action: t.enabled ? "STAFF_ENABLED" : "STAFF_DISABLED", target: String(r._id), at: Date.now() }), { id: r._id, enabled: t.enabled };
}, "handler") }), I = d({ args: { tokenHash: a.string() }, handler: /* @__PURE__ */ o(async (n, t) => {
  let e = await n.db.query("sessions").withIndex("by_hash", (r) => r.eq("tokenHash", t.tokenHash)).unique();
  return e && await n.db.delete(e._id), { success: !0 };
}, "handler") });

export {
  u as a,
  w as b,
  c,
  m as d,
  p as e,
  y as f,
  q as g,
  _ as h,
  g as i,
  I as j
};

