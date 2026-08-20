import test from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";

const { db } = await import("../src/lib/db.ts");

test("report unlock: grants one report and stays idempotent", () => {
  const user = db.users.create({
    name: "Report Buyer",
    email: "buyer@example.com",
    password: "password123",
  });

  assert.equal(db.reportUnlocks.find(user.id, "integrated"), null);
  const first = db.reportUnlocks.unlock(user.id, "integrated", "checkout");
  const second = db.reportUnlocks.unlock(user.id, "integrated", "checkout");
  assert.equal(first.reportKey, "integrated");
  assert.equal(first.source, "checkout");
  assert.equal(second.id, first.id);
  assert.equal(db.reportUnlocks.list(user.id).length, 1);
});
