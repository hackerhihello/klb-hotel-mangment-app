import {
  a as n
} from "./EVCRMLF3.js";

// convex/rules.js
var c = ["RESERVED", "CHECKED_IN"];
function u(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) throw Error("Enter a valid date");
  let r = /* @__PURE__ */ new Date(t + "T00:00:00Z");
  if (!Number.isFinite(+r) || r.toISOString().slice(0, 10) !== t) throw Error("Enter a valid date");
  return t;
}
n(u, "validateDate");
function d(t, r) {
  let e = (Date.parse(u(r)) - Date.parse(u(t))) / 864e5;
  if (!Number.isInteger(e) || e < 1 || e > 365) throw Error("Stay must be 1\u2013365 nights");
  return e;
}
n(d, "stayNights");
function m(t) {
  if (t === "" || t == null || typeof t == "boolean") throw Error("Enter a valid amount");
  let r = Number(t);
  if (!Number.isFinite(r) || r <= 0 || r > 1e7 || Math.abs(r * 100 - Math.round(r * 100)) > 1e-5) throw Error("Enter a valid amount with at most two decimal places");
  return Math.round(r * 100);
}
n(m, "money");
function p(t, r, e = 100) {
  if (typeof t != "string" || !t.trim() || t.trim().length > e) throw Error(r + " is required");
  return t.trim();
}
n(p, "cleanText");
function l(t) {
  let r = Number(t);
  if (!Number.isInteger(r) || r < 1 || r > 20) throw Error("Guest count must be 1\u201320");
  return r;
}
n(l, "guestsCount");
function f(t, r) {
  return c.includes(t.status) && t.arrival < r.departure && t.departure > r.arrival;
}
n(f, "overlaps");
function h(t) {
  let r = t.nights * t.ratePaise, e = t.charges.reduce((o, i) => o + i.amountPaise, 0), a = t.payments.reduce((o, i) => o + i.amountPaise, 0), s = r + e;
  return { roomPaise: r, chargePaise: e, paidPaise: a, totalPaise: s, balancePaise: s - a };
}
n(h, "bill");
function E() {
  return new Date(Date.now() + 198e5).toISOString().slice(0, 10);
}
n(E, "today");

export {
  c as a,
  u as b,
  d as c,
  m as d,
  p as e,
  l as f,
  f as g,
  h,
  E as i
};

