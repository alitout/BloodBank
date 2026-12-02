import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import bcrypt from "bcrypt";

process.env.MONGODB_URI ||= "mongodb://127.0.0.1/blood-bank-test";
process.env.JWT_SECRET ||= "synthetic-test-secret";
process.env.JWT_REFRESH_SECRET ||= "synthetic-refresh-test-secret";
const { default: controller } = await import("../Controllers/User/userController.js");
const { default: User } = await import("../models/User.js");

const response = () => ({
  statusCode: 200,
  status(code) { this.statusCode = code; return this; },
  json(body) { this.body = body; return this; },
});

test("password reset stores a hash, consumes the token, and invalidates previous sessions", async (t) => {
  const token = "a".repeat(64);
  const password = "ExamplePassword42!";
  const digest = createHash("sha256").update(token).digest("hex");
  let used = false;
  t.mock.method(User, "exists", async (filter) => {
    assert.equal(filter.passwordResetHash, digest);
    assert.ok(filter.passwordResetExpiresAt.$gt instanceof Date);
    return !used;
  });
  const update = t.mock.method(User, "updateOne", async (filter, changes) => {
    assert.equal(filter.passwordResetHash, digest);
    assert.equal(await bcrypt.compare(password, changes.$set.password), true);
    assert.equal(changes.$set.refreshTokenHash, null);
    assert.equal(changes.$inc.passwordVersion, 1);
    assert.deepEqual(changes.$unset, { passwordResetHash: "", passwordResetExpiresAt: "" });
    used = true;
    return { modifiedCount: 1 };
  });
  const req = { body: { token, password } };
  const first = response();
  await controller.resetPassword(req, first);
  assert.equal(first.statusCode, 200);

  const second = response();
  await controller.resetPassword(req, second);
  assert.equal(second.statusCode, 400);
  assert.equal(update.mock.callCount(), 1);
});
