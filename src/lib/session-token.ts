import crypto from "crypto";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

const ISSUER = "mindquest";
const AUDIENCE = "mindquest-session";
const ALGORITHM = "HS256";
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export interface VerifiedSession extends SessionUser {
  sessionVersion: number;
}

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

export function base64url(buf: Buffer): string {
  return buf.toString("base64url");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function createToken(user: SessionUser, sessionVersion = 0, now = Date.now()): string {
  const header = base64url(Buffer.from(JSON.stringify({ alg: ALGORITHM, typ: "JWT" })));
  const payload = base64url(
    Buffer.from(
      JSON.stringify({
        ...user,
        v: sessionVersion,
        iat: Math.floor(now / 1000),
        exp: Math.floor(now / 1000) + TOKEN_TTL_SECONDS,
        iss: ISSUER,
        aud: AUDIENCE,
      })
    )
  );
  const signature = crypto.createHmac("sha256", authSecret).update(header + "." + payload).digest();
  return header + "." + payload + "." + base64url(signature);
}

export function verifyToken(token: string, now = Date.now()): VerifiedSession | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, payload, signature] = parts;

    const headerData = JSON.parse(Buffer.from(header, "base64url").toString());
    if (!isRecord(headerData) || headerData.alg !== ALGORITHM) return null;

    const expected = crypto.createHmac("sha256", authSecret).update(header + "." + payload).digest();
    const signatureBytes = Buffer.from(signature, "base64url");
    if (signatureBytes.length !== expected.length || !crypto.timingSafeEqual(signatureBytes, expected)) return null;

    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!isRecord(data)) return null;
    if (typeof data.id !== "string" || !data.id) return null;
    if (typeof data.name !== "string" || !data.name) return null;
    if (typeof data.email !== "string" || !data.email) return null;
    if (typeof data.v !== "number" || !Number.isFinite(data.v)) return null;
    if (typeof data.exp !== "number" || data.exp <= Math.floor(now / 1000)) return null;

    // Tokens issued before issuer/audience were added remain valid.
    if (data.iss !== undefined && data.iss !== ISSUER) return null;
    if (data.aud !== undefined && data.aud !== AUDIENCE) return null;

    return { id: data.id, name: data.name, email: data.email, sessionVersion: data.v };
  } catch {
    return null;
  }
}
