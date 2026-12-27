"use node";
import { actionGeneric as action, anyApi } from "convex/server";
import { v, ConvexError } from "convex/values";
import { randomBytes, createHash } from "node:crypto";
import bcrypt from "bcryptjs";
export const login = action({
  args: {
    email: v.string(),
    password: v.string(),
    name: v.optional(v.string()),
  },
  handler: async (ctx, { email, password, name }) => {
    email = email.trim().toLowerCase();
    if (
      !/^\S+@\S+\.\S+$/.test(email) ||
      email.length > 150 ||
      password.length < 10 ||
      Buffer.byteLength(password) > 72
    )
      throw new ConvexError("Enter a valid email and password of 10–72 bytes");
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
        throw new ConvexError("Check email and password");
      await ctx.runMutation(api.session, { email, key });
    }
    return token;
  },
});
