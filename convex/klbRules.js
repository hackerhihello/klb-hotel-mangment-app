import menu from "./menu.json";
export const catalog = [
  ...["Classic King", "Deluxe Double", "Family Suite"].map((name, i) => ({
    id: "r" + i,
    room: true,
    name,
    category: "Rooms",
    price: [2200, 3200, 4900][i],
    capacity: [2, 2, 4][i],
    units: [4, 3, 2][i],
    photo: i,
    active: true,
  })),
  ...menu.map((item, i) => ({ ...item, id: "m" + i, active: true })),
];
export const modes = ["Room service", "Dine-in", "Pickup", "Delivery"];
export const steps = {
  Stay: ["Confirmed", "Checked in", "Checked out"],
  Delivery: [
    "New",
    "Preparing",
    "Ready",
    "Picked up",
    "On the way",
    "Delivered",
  ],
  Food: ["New", "Preparing", "Ready", "Completed"],
};
export const flow = (o) => steps[o.mode] || steps.Food;
export const done = (o) =>
  o.status === "Cancelled" || o.status === flow(o).at(-1);
export const today = () =>
  new Date(Date.now() + 19800000).toISOString().slice(0, 10);
export const nights = (a, b) => (Date.parse(b) - Date.parse(a)) / 86400000;
export const team = (u) => ["Admin", "Staff"].includes(u?.role);
export function check(ok, msg = "Access denied") {
  if (!ok) throw Error(msg);
}
function clean(s, min = 1, max = 200) {
  check(
    typeof s === "string" && s.trim().length >= min && s.length <= max,
    "Check required fields and length",
  );
  return s.trim();
}
function number(n, max) {
  check(Number.isInteger(n) && n >= 1 && n <= max, "Invalid quantity or price");
  return n;
}
export function available(item, orders, start, end) {
  let peak = 0;
  const bookings = orders.filter(
    (o) => o.room === item.id && !done(o) && o.start < end && o.end > start,
  );
  for (const date of [
    start,
    ...bookings.map((o) => o.start).filter((d) => d >= start),
  ]) {
    peak = Math.max(
      peak,
      bookings.filter((o) => o.start <= date && date < o.end).length,
    );
  }
  return Math.max(0, item.units - peak);
}
export function createOrder(u, p, items, bookings) {
  check(team(u) || u?.role === "Guest");
  const phone = clean(p.phone);
  check(/^[6-9]\d{9}$/.test(phone), "Enter a valid Indian mobile number");
  const order = {
    owner: u.id,
    name: clean(p.name, 2, 70),
    phone,
    notes: clean(p.notes || "", 0),
    paid: false,
    created: Date.now(),
  };
  if (p.mode === "Stay") {
    const item = items.find((x) => x.id === p.room && x.room && x.active);
    check(item, "Room unavailable");
    const { start, end } = p,
      count = nights(start, end);
    check(
      [start, end].every(
        (d) =>
          typeof d === "string" &&
          /^\d{4}-\d\d-\d\d$/.test(d) &&
          Number.isFinite(Date.parse(d)) &&
          new Date(d).toISOString().startsWith(d),
      ) &&
        start >= today() &&
        count >= 1 &&
        count <= 30,
      "Select 1–30 nights from today",
    );
    check(
      available(item, bookings, start, end) > 0,
      "Sold out for these dates",
    );
    return {
      ...order,
      start,
      end,
      guests: number(p.guests, item.capacity),
      mode: "Stay",
      room: item.id,
      status: "Confirmed",
      detail: item.name,
      total: item.price * count,
    };
  }
  check(
    modes.includes(p.mode) &&
      Array.isArray(p.lines) &&
      p.lines.length &&
      p.lines.length <= 60,
    "Check order and service type",
  );
  const lines = p.lines.map(({ id, qty }) => {
    const item = items.find((x) => x.id === id && x.active && !x.room);
    check(item, "A dish is unavailable");
    return {
      name: item.name,
      category: item.category,
      price: item.price,
      qty: number(qty, 50),
    };
  });
  return {
    ...order,
    mode: p.mode,
    status: "New",
    detail:
      p.mode === "Pickup"
        ? "Hotel counter"
        : clean(p.detail, p.mode === "Delivery" ? 8 : 1),
    lines,
    total: lines.reduce((s, x) => s + x.price * x.qty, 0),
  };
}
export function updateOrder(u, o, p, driver) {
  check(o, "Order missing");
  if (p.action === "pay") {
    check(team(u) && o.status !== "Cancelled");
    return { paid: true };
  }
  check(!done(o), "Already closed");
  if (p.action === "cancel") {
    check(
      team(u) || (u.id === o.owner && o.status === flow(o)[0] && !o.paid),
      "Contact hotel to cancel",
    );
    check(
      o.status !== "Checked in" && !o.paid,
      "Cannot cancel a paid or checked-in order",
    );
    return { status: "Cancelled" };
  }
  if (p.action === "assign") {
    check(
      o.mode === "Delivery" &&
        flow(o).indexOf(o.status) < 3 &&
        driver?.role === "Driver" &&
        driver.online &&
        (team(u) || (u.id === driver.id && !o.driver)),
    );
    return { driver: driver.id, driverName: driver.name };
  }
  const path = flow(o),
    i = path.indexOf(o.status);
  check(
    p.action === "next" &&
      p.status === o.status &&
      (team(u) || (u.role === "Driver" && u.id === o.driver && i >= 2)),
  );
  if (o.mode === "Delivery" && i === 2)
    check(o.driver, "Assign a driver first");
  if (o.mode === "Stay" && i === 0)
    check(today() >= o.start && today() < o.end, "Outside check-in dates");
  return { status: path[i + 1] };
}
export function editItem(old, p, id) {
  const room = old?.room || (!old && p.room === true);
  const item = {
    id,
    name: clean(p.name, 2, 80),
    category: room ? "Rooms" : clean(p.category, 1, 50),
    price: number(p.price, 1000000),
    active: p.active === true,
  };
  if (room)
    Object.assign(item, {
      room: true,
      capacity: number(p.capacity, 20),
      units: number(p.units, 500),
      photo: old?.photo ?? 0,
    });
  return item;
}
