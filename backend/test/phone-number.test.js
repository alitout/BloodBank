import assert from "node:assert/strict";
import test from "node:test";
import Hospital from "../models/Hospital.js";
import { isHospitalPhoneConflict, normalizePhoneNumber } from "../utils/phoneNumber.js";

test("Lebanese local, international and legacy digit formats share a canonical value", () => {
  for (const input of ["06 123 456", "+961 (0)6 123-456", "00961 6 123456", "9616123456", "٠٦١٢٣٤٥٦"]) {
    assert.equal(normalizePhoneNumber(input), "+9616123456");
  }
  assert.equal(normalizePhoneNumber("03 123 456"), "+9613123456");
  assert.equal(normalizePhoneNumber("70 123 456"), "+96170123456");
  assert.equal(normalizePhoneNumber("+33 1 23 45 67 89"), "+33123456789");
  assert.throws(() => normalizePhoneNumber("06 123456 ext 2"), /valid phone number/);
  assert.throws(() => normalizePhoneNumber("0612345"), /valid phone number/);
});

test("hospital models canonicalize phone numbers and declare a unique index", () => {
  assert.equal(new Hospital({ phoneNumber: "06 123 456" }).phoneNumber, "+9616123456");
  assert.ok(Hospital.schema.indexes().some(([key, options]) => key.phoneNumber === 1 && options.unique));
  assert.equal(isHospitalPhoneConflict({ code: 11000, keyPattern: { phoneNumber: 1 } }), true);
  assert.equal(isHospitalPhoneConflict({ code: 11000, keyPattern: { id: 1 } }), false);
});
