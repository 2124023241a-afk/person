import { cookies } from "next/headers";
import crypto from "crypto";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

function loadAuthSecret(): string {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  const secretPath = join(process.cwd(), ".auth-secret");
  try {
    if (existsSync(secretPath)) {
      const stored = readFileSync(secretPath, "utf8").trim();
      if (stored) return stored;
    }
    const secret = "mindquest-" + crypto.randomBytes(32).toString("hex");
    writeFileSync(secretPath, secret, { encoding: "utf8", mode: 0o600 });
    return secret;
  } catch {
    return "mindquest-" + crypto.randomBytes(16).toString("hex");
  }
}

const authSecret = loadAuthSecret();

export interface SessionUser { id: string; name: string; email: string; }

function base64url(buf: Buffer): string { return buf.toString("base64url"); }

export async function createToken(user: SessionUser): Promise<string> {
  const header = base64url(Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const payload = base64url(Buffer.from(JSON.stringify({ ...user, exp: Math.floor(Date.now()/1000) + 604800 })));
  const signature = crypto.createHmac("sha256", authSecret).update(header + "." + payload).digest();
  return header + "." + payload + "." + base64url(signature);
}

export async function verifyToken(token: string): Promise<SessionUser | null> {
  try {
    const [header, payload, sig] = token.split(".");
    const expected = crypto.createHmac("sha256", authSecret).update(header + "." + payload).digest();
    if (base64url(expected) !== sig) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (data.exp && data.exp < Math.floor(Date.now() / 1000)) return null;
    return { id: data.id, name: data.name, email: data.email };
  } catch { return null; }
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;
  if (!token) return null;
  return verifyToken(token);
}
