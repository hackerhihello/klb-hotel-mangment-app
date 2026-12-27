import {
  a as l
} from "./_legacy/HZLXEGGW.js";
import {
  a as r,
  b as y,
  c as g
} from "./_legacy/PNHQFMYI.js";
import {
  a as I,
  b as L,
  c as C,
  d as _,
  e as M
} from "./_legacy/R2XPU4H2.js";
import {
  d as S,
  e as h
} from "./_legacy/WGIPA32L.js";
import {
  a as s
} from "./_legacy/EVCRMLF3.js";

// convex/restaurant.js
var R = ["Super Admin", "Admin"], p = ["Super Admin", "Admin", "Delivery"], J = r.id("orders"), m = /* @__PURE__ */ s((e, t, a, i) => e.db.insert("audit", { actorId: t._id, action: a, target: String(i), at: Date.now() }), "rec"), V = /* @__PURE__ */ s((e) => ({ ...e, id: e._id, isActive: e.active, displayOrder: e.sortOrder }), "categoryView"), A = /* @__PURE__ */ s((e, t) => ({ ...e, id: e._id, price: e.pricePaise / 100, isAvailable: e.available, category: t?.slug || "", categoryName: t?.name || "" }), "menuView"), T = /* @__PURE__ */ s((e) => ({ _id: e._id, id: e._id, name: e.name, email: e.email, phone: e.phone || "", role: e.role, status: e.enabled && e.online ? "AVAILABLE" : "OFFLINE", enabled: e.enabled, vehicleNumber: e.vehicleNumber || "", createdAt: new Date(e._creationTime).toISOString() }), "staffView"), q = /* @__PURE__ */ s(async (e, t) => {
  let a = e.db.normalizeId("orders", t), i = a ? await e.db.get(a) : await e.db.query("orders").withIndex("by_orderId", (n) => n.eq("orderId", t)).unique();
  if (!i) throw Error("Order not found");
  return i;
}, "getOrder"), F = /* @__PURE__ */ s((e, t) => ({ ...e, id: e._id, items: e.items.map((a) => ({ ...a, productId: a.menuId, price: a.pricePaise / 100 })), subtotal: e.subtotalPaise / 100, deliveryCharge: e.deliveryPaise / 100, totalAmount: e.totalPaise / 100, parcelCharge: 0, gstAmount: 0, createdAt: new Date(e._creationTime).toISOString(), updatedAt: new Date(e.history.at(-1)?.at || e._creationTime).toISOString(), statusHistory: e.history.map((a) => ({ status: a.status, updatedAt: new Date(a.at).toISOString(), updatedBy: a.by })), riderName: t?.name, riderPhone: t?.phone, deliveryDetails: { fullName: e.customerName, phoneNumber: e.customerPhone, address: e.address || "" }, deliveryTracking: e.tracking, paymentMode: e.paymentMode === "CASH" ? "COD" : e.paymentMode, isPaid: e.paymentStatus !== "UNPAID", assignmentMode: "MANUAL" }), "view");
async function w(e, t) {
  return F(t, t.riderId ? await e.db.get(t.riderId) : null);
}
s(w, "fullView");
var k = /* @__PURE__ */ s((e) => ({ orderId: e.orderId, orderType: e.orderType, orderStatus: e.orderStatus, paymentStatus: e.paymentStatus, paymentMode: e.paymentMode, totalPaise: e.totalPaise, items: e.items.map((t) => ({ name: t.name, quantity: t.quantity, pricePaise: t.pricePaise })), createdAt: e._creationTime, history: e.history.map((t) => ({ status: t.status, at: t.at })) }), "publicView");
async function N(e) {
  return { restaurantName: "eKLB Hotel", deliveryEnabled: !0, pickupEnabled: !0, dineInEnabled: !0, roomServiceEnabled: !0, deliveryFeePaise: 0, paperWidth: "80", ...(await e.db.query("settings").withIndex("by_key", (a) => a.eq("key", "restaurant")).unique())?.value };
}
s(N, "settings");
var Q = g({ args: { tokenHash: r.optional(r.string()) }, handler: /* @__PURE__ */ s(async (e, t) => {
  t.tokenHash && await l(e, t.tokenHash, p);
  let a = await e.db.query("categories").collect(), i = new Map(a.map((o) => [o._id, o])), n = await e.db.query("menu").collect();
  return { categories: a.filter((o) => t.tokenHash || o.active).sort((o, d) => o.sortOrder - d.sortOrder).map(V), items: n.filter((o) => t.tokenHash || o.available && i.get(o.categoryId)?.active).map((o) => A(o, i.get(o.categoryId))), settings: await N(e) };
}, "handler") }), Z = y({ args: { tokenHash: r.string(), id: r.optional(r.id("categories")), name: r.string(), active: r.boolean(), sortOrder: r.optional(r.number()) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, R), i = h(t.name, "Category", 70), n = M(i);
  if (!n) throw Error("Use a category name containing letters or numbers");
  let o = await e.db.query("categories").withIndex("by_slug", (u) => u.eq("slug", n)).unique();
  if (o && o._id !== t.id) throw Error("Category already exists");
  let d = t.id;
  if (d) {
    if (!await e.db.get(d)) throw Error("Category not found");
    await e.db.patch(d, { name: i, slug: n, active: t.active, sortOrder: t.sortOrder ?? 0 });
  } else d = await e.db.insert("categories", { name: i, slug: n, active: t.active, sortOrder: t.sortOrder ?? 0 });
  return await m(e, a, "CATEGORY_SAVED", d), V(await e.db.get(d));
}, "handler") }), X = y({ args: { tokenHash: r.string(), id: r.optional(r.id("menu")), categoryId: r.id("categories"), name: r.string(), description: r.string(), price: r.number(), imageUrl: r.string(), available: r.boolean(), isVeg: r.boolean() }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, R), i = await e.db.get(t.categoryId);
  if (!i) throw Error("Category not found");
  let n = t.imageUrl.trim();
  if (n && !/^https:\/\/[a-z0-9.-]+(?:\/[^\s]*)?$/i.test(n)) throw Error("Image URL must be HTTPS");
  let o = { categoryId: t.categoryId, name: h(t.name, "Item name", 100), description: t.description.trim().slice(0, 600), pricePaise: S(t.price), imageUrl: n, available: t.available, isVeg: t.isVeg }, d = t.id;
  if (d) {
    if (!await e.db.get(d)) throw Error("Menu item not found");
    await e.db.patch(d, o);
  } else d = await e.db.insert("menu", o);
  return await m(e, a, "MENU_SAVED", d), A(await e.db.get(d), i);
}, "handler") }), x = y({ args: { tokenHash: r.string(), id: r.id("menu"), available: r.boolean() }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, p), i = await e.db.get(t.id);
  if (!i) throw Error("Menu item not found");
  return await e.db.patch(t.id, { available: t.available }), await m(e, a, "MENU_AVAILABILITY", t.id), A(await e.db.get(t.id), await e.db.get(i.categoryId));
}, "handler") }), ee = y({ args: { tokenHash: r.optional(r.string()), requestKey: r.string(), customerName: r.string(), customerPhone: r.string(), orderType: r.union(r.literal("PICKUP"), r.literal("DELIVERY"), r.literal("ROOM_SERVICE"), r.literal("DINE_IN")), paymentMode: r.union(r.literal("CASH"), r.literal("UPI_AT_COUNTER"), r.literal("ROOM_FOLIO")), items: r.array(r.object({ menuId: r.id("menu"), quantity: r.number() })), address: r.optional(r.string()), table: r.optional(r.string()), bookingId: r.optional(r.id("bookings")) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = t.tokenHash ? await l(e, t.tokenHash, p) : null;
  if (!/^[A-Za-z0-9_-]{16,100}$/.test(t.requestKey)) throw Error("Invalid request reference");
  let i = _(t.customerPhone), n = h(t.customerName, "Customer name", 100), o = await e.db.query("orders").withIndex("by_request", (c) => c.eq("requestKey", t.requestKey)).unique();
  if (o) {
    if (o.customerPhone !== i) throw Error("Invalid request reference");
    return k(o);
  }
  if (!a && (await e.db.query("orders").withIndex("by_phone", (b) => b.eq("customerPhone", i)).collect()).filter((b) => b._creationTime > Date.now() - 36e5).length >= 12)
    throw Error("Too many orders; contact hotel");
  let d = await N(e);
  if (!d[{ PICKUP: "pickupEnabled", DELIVERY: "deliveryEnabled", ROOM_SERVICE: "roomServiceEnabled", DINE_IN: "dineInEnabled" }[t.orderType]]) throw Error("This order mode is currently unavailable");
  let u = null;
  if (t.orderType === "ROOM_SERVICE") {
    if (!t.bookingId) throw Error("Booking reference required");
    if (u = await e.db.get(t.bookingId), !u || u.status !== "CHECKED_IN" || !a && _(u.phone) !== i) throw Error("No matching checked-in stay");
    if (t.paymentMode !== "ROOM_FOLIO") throw Error("Room service is billed to the guest folio");
  } else if (t.paymentMode === "ROOM_FOLIO") throw Error("Room folio is restricted to room service");
  let f = t.orderType === "DELIVERY" ? h(t.address, "Delivery address", 400) : void 0, H = t.orderType === "DINE_IN" ? h(t.table, "Table number", 30) : void 0;
  if (t.items.length < 1 || t.items.length > 40) throw Error("Select 1\u201340 menu items");
  let D = /* @__PURE__ */ new Map();
  for (let c of t.items) {
    if (!Number.isInteger(c.quantity) || c.quantity < 1 || c.quantity > 50) throw Error("Invalid quantity");
    D.set(c.menuId, (D.get(c.menuId) || 0) + c.quantity);
  }
  let O = [];
  for (let [c, b] of D) {
    let E = await e.db.get(c), G = E && await e.db.get(E.categoryId);
    if (!E?.available || !G?.active) throw Error("One of the selected items is unavailable");
    O.push({ menuId: c, name: E.name, quantity: b, pricePaise: E.pricePaise });
  }
  let U = C(O, t.orderType === "DELIVERY" ? d.deliveryFeePaise : 0), Y = "EK-" + t.requestKey, K = [{ status: "PENDING", at: Date.now(), by: a ? String(a._id) : "GUEST" }], P = await e.db.insert("orders", { orderId: Y, customerName: u?.guestName || n, customerPhone: i, orderType: t.orderType, items: O, ...U, orderStatus: "PENDING", paymentStatus: "UNPAID", paymentMode: t.paymentMode, ...f ? { address: f } : {}, ...H ? { table: H } : {}, ...u ? { bookingId: u._id } : {}, history: K, requestKey: t.requestKey });
  return a && await m(e, a, "ORDER_CREATED", P), k(await e.db.get(P));
}, "handler") }), te = g({ args: { orderId: r.string(), phone: r.string() }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await e.db.query("orders").withIndex("by_orderId", (i) => i.eq("orderId", t.orderId)).unique();
  if (!a || a.customerPhone !== _(t.phone)) throw Error("Order not found");
  return k(a);
}, "handler") }), re = g({ args: { tokenHash: r.string(), orderType: r.optional(r.string()) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, p), i = await e.db.query("orders").order("desc").take(500);
  return Promise.all(i.filter((n) => (a.role !== "Delivery" || n.orderType === "DELIVERY") && (!t.orderType || n.orderType === t.orderType)).map((n) => w(e, n)));
}, "handler") }), ae = g({ args: { tokenHash: r.string(), id: r.string() }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, p), i = await q(e, t.id);
  if (a.role === "Delivery" && i.orderType !== "DELIVERY") throw Error("Forbidden");
  return w(e, i);
}, "handler") }), ie = g({ args: { tokenHash: r.string() }, handler: /* @__PURE__ */ s(async (e, t) => (await l(e, t.tokenHash, p), (await e.db.query("staff").collect()).filter((a) => a.role === "Driver").map(T)), "handler") });
async function v(e, t, a, i) {
  L(a, i);
  let n = a.paymentStatus;
  if (i === "DELIVERED" && a.paymentMode === "ROOM_FOLIO") {
    let o = a.bookingId && await e.db.get(a.bookingId);
    if (!o || o.status !== "CHECKED_IN") throw Error("Guest has checked out; cannot post room service");
    if (a.paymentStatus === "FOLIO") throw Error("Room service already posted");
    await e.db.patch(o._id, { charges: [...o.charges, { description: "Restaurant order " + a.orderId, amountPaise: a.totalPaise, at: Date.now() }] }), n = "FOLIO";
  }
  return await e.db.patch(a._id, { orderStatus: i, paymentStatus: n, history: [...a.history, { status: i, at: Date.now(), by: String(t._id) }] }), await m(e, t, "ORDER_" + i, a._id), w(e, await e.db.get(a._id));
}
s(v, "change");
var ne = y({ args: { tokenHash: r.string(), id: r.string(), action: r.string(), riderId: r.optional(r.id("staff")), paymentMode: r.optional(r.union(r.literal("CASH"), r.literal("UPI_AT_COUNTER"))) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, p), i = await q(e, t.id);
  if (a.role === "Delivery" && i.orderType !== "DELIVERY") throw Error("Forbidden");
  if (t.action === "payment") {
    if (i.paymentMode === "ROOM_FOLIO" || i.paymentStatus !== "UNPAID" || i.orderStatus === "CANCELLED") throw Error("Payment cannot be recorded");
    return await e.db.patch(i._id, { paymentStatus: "PAID", ...t.paymentMode ? { paymentMode: t.paymentMode } : {} }), await m(e, a, "ORDER_PAID", i._id), w(e, await e.db.get(i._id));
  }
  if (t.action === "assign") {
    if (i.orderType !== "DELIVERY" || I.includes(i.orderStatus) || i.orderStatus === "OUT_FOR_DELIVERY") throw Error("Order cannot be assigned");
    if (!t.riderId) throw Error("Select a driver");
    let n = await e.db.get(t.riderId);
    if (!n?.enabled || n.role !== "Driver") throw Error("Driver unavailable");
    return await e.db.patch(i._id, { riderId: n._id, riderAcceptedAt: void 0 }), await m(e, a, "DRIVER_ASSIGNED", i._id), w(e, await e.db.get(i._id));
  }
  return v(e, a, i, t.action);
}, "handler") }), oe = g({ args: { tokenHash: r.string(), mode: r.optional(r.string()) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, ["Driver"]);
  return (await e.db.query("orders").withIndex("by_rider", (n) => n.eq("riderId", a._id)).order("desc").take(250)).filter((n) => t.mode === "completed" ? I.includes(n.orderStatus) : !I.includes(n.orderStatus)).map((n) => F(n, a));
}, "handler") }), se = g({ args: { tokenHash: r.string() }, handler: /* @__PURE__ */ s(async (e, t) => T(await l(e, t.tokenHash, ["Driver"])), "handler") }), de = y({ args: { tokenHash: r.string(), online: r.boolean() }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, ["Driver"]);
  return await e.db.patch(a._id, { online: t.online }), T(await e.db.get(a._id));
}, "handler") }), le = y({ args: { tokenHash: r.string(), id: r.string(), action: r.string(), latitude: r.optional(r.number()), longitude: r.optional(r.number()), cashCollected: r.optional(r.boolean()) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, ["Driver"]), i = await q(e, t.id);
  if (i.riderId !== a._id || i.orderType !== "DELIVERY" || I.includes(i.orderStatus)) throw Error("Assignment unavailable");
  if (t.action === "accept") {
    if (i.orderStatus === "OUT_FOR_DELIVERY") throw Error("Already dispatched");
    return await e.db.patch(i._id, { riderAcceptedAt: Date.now() }), await m(e, a, "DRIVER_ACCEPTED", i._id), w(e, await e.db.get(i._id));
  }
  if (t.action === "reject") {
    if (i.orderStatus === "OUT_FOR_DELIVERY") throw Error("Delivery already started");
    return await e.db.patch(i._id, { riderId: void 0, riderAcceptedAt: void 0 }), await m(e, a, "DRIVER_REJECTED", i._id), { success: !0 };
  }
  if (t.action === "start") {
    if (!i.riderAcceptedAt) throw Error("Accept assignment first");
    return v(e, a, i, "OUT_FOR_DELIVERY");
  }
  if (t.action === "complete") {
    if (i.orderStatus !== "OUT_FOR_DELIVERY") throw Error("Delivery not started");
    if (i.paymentStatus === "UNPAID" && i.paymentMode === "CASH") {
      if (t.cashCollected !== !0) throw Error("Confirm cash was collected");
      return await e.db.patch(i._id, { paymentStatus: "PAID" }), await m(e, a, "CASH_COLLECTED", i._id), v(e, a, await e.db.get(i._id), "DELIVERED");
    }
    return v(e, a, i, "DELIVERED");
  }
  if (t.action === "location") {
    if (i.orderStatus !== "OUT_FOR_DELIVERY" || !Number.isFinite(t.latitude) || !Number.isFinite(t.longitude) || Math.abs(t.latitude) > 90 || Math.abs(t.longitude) > 180) throw Error("Location unavailable");
    return await e.db.patch(i._id, { tracking: { latitude: t.latitude, longitude: t.longitude, at: Date.now() } }), { success: !0 };
  }
  throw Error("Unknown driver action");
}, "handler") }), ue = g({ args: { tokenHash: r.optional(r.string()) }, handler: /* @__PURE__ */ s(async (e, t) => (t.tokenHash && await l(e, t.tokenHash, p), N(e)), "handler") }), ce = y({ args: { tokenHash: r.string(), restaurantName: r.string(), deliveryEnabled: r.boolean(), pickupEnabled: r.boolean(), dineInEnabled: r.boolean(), roomServiceEnabled: r.boolean(), deliveryFee: r.number(), paperWidth: r.union(r.literal("58"), r.literal("80")) }, handler: /* @__PURE__ */ s(async (e, t) => {
  let a = await l(e, t.tokenHash, R), { tokenHash: i, deliveryFee: n, ...o } = t;
  if (!Number.isFinite(n) || n < 0) throw Error("Invalid delivery fee");
  let d = { ...o, restaurantName: h(t.restaurantName, "Hotel name", 90), deliveryFeePaise: n === 0 ? 0 : S(n) }, u = await e.db.query("settings").withIndex("by_key", (f) => f.eq("key", "restaurant")).unique();
  return u ? await e.db.patch(u._id, { value: d }) : await e.db.insert("settings", { key: "restaurant", value: d }), await m(e, a, "RESTAURANT_SETTINGS", "restaurant"), d;
}, "handler") });
export {
  Q as catalog,
  le as driverAction,
  oe as driverOrders,
  se as driverProfile,
  de as driverStatus,
  ue as getSettings,
  re as listOrders,
  ne as manageOrder,
  ae as orderDetail,
  ee as placeOrder,
  ie as riders,
  Z as saveCategory,
  X as saveItem,
  ce as saveSettings,
  x as toggleItem,
  te as track
};

