import {
  a as t
} from "./EVCRMLF3.js";

// convex/restaurantRules.js
var D = ["DELIVERED", "COLLECTED", "CANCELLED"], a = {
  PENDING: ["PREPARING", "CANCELLED"],
  PREPARING: ["READY", "CANCELLED"],
  READY: ["OUT_FOR_DELIVERY", "DELIVERED", "COLLECTED", "CANCELLED"],
  OUT_FOR_DELIVERY: ["DELIVERED"],
  DELIVERED: [],
  COLLECTED: [],
  CANCELLED: []
};
function s(r, e) {
  if (!a[r.orderStatus]?.includes(e)) throw Error("Invalid order transition");
  if (e === "OUT_FOR_DELIVERY" && (r.orderType !== "DELIVERY" || !r.riderId)) throw Error("Assign a driver before dispatch");
  if (e === "COLLECTED" && !["PICKUP", "DINE_IN"].includes(r.orderType)) throw Error("Not a collection order");
  if (e === "DELIVERED" && r.orderType === "DELIVERY" && r.orderStatus !== "OUT_FOR_DELIVERY") throw Error("Dispatch delivery first");
  if (e === "DELIVERED" && !["DELIVERY", "ROOM_SERVICE"].includes(r.orderType)) throw Error("Use collection to complete this order");
  if (["DELIVERED", "COLLECTED"].includes(e) && r.paymentStatus !== "PAID" && r.paymentMode !== "ROOM_FOLIO") throw Error("Record payment before completing the order");
  if (e === "CANCELLED" && r.paymentStatus === "PAID") throw Error("Paid orders need a refund before cancellation");
  return e;
}
t(s, "nextOrderStatus");
function L(r, e = 0) {
  if (!Array.isArray(r) || !r.length || r.length > 40) throw Error("Select 1\u201340 menu items");
  let n = r.reduce((i, E) => {
    if (!Number.isInteger(E.quantity) || E.quantity < 1 || E.quantity > 50 || !Number.isSafeInteger(E.pricePaise) || E.pricePaise < 0) throw Error("Invalid item quantity or price");
    return i + E.quantity * E.pricePaise;
  }, 0), o = n + e;
  if (!Number.isSafeInteger(o) || o <= 0 || o > 5e7) throw Error("Invalid order total");
  return { subtotalPaise: n, deliveryPaise: e, totalPaise: o };
}
t(L, "orderTotals");
var c = /* @__PURE__ */ t((r) => {
  if (typeof r != "string") throw Error("Enter a valid phone number");
  let e = r.replace(/\D/g, "");
  if (e.length < 10 || e.length > 15) throw Error("Enter a valid phone number");
  return e;
}, "phoneNumber"), l = /* @__PURE__ */ t((r) => r.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""), "slugify");

export {
  D as a,
  s as b,
  L as c,
  c as d,
  l as e
};

