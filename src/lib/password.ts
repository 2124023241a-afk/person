import crypto from "crypto";
import { promisify } from "util";

const pbkdf2 = promisify(crypto.pbkdf2);
const PREFIX = "pbkdf2_sha512";
const CURRENT_ITERATIONS = 600000;

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;

export function validatePassword(password: unknown): string | null {
  if (typeof password !== "string" || password.length === 0) return "Password is required";
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  if (password.length > MAX_PASSWORD_LENGTH) return "Password is too long";
  return null;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = (await pbkdf2(password, salt, CURRENT_ITERATIONS, 64, "sha512")) as Buffer;
  return `${PREFIX}$${CURRENT_ITERATIONS}$${salt}$${hash.toString("hex")}`;
}

export interface VerifyResult {
  ok: boolean;
  needsRehash: boolean;
}

export async function verifyPassword(password: string, stored: string): Promise<VerifyResult> {
  const parts = stored.split("$");
  if (parts.length === 4 && parts[0] === PREFIX) {
    const [, iterations, salt, hash] = parts;
    const candidate = (await pbkdf2(password, salt, Number(iterations), 64, "sha512")) as Buffer;
    return { ok: safeEqual(candidate, Buffer.from(hash, "hex")), needsRehash: false };
  }

  // Legacy format from earlier versions: salt:hash with 1000 iterations.
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return { ok: false, needsRehash: false };
  const candidate = (await pbkdf2(password, salt, 1000, 64, "sha512")) as Buffer;
  return { ok: safeEqual(candidate, Buffer.from(hash, "hex")), needsRehash: true };
}

function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
