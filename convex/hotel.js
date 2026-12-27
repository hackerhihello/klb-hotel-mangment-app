import {
  a as c
} from "./_legacy/HZLXEGGW.js";
import {
  a as r,
  b as m,
  c as E
} from "./_legacy/PNHQFMYI.js";
import {
  d as y
} from "./_legacy/R2XPU4H2.js";
import {
  a as v,
  c as I,
  d as w,
  e as l,
  f,
  g as N,
  h as p,
  i as h
} from "./_legacy/WGIPA32L.js";
import {
  a as d
} from "./_legacy/EVCRMLF3.js";

// convex/hotel.js
var b = ["Super Admin", "Admin"], g = /* @__PURE__ */ d((e, t) => e.db.query("bookings").withIndex("by_room", (a) => a.eq("roomId", t)).collect(), "roomBookings"), C = /* @__PURE__ */ d(async (e, t) => ({ ...t, reservations: (await g(e, t._id)).map((a) => ({ ...a, folio: p(a) })) }), "roomView"), L = E({ args: { tokenHash: r.string() }, handler: /* @__PURE__ */ d(async (e, { tokenHash: t }) => (await c(e, t, b), Promise.all((await e.db.query("rooms").collect()).sort((a, o) => a.number.localeCompare(o.number, void 0, { numeric: !0 })).map((a) => C(e, a)))), "handler") }), T = E({ args: { arrival: r.string(), departure: r.string(), guests: r.number() }, handler: /* @__PURE__ */ d(async (e, t) => {
  if (I(t.arrival, t.departure), f(t.guests), t.arrival < h()) throw Error("Arrival must not be in the past");
  let a = await e.db.query("rooms").collect(), o = [];
  for (let i of a)
    i.state !== "MAINTENANCE" && i.capacity >= t.guests && !(await g(e, i._id)).some((n) => N(n, t)) && o.push({ _id: i._id, number: i.number, type: i.type, capacity: i.capacity, ratePaise: i.ratePaise });
  return o;
}, "handler") }), S = m({ args: { tokenHash: r.string(), number: r.string(), type: r.string(), capacity: r.number(), rate: r.number() }, handler: /* @__PURE__ */ d(async (e, t) => {
  await c(e, t.tokenHash, b);
  let a = l(t.number, "Room number", 20);
  if (await e.db.query("rooms").withIndex("by_number", (o) => o.eq("number", a)).unique()) throw Error("Room number already exists");
  return e.db.insert("rooms", { number: a, type: l(t.type, "Room type", 50), capacity: f(t.capacity), ratePaise: w(t.rate), state: "READY" });
}, "handler") }), G = m({ args: { tokenHash: r.string(), roomId: r.id("rooms"), state: r.optional(r.union(r.literal("READY"), r.literal("CLEANING"), r.literal("MAINTENANCE"))), rate: r.optional(r.number()) }, handler: /* @__PURE__ */ d(async (e, t) => {
  await c(e, t.tokenHash, b);
  let a = await e.db.get(t.roomId);
  if (!a) throw Error("Room not found");
  let o = await g(e, a._id);
  if (t.state === "MAINTENANCE" && o.some((n) => v.includes(n.status))) throw Error("Room has active reservations");
  if (t.state === "CLEANING" && o.some((n) => n.status === "CHECKED_IN")) throw Error("Room is occupied");
  let i = {};
  return t.state && (i.state = t.state), t.rate !== void 0 && (i.ratePaise = w(t.rate)), await e.db.patch(a._id, i), C(e, await e.db.get(a._id));
}, "handler") }), K = m({ args: { tokenHash: r.optional(r.string()), roomId: r.id("rooms"), arrival: r.string(), departure: r.string(), guestName: r.string(), phone: r.string(), guests: r.number() }, handler: /* @__PURE__ */ d(async (e, t) => {
  t.tokenHash && await c(e, t.tokenHash, b);
  let a = I(t.arrival, t.departure), o = f(t.guests), i = l(t.guestName, "Guest name"), n = y(t.phone);
  if (!/^[+\d ()-]{7,30}$/.test(n)) throw Error("Enter a valid phone number");
  if (t.arrival < h()) throw Error("Arrival must not be in the past");
  let s = await e.db.get(t.roomId);
  if (!s || s.state === "MAINTENANCE" || s.capacity < o) throw Error("Room unavailable");
  if ((await g(e, s._id)).some((_) => N(_, t))) throw Error("Room already booked for these dates");
  if (!t.tokenHash && (await e.db.query("bookings").withIndex("by_phone", (k) => k.eq("phone", n)).collect()).filter((k) => k._creationTime > Date.now() - 864e5).length >= 5)
    throw Error("Too many booking requests; contact hotel");
  let u = { roomId: s._id, guestName: i, phone: n, arrival: t.arrival, departure: t.departure, guests: o, nights: a, ratePaise: s.ratePaise, status: "RESERVED", source: t.tokenHash ? "STAFF" : "WEB", charges: [], payments: [] };
  return { id: await e.db.insert("bookings", u), roomNumber: s.number, arrival: t.arrival, departure: t.departure, status: u.status, totalPaise: p(u).totalPaise };
}, "handler") }), V = m({ args: { tokenHash: r.string(), roomId: r.id("rooms"), bookingId: r.id("bookings"), action: r.string(), amount: r.optional(r.number()), description: r.optional(r.string()) }, handler: /* @__PURE__ */ d(async (e, t) => {
  await c(e, t.tokenHash, b);
  let a = await e.db.get(t.roomId), o = await e.db.get(t.bookingId);
  if (!a || !o || o.roomId !== a._id) throw Error("Booking not found");
  let i = p(o);
  if (t.action === "check-in") {
    if (o.status !== "RESERVED" || a.state !== "READY" || o.arrival > h() || o.departure <= h() || (await g(e, a._id)).some((n) => n.status === "CHECKED_IN")) throw Error("Room must be ready, unoccupied and within the reserved dates");
    await e.db.patch(o._id, { status: "CHECKED_IN", checkedInAt: Date.now() });
  } else if (t.action === "cancel") {
    if (o.status !== "RESERVED" || i.paidPaise) throw Error("Only unpaid reserved stays can be cancelled");
    await e.db.patch(o._id, { status: "CANCELLED" });
  } else if (t.action === "check-out") {
    if (o.status !== "CHECKED_IN" || i.balancePaise !== 0) throw Error("Settle full balance before checkout");
    if ((await e.db.query("orders").withIndex("by_booking", (s) => s.eq("bookingId", o._id)).collect()).some((s) => !["DELIVERED", "COLLECTED", "CANCELLED"].includes(s.orderStatus))) throw Error("Complete or cancel pending room service orders before checkout");
    await e.db.patch(o._id, { status: "CHECKED_OUT", checkedOutAt: Date.now() }), await e.db.patch(a._id, { state: "CLEANING" });
  } else if (t.action === "charge" || t.action === "payment") {
    if (o.status !== "CHECKED_IN" && !(t.action === "payment" && o.status === "RESERVED")) throw Error("Reservation cannot accept this transaction");
    let n = w(t.amount), s = l(t.description, "Description");
    if (t.action === "payment" && n > i.balancePaise) throw Error("Payment exceeds balance");
    let u = t.action === "charge" ? "charges" : "payments";
    await e.db.patch(o._id, { [u]: [...o[u], { description: s, amountPaise: n, at: Date.now() }] });
  } else throw Error("Unknown action");
  return C(e, await e.db.get(a._id));
}, "handler") }), M = E({ args: { bookingId: r.string(), phone: r.string() }, handler: /* @__PURE__ */ d(async (e, t) => {
  let a = e.db.normalizeId("bookings", t.bookingId.trim()), o = a ? await e.db.get(a) : null;
  if (!o || y(o.phone) !== y(t.phone)) throw Error("Booking not found");
  let i = await e.db.get(o.roomId);
  return { id: o._id, roomNumber: i.number, roomType: i.type, arrival: o.arrival, departure: o.departure, guests: o.guests, status: o.status, folio: o.status === "CANCELLED" ? null : p(o) };
}, "handler") });
export {
  T as availability,
  K as book,
  S as createRoom,
  L as list,
  M as lookup,
  V as transition,
  G as updateRoom
};

