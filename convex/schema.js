import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
const s = v.string(),
  n = v.number(),
  b = v.boolean(),
  opt = v.optional;
// Existing hotel API tables
const d = defineTable,
  t = v;
var st = t.union(
    t.literal("READY"),
    t.literal("CLEANING"),
    t.literal("MAINTENANCE"),
  ),
  at = t.union(
    t.literal("RESERVED"),
    t.literal("CHECKED_IN"),
    t.literal("CHECKED_OUT"),
    t.literal("CANCELLED"),
  ),
  Ee = t.object({
    description: t.string(),
    amountPaise: t.number(),
    at: t.number(),
  }),
  Mi = {
    rooms: d({
      number: t.string(),
      type: t.string(),
      capacity: t.number(),
      ratePaise: t.number(),
      state: st,
    }).index("by_number", ["number"]),
    bookings: d({
      roomId: t.id("rooms"),
      guestName: t.string(),
      phone: t.string(),
      arrival: t.string(),
      departure: t.string(),
      guests: t.number(),
      nights: t.number(),
      ratePaise: t.number(),
      status: at,
      source: t.union(t.literal("STAFF"), t.literal("WEB")),
      charges: t.array(Ee),
      payments: t.array(Ee),
      checkedInAt: t.optional(t.number()),
      checkedOutAt: t.optional(t.number()),
    })
      .index("by_room", ["roomId"])
      .index("by_phone", ["phone"]),
    staff: d({
      email: t.string(),
      name: t.string(),
      passwordHash: t.string(),
      role: t.union(
        t.literal("Super Admin"),
        t.literal("Admin"),
        t.literal("Delivery"),
        t.literal("Driver"),
      ),
      phone: t.optional(t.string()),
      enabled: t.boolean(),
      online: t.optional(t.boolean()),
      vehicleNumber: t.optional(t.string()),
    })
      .index("by_email", ["email"])
      .index("by_phone", ["phone"]),
    sessions: d({
      tokenHash: t.string(),
      staffId: t.id("staff"),
      expiresAt: t.number(),
    })
      .index("by_hash", ["tokenHash"])
      .index("by_staff", ["staffId"]),
    attempts: d({
      key: t.string(),
      count: t.number(),
      until: t.number(),
    }).index("by_key", ["key"]),
    categories: d({
      name: t.string(),
      slug: t.string(),
      active: t.boolean(),
      sortOrder: t.number(),
    }).index("by_slug", ["slug"]),
    menu: d({
      name: t.string(),
      categoryId: t.id("categories"),
      pricePaise: t.number(),
      description: t.string(),
      imageUrl: t.string(),
      available: t.boolean(),
      isVeg: t.boolean(),
    }).index("by_category", ["categoryId"]),
    orders: d({
      orderId: t.string(),
      customerName: t.string(),
      customerPhone: t.string(),
      orderType: t.union(
        t.literal("PICKUP"),
        t.literal("DELIVERY"),
        t.literal("ROOM_SERVICE"),
        t.literal("DINE_IN"),
      ),
      items: t.array(
        t.object({
          menuId: t.id("menu"),
          name: t.string(),
          quantity: t.number(),
          pricePaise: t.number(),
        }),
      ),
      subtotalPaise: t.number(),
      deliveryPaise: t.number(),
      totalPaise: t.number(),
      orderStatus: t.union(
        t.literal("PENDING"),
        t.literal("PREPARING"),
        t.literal("READY"),
        t.literal("OUT_FOR_DELIVERY"),
        t.literal("DELIVERED"),
        t.literal("COLLECTED"),
        t.literal("CANCELLED"),
      ),
      paymentStatus: t.union(
        t.literal("UNPAID"),
        t.literal("PAID"),
        t.literal("FOLIO"),
      ),
      paymentMode: t.union(
        t.literal("CASH"),
        t.literal("UPI_AT_COUNTER"),
        t.literal("ROOM_FOLIO"),
      ),
      address: t.optional(t.string()),
      table: t.optional(t.string()),
      bookingId: t.optional(t.id("bookings")),
      riderId: t.optional(t.id("staff")),
      riderAcceptedAt: t.optional(t.number()),
      tracking: t.optional(
        t.object({
          latitude: t.number(),
          longitude: t.number(),
          at: t.number(),
        }),
      ),
      history: t.array(
        t.object({ status: t.string(), at: t.number(), by: t.string() }),
      ),
      requestKey: t.optional(t.string()),
    })
      .index("by_orderId", ["orderId"])
      .index("by_rider", ["riderId"])
      .index("by_booking", ["bookingId"])
      .index("by_phone", ["customerPhone"])
      .index("by_request", ["requestKey"]),
    audit: d({
      actorId: t.id("staff"),
      action: t.string(),
      target: t.string(),
      at: t.number(),
    }).index("by_actor", ["actorId"]),
    settings: d({ key: t.string(), value: t.any() }).index("by_key", ["key"]),
  };
export default defineSchema({
  ...Mi,
  klbUsers: defineTable({
    name: s,
    email: opt(s),
    phone: opt(s),
    hash: s,
    role: s,
    online: b,
  })
    .index("email", ["email"])
    .index("phone", ["phone"]),
  klbSessions: defineTable({
    key: s,
    user: v.id("klbUsers"),
    expires: n,
  }).index("key", ["key"]),
  klbAttempts: defineTable({ email: s, time: n, count: n }).index("email", [
    "email",
  ]),
  klbItems: defineTable({
    id: s,
    name: s,
    price: n,
    active: b,
    category: s,
    room: opt(b),
    capacity: opt(n),
    photo: opt(n),
    units: opt(n),
  }).index("item", ["id"]),
  klbOrders: defineTable({
    owner: s,
    name: s,
    phone: s,
    notes: s,
    paid: b,
    created: n,
    mode: s,
    status: s,
    detail: s,
    total: n,
    start: opt(s),
    end: opt(s),
    room: opt(s),
    guests: opt(n),
    driver: opt(s),
    driverName: opt(s),
    lines: opt(v.array(v.object({ name: s, category: s, price: n, qty: n }))),
  })
    .index("owner", ["owner"])
    .index("driver", ["driver"])
    .index("room", ["room", "end"])
    .index("offers", ["mode", "driver", "status"]),
});
