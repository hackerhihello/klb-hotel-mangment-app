import {
  d as A,
  e as s,
  f as C
} from "./_legacy/PNHQFMYI.js";
import {
  a as p
} from "./_legacy/EVCRMLF3.js";

// convex/http.js
var N = C(), G = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type,Authorization,x-admin-token,x-rider-token", "Access-Control-Allow-Methods": "GET,POST,PATCH,PUT,DELETE,OPTIONS", "Cache-Control": "no-store" }, l = /* @__PURE__ */ p((o, c = 200) => new Response(JSON.stringify(o), { status: c, headers: { ...G, "Content-Type": "application/json" } }), "json"), r = /* @__PURE__ */ p((o, c = 200) => l({ success: !0, data: o }, c), "good"), R = A(async (o, c) => {
  let g = new URL(c.url), t = g.pathname.replace(/^\/api/, ""), a = c.method;
  try {
    if (a === "OPTIONS") return new Response(null, { status: 204, headers: G });
    if (t === "/health" && a === "GET") return l({ status: "OK", service: "eklb-hotel-convex" });
    let e = ["POST", "PATCH", "PUT"].includes(a) ? await c.json() : {}, w = /* @__PURE__ */ p(() => c.headers.get("Authorization")?.replace(/^Bearer /i, "") || c.headers.get("x-admin-token") || c.headers.get("x-rider-token") || "", "token"), h = /* @__PURE__ */ p(async () => {
      let i = w();
      if (!/^[a-f0-9]{64}$/.test(i)) throw Error("Unauthorized");
      return o.runAction(s("authCrypto:hashToken"), { token: i });
    }, "tokenHash"), n = /* @__PURE__ */ p(async () => ({ tokenHash: await h() }), "admin");
    if (t === "/admin/login" && a === "POST") return l(await o.runAction(s("authCrypto:login"), { email: String(e.email || e.username || ""), password: String(e.password || "") }));
    if ((t === "/admin/verify" || t === "/admin/verify-token") && a === "GET") return l({ success: !0, admin: await o.runQuery(s("auth:verify"), await n()) });
    if (t === "/public/hotel/availability" && a === "GET") return r(await o.runQuery(s("hotel:availability"), { arrival: g.searchParams.get("arrival") || "", departure: g.searchParams.get("departure") || "", guests: Number(g.searchParams.get("guests") || 1) }));
    if (t === "/public/hotel/booking-lookup" && a === "POST") {
      let i = String(e.bookingId || "").trim();
      if (!/^[a-zA-Z0-9_-]{10,100}$/.test(i)) throw Error("Booking not found");
      if (!await o.runMutation(s("auth:limit"), { key: "booking-lookup:" + i, max: 15, windowMs: 6e5 })) throw Error("Too many lookup attempts");
      return r(await o.runQuery(s("hotel:lookup"), { bookingId: i, phone: String(e.phone || "") }));
    }
    let v = { roomId: e.roomId, arrival: e.arrival, departure: e.departure, guestName: e.guestName, phone: e.phone, guests: Number(e.guests) };
    if (t === "/public/hotel/reservations" && a === "POST") return r(await o.runMutation(s("hotel:book"), v), 201);
    if (t === "/admin/hotel/rooms" && a === "GET") return r(await o.runQuery(s("hotel:list"), await n()));
    if (t === "/admin/hotel/rooms" && a === "POST") return r(await o.runMutation(s("hotel:createRoom"), { ...await n(), number: e.number, type: e.type, rate: Number(e.rate), capacity: Number(e.capacity) }), 201);
    if (t === "/admin/hotel/reservations" && a === "POST") return r(await o.runMutation(s("hotel:book"), { ...await n(), ...v }), 201);
    let P = t.match(/^\/admin\/hotel\/rooms\/([^/]+)$/);
    if (P && a === "PATCH") return r(await o.runMutation(s("hotel:updateRoom"), { ...await n(), roomId: P[1], ...e.state !== void 0 ? { state: e.state } : {}, ...e.rate !== void 0 ? { rate: Number(e.rate) } : {} }));
    let T = t.match(/^\/admin\/hotel\/rooms\/([^/]+)\/reservations\/([^/]+)\/([^/]+)$/);
    if (T && a === "POST") return r(await o.runMutation(s("hotel:transition"), { ...await n(), roomId: T[1], bookingId: T[2], action: T[3], ...e.amount !== void 0 ? { amount: Number(e.amount) } : {}, ...e.description !== void 0 ? { description: e.description } : {} }));
    let d = /* @__PURE__ */ p((i, u) => o.runQuery(s("restaurant:" + i), u), "callQ"), m = /* @__PURE__ */ p((i, u) => o.runMutation(s("restaurant:" + i), u), "callM");
    if (t === "/admin/logout" && a === "POST") return r(await o.runMutation(s("auth:revoke"), await n()));
    if (t === "/public/restaurant/catalog" && a === "GET") return r(await d("catalog", {}));
    if (t === "/admin/restaurant/catalog" && a === "GET") return r(await d("catalog", await n()));
    if (t === "/admin/restaurant/categories" && a === "POST") return r(await m("saveCategory", { ...await n(), ...e.id ? { id: e.id } : {}, name: e.name, active: e.active !== !1, sortOrder: Number(e.sortOrder || 0) }));
    if (t === "/admin/restaurant/menu" && a === "POST") return r(await m("saveItem", { ...await n(), ...e.id ? { id: e.id } : {}, categoryId: e.categoryId, name: e.name, description: e.description || "", price: Number(e.price), imageUrl: e.imageUrl || "", available: e.available !== !1, isVeg: e.isVeg !== !1 }));
    let S = t.match(/^\/admin\/restaurant\/menu\/([^/]+)\/availability$/);
    if (S && a === "PATCH") return r(await m("toggleItem", { ...await n(), id: S[1], available: e.available === !0 }));
    if ((t === "/public/restaurant/orders" || t === "/admin/restaurant/orders") && a === "POST")
      return r(await m("placeOrder", { ...t.startsWith("/admin") ? await n() : {}, requestKey: e.requestKey, customerName: e.customerName, customerPhone: e.customerPhone, orderType: e.orderType, paymentMode: e.paymentMode, items: e.items, ...e.address ? { address: e.address } : {}, ...e.table ? { table: e.table } : {}, ...e.bookingId ? { bookingId: e.bookingId } : {} }), 201);
    if (t === "/public/restaurant/track" && a === "POST") return r(await d("track", { orderId: e.orderId, phone: e.phone }));
    if ((t === "/admin/restaurant/orders" || t === "/admin/orders" || t === "/admin/orders/pending" || t === "/admin/orders/ready") && a === "GET") {
      let i = g.searchParams.get("orderType"), u = await d("listOrders", { ...await n(), ...i ? { orderType: i } : {} });
      return t.endsWith("/pending") && (u = u.filter((f) => f.orderStatus === "PENDING")), t.endsWith("/ready") && (u = u.filter((f) => f.orderStatus === "READY")), l({ success: !0, data: u, total: u.length });
    }
    if ((t === "/admin/restaurant/riders" || t === "/admin/riders") && a === "GET") return r(await d("riders", await n()));
    if (t === "/admin/restaurant/settings" && a === "GET") return r(await d("getSettings", await n()));
    if (t === "/admin/restaurant/settings" && a === "PUT") return r(await m("saveSettings", { ...await n(), restaurantName: e.restaurantName, deliveryEnabled: e.deliveryEnabled === !0, pickupEnabled: e.pickupEnabled === !0, dineInEnabled: e.dineInEnabled === !0, roomServiceEnabled: e.roomServiceEnabled === !0, deliveryFee: Number(e.deliveryFee), paperWidth: e.paperWidth || "80" }));
    if (t === "/admin/restaurant/staff" && a === "GET") return r(await o.runQuery(s("auth:staffList"), await n()));
    if (t === "/admin/restaurant/staff" && a === "POST") return r(await o.runAction(s("authCrypto:createStaff"), { ...await n(), email: e.email, name: e.name, password: e.password, role: e.role, ...e.phone ? { phone: e.phone } : {} }), 201);
    let O = t.match(/^\/admin\/restaurant\/staff\/([^/]+)$/);
    if (O && a === "PATCH") return r(await o.runMutation(s("auth:setStaffEnabled"), { ...await n(), staffId: O[1], enabled: e.enabled === !0 }));
    let E = t.match(/^\/admin\/restaurant\/orders\/([^/]+)\/([^/]+)$/);
    if (E && a === "POST") return r(await m("manageOrder", { ...await n(), id: E[1], action: E[2], ...e.riderId ? { riderId: e.riderId } : {}, ...e.paymentMode ? { paymentMode: e.paymentMode } : {} }));
    let b = t.match(/^\/admin\/orders\/([^/]+)\/([^/]+)$/), k = { accept: "PREPARING", preparing: "PREPARING", ready: "READY", packing: "READY", "out-for-delivery": "OUT_FOR_DELIVERY", delivered: "DELIVERED", collected: "COLLECTED", cancel: "CANCELLED", "assign-rider": "assign", "assign-driver": "assign" };
    if (b && ["PATCH", "POST"].includes(a) && k[b[2]]) return r(await m("manageOrder", { ...await n(), id: b[1], action: k[b[2]], ...e.riderId ? { riderId: e.riderId } : {} }));
    let I = t.match(/^\/admin\/orders\/([^/]+)$/);
    if (I && a === "GET") return r(await d("orderDetail", { ...await n(), id: I[1] }));
    if (t === "/rider/profile" && a === "GET") return l({ success: !0, rider: await d("driverProfile", await n()) });
    if (t === "/rider/status" && a === "PATCH") return r(await m("driverStatus", { ...await n(), online: e.status !== "OFFLINE" }));
    if ((t === "/rider/orders/active" || t === "/rider/orders/completed" || t === "/rider/orders/available" || t === "/rider/orders/upcoming") && a === "GET") {
      let i = await n(), u = t.endsWith("/available") ? [] : await d("driverOrders", { ...i, mode: t.endsWith("/completed") ? "completed" : "active" });
      return l({ success: !0, orders: u });
    }
    let y = t.match(/^\/rider\/orders\/([^/]+)\/([^/]+)$/);
    if (y && a === "POST") return r(await m("driverAction", { ...await n(), id: y[1], action: y[2], ...e.latitude !== void 0 ? { latitude: Number(e.latitude) } : {}, ...e.longitude !== void 0 ? { longitude: Number(e.longitude) } : {}, ...e.cashCollected === !0 ? { cashCollected: !0 } : {} }));
    if (t === "/rider/notifications" && a === "GET")
      return await d("driverProfile", await n()), l({ success: !0, notifications: [] });
    if (t === "/rider/stats" && a === "GET") {
      let i = await n(), u = await d("driverOrders", { ...i, mode: "completed" });
      return l({ success: !0, totalDeliveries: u.length, totalCollected: u.filter((f) => f.paymentStatus === "PAID").reduce((f, M) => f + M.totalAmount, 0) });
    }
    if (t === "/admin/settings" && a === "GET") {
      let i = await d("getSettings", await n());
      return r({ ...i, deliveryHours: { enabled: i.deliveryEnabled, from: "00:00", to: "23:59" }, pickupHours: { enabled: i.pickupEnabled, from: "00:00", to: "23:59" } });
    }
    if (t === "/admin/order-modes" && a === "GET") {
      let i = await d("getSettings", await n());
      return r({ deliveryEnabled: i.deliveryEnabled, pickupEnabled: i.pickupEnabled });
    }
    if (t === "/public/print-settings" && a === "GET") {
      let i = await d("getSettings", {});
      return r({ paperWidth: i.paperWidth });
    }
    if (t === "/public/delivery-settings" && a === "GET") {
      let i = await d("getSettings", {});
      return r({ deliveryFee: i.deliveryFeePaise / 100 });
    }
    if ((t === "/menu" || t === "/categories") && a === "GET") {
      let i = await d("catalog", {});
      return r(t === "/menu" ? i.items : i.categories);
    }
    return l({ success: !1, message: "This legacy integration is not enabled in the Convex release" }, 404);
  } catch (e) {
    let w = String(e?.message || e), h = w.match(/(?:Error:|Uncaught Error:) ([^\n]+)/)?.[1] || w.split(`
`)[0];
    return l({ success: !1, message: h }, /Unauthorized|Invalid credentials/.test(h) ? 401 : /Forbidden/.test(h) ? 403 : /Too many/.test(h) ? 429 : 400);
  }
});
for (let o of ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"]) N.route({ pathPrefix: "/api/", method: o, handler: R });
var H = N;
export {
  H as default
};

