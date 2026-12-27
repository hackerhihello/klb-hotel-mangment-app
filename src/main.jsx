import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BedDouble,
  Utensils,
  ClipboardList,
  ShoppingBag,
  UserRound,
  Search,
  Plus,
  Minus,
  X,
  ArrowRight,
  Users,
  Settings2,
  ChartNoAxesCombined,
  Printer,
  Phone,
  MapPin,
  Check,
  CalendarDays,
  ChevronRight,
  LayoutGrid,
  Truck,
} from "lucide-react";
import { admin, demo, switchMode, useData, login, role, roles } from "./data";
import {
  today,
  nights,
  available,
  modes,
  flow,
  team,
  done,
} from "../convex/klbRules";
import "./style.css";
const money = (n) => "₹" + n.toLocaleString("en-IN");
const sum = (list, f) => list.reduce((n, x) => n + f(x), 0);
const tomorrow = (d) =>
  new Date(Date.parse(d) + 86400000).toISOString().slice(0, 10);
const pics = {
  Breakfast: "breakfast",
  "Dosa Items": "breakfast",
  "North Indian Meals": "north_indian_meals",
  "South Indian Meals": "south_indian_meals",
  Curries: "indian_curries",
};
const values = (e) => Object.fromEntries(new FormData(e.currentTarget));
const id = (o) => "#" + o.id.slice(-6).toUpperCase();
function Brand() {
  return (
    <div className="brand">
      <img src="/logo.png" alt="" />{" "}
      <div>
        KLB Hotel<small>{admin ? "Administration" : "Dining & stays"}</small>
      </div>
    </div>
  );
}
export function App() {
  const { data, change, error } = useData();
  const [page, go] = useState(""),
    [modal, open] = useState(""),
    [message, say] = useState(""),
    [busy, lock] = useState(false),
    [register, signup] = useState(false);
  const [category, pick] = useState("All"),
    [search, find] = useState(""),
    [cart, bag] = useState(() => JSON.parse(sessionStorage.cart || "{}")),
    [mode, serve] = useState(modes[0]),
    [filter, show] = useState("Active");
  const [start, arrive] = useState(today()),
    [end, leave] = useState(tomorrow(today())),
    [guests, count] = useState(2);
  const [resume, setResume] = useState(null);
  useEffect(() => {
    if (!data?.user || !sessionStorage.klbResume) return;
    const saved = JSON.parse(sessionStorage.klbResume);
    sessionStorage.removeItem("klbResume");
    if (admin || data.user.role === "Driver") return;
    if (saved.cart) {
      open("cart");
      return;
    }
    const booking = data.items.find(
      (i) => i.active && i.room && i.id === saved.room,
    );
    if (booking) {
      arrive(saved.start);
      leave(saved.end);
      count(saved.guests);
      go("Rooms");
      open({ booking });
    }
  }, [data]);
  useEffect(() => {
    if (modal !== "account") setResume(null);
  }, [modal]);
  useEffect(() => {
    sessionStorage.cart = JSON.stringify(cart);
  }, [cart]);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => say(""), 4300);
      return () => clearTimeout(t);
    }
  }, [message]);
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") open("");
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  async function run(fn, success) {
    if (busy) return;
    lock(true);
    try {
      await fn();
      if (success) say(success);
    } catch (e) {
      say(e.data || e.message);
    } finally {
      lock(false);
    }
  }
  if (!data)
    return (
      <center>
        <Brand />
        <p>{error || "Connecting to KLB Hotel…"}</p>
        {error && <button onClick={switchMode}>Open local demo</button>}
      </center>
    );
  const { items, users, user: u, orders, stays, offers } = data;
  const manager = u?.role === "Admin",
    staff = team(u),
    driver = u?.role === "Driver";
  const nav = [
    ...(staff || driver
      ? [[driver ? "Deliveries" : "Orders", driver ? Truck : ClipboardList]]
      : []),
    ...(!driver
      ? [
          ["Dining", Utensils],
          ["Rooms", BedDouble],
        ]
      : []),
    ...(!staff && !driver ? [["Activity", ClipboardList]] : []),
    ...(manager
      ? [
          ["Catalog", Settings2],
          ["People", Users],
          ["Reports", ChartNoAxesCombined],
        ]
      : []),
  ];
  const active = nav.some(([n]) => n === page) ? page : nav[0][0];
  function visit(n) {
    go(n);
    open("");
    find("");
    show("Active");
    window.scrollTo(0, 0);
  }
  const lines = items
    .filter((i) => cart[i.id] && i.active)
    .map((i) => ({ ...i, qty: cart[i.id] }));
  const total = sum(lines, (x) => x.price * x.qty),
    qty = sum(lines, (x) => x.qty);
  function step(item, n) {
    bag({
      ...cart,
      [item.id]: Math.max(0, Math.min(50, (cart[item.id] || 0) + n)),
    });
  }
  function add(item) {
    return cart[item.id] ? (
      <div className="step">
        <button aria-label="Remove one" onClick={() => step(item, -1)}>
          <Minus />
        </button>
        {cart[item.id]}
        <button aria-label="Add one" onClick={() => step(item, 1)}>
          <Plus />
        </button>
      </div>
    ) : (
      <button className="add" onClick={() => step(item, 1)}>
        Add <Plus />
      </button>
    );
  }
  const dishes = items.filter((i) => !i.room && i.active),
    cats = ["All", ...new Set(dishes.map((i) => i.category))];
  const matches = (i) =>
    [i.name, i.category, i.mode, i.phone, i.detail, i.email, i.id]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase().trim());
  const list = dishes.filter(
    (i) => (category === "All" || category === i.category) && matches(i),
  );
  const searchBox = (
    <label className="search">
      <Search />
      <input
        placeholder={active === "Dining" ? "Search dishes…" : "Search…"}
        value={search}
        onChange={(e) => find(e.target.value)}
      />
    </label>
  );
  const room = modal?.booking,
    edit = modal?.edit,
    stay = room && nights(start, end);
  const act = (o, action, extra = {}) =>
    run(
      () => change({ id: o.id, status: o.status, action, ...extra }),
      "Updated",
    );
  const account = (
    <>
      <h2>{u?.name || (register ? "Create account" : "Sign in")}</h2>
      {demo ? (
        <>
          <p>
            Local demo · Use fictional details only. Changes stay on this
            device.
          </p>
          {users.map((x) => (
            <button className="line" key={x.id} onClick={() => role(x.id)}>
              {x.name} · {x.role}
              {x.id === u.id ? <Check /> : <ChevronRight />}
            </button>
          ))}
          <button
            className="text"
            onClick={() => {
              localStorage.removeItem("klbExample");
              location.reload();
            }}
          >
            Reset sample data
          </button>
        </>
      ) : u ? (
        <>
          <p>{u.role}</p>
          <button
            onClick={() =>
              run(async () => {
                await change({ action: "logout" });
                localStorage.removeItem("klbToken");
                sessionStorage.removeItem("cart");
                location.reload();
              })
            }
          >
            Sign out
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fields = values(e);
            run(() => login(fields, resume));
          }}
        >
          {register && (
            <label>
              Full name
              <input name="name" required minLength="2" />
            </label>
          )}
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              required
              minLength="10"
              placeholder="At least 10 characters"
            />
          </label>
          <button disabled={busy}>
            {register ? "Create guest account" : "Sign in"}
          </button>
          <button
            type="button"
            className="text"
            onClick={() => signup(!register)}
          >
            {register ? "Already registered? Sign in" : "Create guest account"}
          </button>
        </form>
      )}
      {manager && (
        <a className="line" href={admin ? "/" : "/admin"}>
          {admin ? "Open app" : "Website admin"}
          <ArrowRight />
        </a>
      )}
      <button className="text" onClick={switchMode}>
        {demo ? "Connect to Convex" : "Open local demo"}
      </button>
    </>
  );
  const toast = message && <aside role="status">{message}</aside>;
  if (admin && !manager)
    return (
      <center>
        <Brand />
        <p>Administrator access required</p>
        {account}
        {toast}
      </center>
    );
  const results = orders.filter(
    (o) =>
      matches(o) &&
      (filter === "All" ||
        (filter === "Active"
          ? !done(o)
          : filter === "Closed"
            ? done(o)
            : filter === "Rooms"
              ? o.room
              : o.mode === filter)),
  );
  const paid = orders.filter((o) => o.paid),
    sales = {};
  paid.forEach((o) =>
    o.room
      ? (sales.Rooms = (sales.Rooms || 0) + o.total)
      : o.lines.forEach(
          (l) =>
            (sales[l.category] = (sales[l.category] || 0) + l.price * l.qty),
        ),
  );
  return (
    <>
      <header>
        <div className="wrap">
          <Brand />
          <nav>
            {nav.map(([n, Icon]) => (
              <button
                key={n}
                className={active === n ? "selected" : ""}
                onClick={() => visit(n)}
              >
                <Icon />
                {n}
              </button>
            ))}
          </nav>
          <div className="actions">
            <button className="quiet" onClick={() => open("account")}>
              <UserRound />
              {demo ? "Demo · " + u.role : u?.name || "Sign in"}
            </button>
            {!driver && (
              <button aria-label="Cart" onClick={() => open("cart")}>
                <ShoppingBag />
                {qty}
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="wrap">
        {active === "Orders" && (
          <section className="overview">
            {[
              [
                ClipboardList,
                "New orders",
                orders.filter((o) => o.status === "New").length,
              ],
              [
                CalendarDays,
                "Arrivals today",
                orders.filter(
                  (o) => o.start === today() && o.status === "Confirmed",
                ).length,
              ],
              [
                BedDouble,
                "Checked in",
                orders.filter((o) => o.status === "Checked in").length,
              ],
              [
                Truck,
                "Active deliveries",
                orders.filter((o) => o.mode === "Delivery" && !done(o)).length,
              ],
            ].map(([Icon, title, value]) => (
              <div key={title}>
                <Icon />
                <span>{title}</span>
                <b>{value}</b>
              </div>
            ))}
          </section>
        )}
        {active === "Dining" ? (
          <>
            <section className="hero">
              <div>
                <small>
                  <span /> KLB STAYS
                </small>
                <h1>Make it a getaway.</h1>
                <p>Explore our rooms and plan your stay.</p>
                <button onClick={() => visit("Rooms")}>
                  Browse rooms <ArrowRight />
                </button>
              </div>
            </section>
            <div className="heading">
              <h2>Restaurant menu</h2>
              {searchBox}
            </div>
            <div className="tabs">
              {cats.map((c) => (
                <button
                  key={c}
                  className={category === c ? "on" : ""}
                  onClick={() => pick(c)}
                >
                  {c === "All" && <LayoutGrid />}
                  {c}
                </button>
              ))}
            </div>
            {category === "All" && !search && (
              <div className="featured">
                {Object.entries(pics)
                  .filter(([k]) => cats.includes(k) && k !== "Dosa Items")
                  .map(([k, p]) => (
                    <button key={k} onClick={() => pick(k)}>
                      <img src={"/" + p + ".png"} alt="" />
                      {k}
                      <ChevronRight />
                    </button>
                  ))}
              </div>
            )}
            {!list.length && <p>No dishes available for this selection.</p>}
            {cats
              .slice(1)
              .sort((a, b) => Number(!!pics[b]) - Number(!!pics[a]))
              .map((c) => {
                const group = list.filter((i) => i.category === c);
                return group.length ? (
                  <section key={c}>
                    <h3>
                      {c} <em>{group.length}</em>
                    </h3>
                    <div className="grid">
                      {group.map((i) => (
                        <article key={i.id} className="dish">
                          <div>
                            <i /> <b>{i.name}</b>
                            <strong>{money(i.price)}</strong>
                          </div>
                          {add(i)}
                        </article>
                      ))}
                    </div>
                  </section>
                ) : null;
              })}
          </>
        ) : active === "Rooms" ? (
          <>
            <h1>Find a room</h1>
            <article className="dates">
              <label>
                Check-in
                <input
                  type="date"
                  min={today()}
                  value={start}
                  onChange={(e) => {
                    const d = e.target.value;
                    if (d) {
                      arrive(d);
                      if (end <= d) leave(tomorrow(d));
                    }
                  }}
                />
              </label>
              <label>
                Check-out
                <input
                  type="date"
                  min={tomorrow(start)}
                  value={end}
                  onChange={(e) => e.target.value && leave(e.target.value)}
                />
              </label>
              <label>
                Guests
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => count(+e.target.value)}
                />
              </label>
            </article>
            <div className="grid">
              {items
                .filter((i) => i.room && i.active)
                .map((i) => {
                  const left = available(i, stays, start, end);
                  return (
                    <article className="room" key={i.id}>
                      <img src={"/room" + i.photo + ".jpg"} alt={i.name} />
                      <div>
                        <h3>{i.name}</h3>
                        <p>
                          Up to {i.capacity} guests · {left} available
                        </p>
                        <div className="row">
                          <b>{money(i.price)} / night</b>
                          <button
                            disabled={
                              !left ||
                              guests > i.capacity ||
                              guests < 1 ||
                              nights(start, end) < 1 ||
                              nights(start, end) > 30
                            }
                            onClick={() => {
                              if (!u)
                                setResume({ room: i.id, start, end, guests });
                              open(u ? { booking: i } : "account");
                            }}
                          >
                            {!left
                              ? "Sold out"
                              : guests > i.capacity
                                ? "Too many guests"
                                : "Reserve"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
            <p>Choose 1–30 nights. Payment at the hotel.</p>
          </>
        ) : (
          <>
            <div className="heading">
              <h2>{active}</h2>
              {active !== "Reports" && searchBox}
            </div>
            {active === "Reports" ? (
              <>
                <div className="grid">
                  {[
                    ["Collected", money(sum(paid, (o) => o.total))],
                    [
                      "Outstanding",
                      money(
                        sum(
                          orders.filter(
                            (o) => !o.paid && o.status !== "Cancelled",
                          ),
                          (o) => o.total,
                        ),
                      ),
                    ],
                    [
                      "Bookings",
                      orders.filter((o) => o.room && o.status !== "Cancelled")
                        .length,
                    ],
                  ].map(([k, v]) => (
                    <article key={k}>
                      {k}
                      <h2>{v}</h2>
                    </article>
                  ))}
                </div>
                <h3>Collected by category</h3>
                {Object.entries(sales).map(([k, v]) => (
                  <article className="row" key={k}>
                    {k}
                    <b>{money(v)}</b>
                  </article>
                ))}
                <h3>Driver performance</h3>
                {users
                  .filter((x) => x.role === "Driver")
                  .map((x) => (
                    <article key={x.id}>
                      {x.name} ·{" "}
                      {
                        orders.filter(
                          (o) => o.driver === x.id && o.status === "Delivered",
                        ).length
                      }{" "}
                      delivered
                    </article>
                  ))}
              </>
            ) : active === "People" ? (
              users.filter(matches).map((x) => (
                <article key={x.id} className="row">
                  <div>
                    <b>{x.name}</b>
                    <p>
                      {x.email} {x.online && "Online"}
                    </p>
                  </div>
                  <select
                    aria-label="Role"
                    disabled={u.id === x.id}
                    value={x.role}
                    onChange={(e) => act(x, "role", { role: e.target.value })}
                  >
                    {roles.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </article>
              ))
            ) : active === "Catalog" ? (
              <>
                <div className="tools">
                  {[false, true].map((r) => (
                    <button
                      key={String(r)}
                      onClick={() => open({ edit: { room: r, active: true } })}
                    >
                      <Plus />
                      {r ? "Room" : "Dish"}
                    </button>
                  ))}
                </div>
                {items.filter(matches).map((i) => (
                  <button
                    key={i.id}
                    className="line"
                    onClick={() => open({ edit: i })}
                  >
                    <div>
                      {i.name}
                      <small>
                        {i.category} · {i.active ? "Available" : "Hidden"}
                      </small>
                    </div>
                    {money(i.price)}
                    <Settings2 />
                  </button>
                ))}
              </>
            ) : (
              <>
                {driver && (
                  <>
                    <button
                      onClick={() => run(() => change({ action: "online" }))}
                    >
                      {u.online ? "Online · Go offline" : "Go online"}
                    </button>
                    {offers.map((o) => (
                      <article className="row" key={o.id}>
                        Delivery {id(o)} · {money(o.total)}
                        <button
                          onClick={() => act(o, "assign", { driver: u.id })}
                        >
                          Accept
                        </button>
                      </article>
                    ))}
                  </>
                )}
                <div className="tabs">
                  {[
                    "Active",
                    "All",
                    "Closed",
                    ...(!driver ? ["Rooms", ...modes] : []),
                  ].map((f) => (
                    <button
                      key={f}
                      className={filter === f ? "on" : ""}
                      onClick={() => show(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                {!u ? (
                  <button onClick={() => open("account")}>
                    Sign in to track orders
                  </button>
                ) : !results.length ? (
                  <article>No matching orders or bookings.</article>
                ) : (
                  <div className="grid orders">
                    {results.map((o) => (
                      <Order
                        key={o.id}
                        {...{ o, act, staff, driver, users, busy }}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>
      {qty > 0 && active === "Dining" && (
        <button className="floating" onClick={() => open("cart")}>
          <ShoppingBag /> View cart · {qty} <b>{money(total)}</b>
          <ArrowRight />
        </button>
      )}
      {modal && (
        <div
          className="shade"
          onClick={(e) => e.target === e.currentTarget && open("")}
        >
          <section className="sheet" role="dialog">
            <button
              aria-label="Close"
              className="close quiet"
              onClick={() => open("")}
            >
              <X />
            </button>
            {modal === "account" ? (
              account
            ) : edit ? (
              <Editor
                item={edit}
                save={(p) =>
                  run(async () => {
                    await change(p);
                    open("");
                  }, "Saved")
                }
              />
            ) : (
              <>
                <h2>{room ? room.name : "Your cart"}</h2>
                {room ? (
                  <p>
                    {start} → {end} · {guests} guests · {stay} nights
                  </p>
                ) : lines.length ? (
                  lines.map((i) => (
                    <div className="line" key={i.id}>
                      {i.name} {money(i.price * i.qty)}
                      {add(i)}
                    </div>
                  ))
                ) : (
                  <p>Your cart is empty.</p>
                )}
                {(room || qty > 0) &&
                  (u ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const p = {
                          ...values(e),
                          action: "create",
                          ...(room
                            ? {
                                mode: "Stay",
                                room: room.id,
                                start,
                                end,
                                guests,
                                total: stay * room.price,
                              }
                            : {
                                mode,
                                total,
                                lines: lines.map(({ id, qty }) => ({
                                  id,
                                  qty,
                                })),
                              }),
                        };
                        run(
                          async () => {
                            await change(p);
                            if (!room) bag({});
                            visit(staff ? "Orders" : "Activity");
                          },
                          room ? "Room confirmed" : "Order placed",
                        );
                      }}
                    >
                      {!room && (
                        <>
                          <label>
                            Service
                            <select
                              value={mode}
                              onChange={(e) => serve(e.target.value)}
                            >
                              {modes.map((m) => (
                                <option key={m}>{m}</option>
                              ))}
                            </select>
                          </label>
                          {mode !== "Pickup" && (
                            <label key={mode}>
                              {mode === "Delivery"
                                ? "Delivery address"
                                : mode === "Dine-in"
                                  ? "Table number"
                                  : "Room number"}
                              <input name="detail" required />
                            </label>
                          )}
                        </>
                      )}
                      <label>
                        Guest name
                        <input
                          name="name"
                          required
                          defaultValue={staff ? "" : u.name}
                        />
                      </label>
                      <label>
                        Mobile number
                        <input
                          type="tel"
                          name="phone"
                          pattern="[6-9][0-9]{9}"
                          required
                          placeholder="10 digits"
                        />
                      </label>
                      <label>
                        Notes
                        <input name="notes" maxLength="200" />
                      </label>
                      <p>
                        {!room && mode === "Delivery"
                          ? "Cash on delivery"
                          : "Pay at hotel"}
                      </p>
                      <button disabled={busy}>
                        {room ? "Confirm booking" : "Place order"} ·{" "}
                        {money(room ? room.price * stay : total)}
                      </button>
                    </form>
                  ) : (
                    <button
                      onClick={() => {
                        setResume({ cart: true });
                        open("account");
                      }}
                    >
                      Sign in to continue
                    </button>
                  ))}
              </>
            )}
          </section>
        </div>
      )}
      {toast}
    </>
  );
}
function Order({ o, act, staff, driver, users, busy }) {
  const next = flow(o)[flow(o).indexOf(o.status) + 1];
  return (
    <article className="order">
      <div className="row">
        <b>
          {o.mode} {id(o)}
        </b>
        <em>{o.status}</em>
      </div>
      <p>{new Date(o.created).toLocaleString("en-IN")}</p>
      <b>
        {o.name} · {o.detail}
      </b>
      {o.room ? (
        <p>
          {o.start} → {o.end} · {o.guests} guests
        </p>
      ) : (
        o.lines.map((l, i) => (
          <div className="row" key={i}>
            {l.qty} × {l.name}
            <span>{money(l.qty * l.price)}</span>
          </div>
        ))
      )}
      {o.notes && <p>{o.notes}</p>}
      <div className="row">
        <strong>{money(o.total)}</strong>
        {o.paid ? "Paid" : o.status === "Cancelled" ? "Cancelled" : "Unpaid"}
      </div>
      {o.driverName && <p>Driver · {o.driverName}</p>}
      <div className="tools">
        <a href={"tel:" + o.phone}>
          <Phone />
          {o.phone}
        </a>
        {o.mode === "Delivery" && (
          <a
            target="_blank"
            rel="noreferrer"
            href={"https://maps.google.com/?q=" + encodeURIComponent(o.detail)}
          >
            <MapPin />
            Map
          </a>
        )}
        <button
          className="quiet"
          onClick={(e) => {
            const a = e.currentTarget.closest("article");
            a.classList.add("print");
            window.print();
            a.classList.remove("print");
          }}
        >
          <Printer />
          Print
        </button>
      </div>
      {staff &&
        o.mode === "Delivery" &&
        ["New", "Preparing", "Ready"].includes(o.status) && (
          <select
            aria-label="Driver"
            value={o.driver || ""}
            onChange={(e) => act(o, "assign", { driver: e.target.value })}
          >
            <option disabled value="">
              Assign online driver
            </option>
            {users
              .filter(
                (x) => x.role === "Driver" && (x.online || x.id === o.driver),
              )
              .map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
          </select>
        )}
      <div className="tools">
        {!done(o) &&
          (staff ||
            (driver &&
              ["Ready", "Picked up", "On the way"].includes(o.status))) && (
            <button disabled={busy} onClick={() => act(o, "next")}>
              {next}
              <ArrowRight />
            </button>
          )}
        {staff && !o.paid && o.status !== "Cancelled" && (
          <button
            className="quiet"
            disabled={busy}
            onClick={() =>
              confirm("Confirm payment received?") && act(o, "pay")
            }
          >
            Mark paid
          </button>
        )}
        {!driver &&
          !done(o) &&
          !o.paid &&
          o.status !== "Checked in" &&
          (staff || o.status === flow(o)[0]) && (
            <button
              className="text"
              onClick={() =>
                confirm("Cancel " + id(o) + "?") && act(o, "cancel")
              }
            >
              Cancel
            </button>
          )}
      </div>
    </article>
  );
}
function Editor({ item: i, save }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = values(e);
        save({
          ...i,
          ...f,
          action: "edit",
          price: +f.price,
          active: !!f.active,
          ...(i.room ? { units: +f.units, capacity: +f.capacity } : {}),
        });
      }}
    >
      <h2>{i.room ? "Room type" : "Menu item"}</h2>
      {(i.room
        ? ["name", "price", "units", "capacity"]
        : ["name", "category", "price"]
      ).map((n) => (
        <label key={n}>
          {n}
          <input
            name={n}
            required
            defaultValue={i[n]}
            type={["name", "category"].includes(n) ? "text" : "number"}
            min="1"
          />
        </label>
      ))}
      <label>
        <input type="checkbox" name="active" defaultChecked={i.active} />{" "}
        Available
      </label>
      <button>Save changes</button>
    </form>
  );
}
if (document.getElementById("root"))
  createRoot(document.getElementById("root")).render(<App />);
