"use node";
import { actionGeneric as action, anyApi } from "convex/server";
import { v, ConvexError } from "convex/values";
import { randomBytes, createHash } from "node:crypto";
import bcrypt from "bcryptjs";
import { address, mobile } from "./contacts";

function validatePassword(password) {
  if (password.length < 10 || Buffer.byteLength(password) > 72)
    throw new ConvexError(
      "Use at least 10 characters and at most 72 bytes for the password",
    );
}

export const createStaff = action({
  args: {
    token: v.string(),
    name: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    password: v.string(),
    role: v.union(v.literal("Staff"), v.literal("Driver")),
  },
  handler: async (ctx, { token, name, phone, email, password, role }) => {
    const api = anyApi.klbHotel;
    await ctx.runQuery(api.requireAdmin, { token });
    validatePassword(password);
    name = name.trim();
    if (name.length < 2 || name.length > 70)
      throw new ConvexError("Enter a name of 2–70 characters");
    return ctx.runMutation(api.insertStaff, {
      token,
      name,
      role,
      phone: mobile(phone),
      ...(email?.trim() ? { email: address(email) } : {}),
      hash: await bcrypt.hash(password, 12),
    });
  },
});
export const login = action({
  args: {
    email: v.string(),
    password: v.string(),
    name: v.optional(v.string()),
  },
  handler: async (ctx, { email, password, name }) => {
    // Retain the email argument for compatibility with installed clients.
    email =
      name !== undefined || email.includes("@")
        ? address(email)
        : mobile(email);
    validatePassword(password);
    const api = anyApi.klbHotel;
    const account = await ctx.runMutation(api.attempt, { email });
    if (account === false) throw new ConvexError("Try again in 10 minutes");
    const token = randomBytes(32).toString("hex");
    const key = createHash("sha256").update(token).digest("hex");
    if (name !== undefined) {
      if (account || name.trim().length < 2 || name.length > 70)
        throw new ConvexError("Check name or sign in to your existing account");
      await ctx.runMutation(api.session, {
        email,
        key,
        name: name.trim(),
        hash: await bcrypt.hash(password, 12),
      });
    } else {
      if (!account || !(await bcrypt.compare(password, account.hash)))
        throw new ConvexError("Check your email or mobile number and password");
      await ctx.runMutation(api.session, { email, key, userId: account._id });
    }
    return token;
  },
});
