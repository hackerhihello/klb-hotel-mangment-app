import { ConvexError } from "convex/values";

export function mobile(value) {
  const digits = value
    .trim()
    .replace(/[ ()-]/g, "")
    .replace(/^(?:\+?91|0)(?=[6-9]\d{9}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits))
    throw new ConvexError("Enter a 10-digit Indian mobile number");
  return digits;
}
export function address(value) {
  const email = value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150)
    throw new ConvexError("Enter a valid email address");
  return email;
}
