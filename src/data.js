import { useState, useEffect } from "react";
import { ConvexClient, ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { address, mobile } from "../convex/contacts";
import {
  catalog,
  team,
  done,
  createOrder,
  updateOrder,
  editItem,
} from "../convex/klbRules";
export const admin = location.pathname.startsWith("/admin");
export const demo = localStorage.klbMode
  ? localStorage.klbMode === "demo"
  : import.meta.env.VITE_DEMO === "true";
const url =
  import.meta.env.VITE_CONVEX_URL ||
  "https://tangible-sheep-706.eu-west-1.convex.cloud";
function clearSession() {
  for (const key of ["cart", "klbRole", "klbResume", "klbSignIn"]) {
    sessionStorage.removeItem(key);
  }
}
export async function switchMode() {
  const token = localStorage.klbToken;
  clearSession();
  localStorage.removeItem("klbToken");
  localStorage.klbMode = demo ? "live" : "demo";
  if (demo) sessionStorage.klbSignIn = "1";
  // Older builds could leave a live session behind when entering the demo.
  // An unavailable server must never prevent a local exit.
  if (token) {
    const revoke = new ConvexHttpClient(url).mutation(anyApi.klbHotel.change, {
      token,
      p: { action: "logout" },
    });
    await Promise.race([
      revoke.catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]);
  }
  location.reload();
}
export const roles = ["Guest", "Staff", "Driver", "Admin"];
const users = roles.map((role, i) => ({
  role,
  id: String(i),
  name: ["Aarav", "Front desk", "Ravi", "Manager"][i],
  online: role === "Driver",
}));
const sample = () =>
  JSON.parse(localStorage.klbExample || "null") || {
    items: catalog,
    users,
    orders: [],
  };
const client = demo ? null : new ConvexClient(url);
const identity = () => sessionStorage.klbRole || (admin ? "3" : "0");
function preview() {
  const { items, users, orders } = sample(),
    user = users.find((u) => u.id === identity());
  return {
    items,
    users,
    user,
    stays: orders.filter((o) => o.room),
    orders: orders.filter(
      (o) =>
        team(user) || (user.role === "Driver" ? o.driver : o.owner) === user.id,
    ),
    offers: user.online
      ? orders.filter(
          (o) => o.mode === "Delivery" && o.status === "Ready" && !o.driver,
        )
      : [],
  };
}
export function useData() {
  const [data, set] = useState(demo ? preview : null),
    [error, fail] = useState("");
  useEffect(() => {
    const syncSession = ({ key }) => {
      if (key === "klbMode" || key === "klbToken") {
        clearSession();
        location.reload();
      }
    };
    window.addEventListener("storage", syncSession);
    return () => window.removeEventListener("storage", syncSession);
  }, []);
  useEffect(() => {
    if (demo) {
      const refresh = () => set(preview());
      window.addEventListener("storage", refresh);
      return () => window.removeEventListener("storage", refresh);
    }
    const timer = setTimeout(
      () =>
        fail(
          "Waiting for the hotel server. Check the connection or open the local demo.",
        ),
      10000,
    );
    const stop = client.onUpdate(
      anyApi.klbHotel.view,
      { token: localStorage.klbToken || "" },
      (d) => {
        clearTimeout(timer);
        fail("");
        set(d);
      },
      () => fail("The Convex hotel functions are unavailable."),
    );
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, []);
  async function change(p) {
    if (!demo && p.action === "createStaff") {
      const { action, ...fields } = p;
      return client.action(anyApi.klbAuth.createStaff, {
        ...fields,
        token: localStorage.klbToken || "",
      });
    }
    if (!demo)
      return client.mutation(anyApi.klbHotel.change, {
        token: localStorage.klbToken || "",
        p,
      });
    const db = sample(),
      { items, orders, users } = db,
      u = users.find((x) => x.id === identity());
    const user = users.find((x) => x.id === p.id),
      o = orders.find((x) => x.id === p.id);
    if (p.action === "createStaff" || p.action === "contacts") {
      if (u.role !== "Admin") throw Error("Administrator access required");
      const phone = p.phone.trim() ? mobile(p.phone) : "",
        email = p.email.trim() ? address(p.email) : "";
      if (!phone && !email) throw Error("Keep at least one sign-in method");
      if (
        users.some(
          (x) =>
            x.id !== p.id &&
            ((phone && x.phone === phone) || (email && x.email === email)),
        )
      )
        throw Error("Mobile number or email is already linked");
      if (user) Object.assign(user, { phone, email });
      else
        users.push({
          id: crypto.randomUUID(),
          name: p.name,
          phone,
          email,
          role: p.role,
          online: false,
        });
    } else if (p.action === "create")
      orders.unshift({
        ...createOrder(u, p, items, orders),
        id: crypto.randomUUID(),
      });
    else if (p.action === "online") u.online = !u.online;
    else if (p.action === "role") {
      user.role = p.role;
      user.online = false;
    } else if (p.action === "edit") {
      const old = items.find((i) => i.id === p.id),
        item = editItem(old, p, p.id || crypto.randomUUID());
      if (old) Object.assign(old, item);
      else items.unshift(item);
    } else
      Object.assign(
        o,
        updateOrder(
          u,
          o,
          p,
          users.find((x) => x.id === p.driver),
        ),
      );
    localStorage.klbExample = JSON.stringify(db);
    set(preview());
  }
  return { data, change, error };
}
export async function login(fields, resume) {
  localStorage.klbToken = await client.action(anyApi.klbAuth.login, fields);
  if (resume) sessionStorage.klbResume = JSON.stringify(resume);
  location.reload();
}
export function role(id) {
  sessionStorage.klbRole = id;
  location.href = admin && id !== "3" ? "/" : location.href;
}
