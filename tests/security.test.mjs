import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

process.env.DB_PATH = ":memory:";

const { validatePassword } = await import("../src/lib/password.ts");
const { isShareExpired, resolveShareExpiry, SHARE_MAX_AGE_MS } = await import("../src/lib/share.ts");
const { base64url, createToken, verifyToken } = await import("../src/lib/session-token.ts");
const { checkRateLimit, clientIp } = await import("../src/lib/rate-limit.ts");
const { assertStorageProviderSupported } = await import("../src/lib/db/storage.ts");

test("security: password policy enforces length bounds", () => {
  assert.equal(validatePassword("short"), "Password must be at least 8 characters");
  assert.equal(validatePassword(""), "Password is required");
  assert.equal(validatePassword(123), "Password is required");
  assert.equal(validatePassword("a".repeat(129)), "Password is too long");
  assert.equal(validatePassword("password123"), null);
});

test("security: legacy share links get a default 90-day expiry", () => {
  const createdAt = "2026-08-07T00:00:00.000Z";
  const legacy = { createdAt, expiresAt: null };
  assert.equal(resolveShareExpiry(legacy), new Date(new Date(createdAt).getTime() + SHARE_MAX_AGE_MS).toISOString());
  assert.equal(isShareExpired(legacy, new Date("2026-08-07T12:00:00.000Z")), false);
  assert.equal(isShareExpired(legacy, new Date("2027-01-01T00:00:00.000Z")), true);
});

test("security: explicit share expiry wins over the default", () => {
  const share = { createdAt: "2026-08-07T00:00:00.000Z", expiresAt: "2026-08-08T00:00:00.000Z" };
  assert.equal(resolveShareExpiry(share), share.expiresAt);
  assert.equal(isShareExpired(share, new Date("2026-08-09T00:00:00.000Z")), true);
});

test("security: session token round trip keeps the session version", () => {
  const user = { id: "u1", name: "Test User", email: "test@example.com" };
  assert.deepEqual(verifyToken(createToken(user, 3)), { ...user, sessionVersion: 3 });
});

test("security: tampered session payload is rejected", () => {
  const user = { id: "u1", name: "Test User", email: "test@example.com" };
  const token = createToken(user, 0);
  const parts = token.split(".");
  const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString());
  payload.id = "attacker";
  const forged = `${parts[0]}.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.${parts[2]}`;
  assert.equal(verifyToken(forged), null);
});

test("security: expired session token is rejected", () => {
  const user = { id: "u1", name: "Test User", email: "test@example.com" };
  const now = Date.now();
  const token = createToken(user, 0, now - 8 * 24 * 60 * 60 * 1000);
  assert.equal(verifyToken(token, now), null);
});

test("security: token with a forged algorithm header is rejected", () => {
  const header = base64url(Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })));
  const payload = base64url(Buffer.from(JSON.stringify({ id: "u1", name: "Test", email: "t@example.com", v: 0, exp: 9999999999 })));
  const signature = base64url(Buffer.from("not-a-signature"));
  assert.equal(verifyToken(`${header}.${payload}.${signature}`), null);
});

test("security: database-backed rate limit blocks after the limit", () => {
  const key = "security-test:" + crypto.randomUUID();
  assert.equal(checkRateLimit(key, 2, 60 * 1000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 60 * 1000).allowed, true);
  const blocked = checkRateLimit(key, 2, 60 * 1000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfter > 0);
});

test("security: clientIp only trusts proxy headers when TRUST_PROXY is enabled", () => {
  const original = process.env.TRUST_PROXY;
  const forwarded = new Request("http://localhost/api/login", {
    headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1", "x-real-ip": "198.51.100.9" },
  });
  const realIpOnly = new Request("http://localhost/api/login", {
    headers: { "x-real-ip": "198.51.100.9" },
  });
  try {
    delete process.env.TRUST_PROXY;
    assert.equal(clientIp(forwarded), "local");
    process.env.TRUST_PROXY = "1";
    assert.equal(clientIp(forwarded), "203.0.113.7");
    assert.equal(clientIp(realIpOnly), "198.51.100.9");
  } finally {
    if (original === undefined) delete process.env.TRUST_PROXY;
    else process.env.TRUST_PROXY = original;
  }
});

test("security: PostgreSQL config fails loudly instead of silently using SQLite", () => {
  const original = process.env.DATABASE_URL;
  try {
    process.env.DATABASE_URL = "postgres://localhost/mindquest";
    assert.throws(() => assertStorageProviderSupported(), /PostgreSQL adapter is not implemented/);
    process.env.DATABASE_URL = "file:./dev.db";
    assert.doesNotThrow(() => assertStorageProviderSupported());
  } finally {
    if (original === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = original;
  }
});
