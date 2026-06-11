import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/** URL-safe random token for public delivery links. */
export function generateToken(bytes = 18): string {
  return randomBytes(bytes).toString("base64url");
}

/** Hash a delivery-link password as `salt:hash` using scrypt. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/** Constant-time verification of a password against a stored `salt:hash`. */
export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const original = Buffer.from(hash, "hex");
  return (
    candidate.length === original.length &&
    timingSafeEqual(candidate, original)
  );
}
