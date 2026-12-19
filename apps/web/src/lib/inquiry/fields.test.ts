import assert from "node:assert/strict";
import { test } from "node:test";
import { validateInquiry } from "./fields.ts";

const complete = {
  name: "Ana Cruz",
  email: "ana@email.com",
  idea: "Fine-line moon",
  placement: "Inner forearm",
  size: "About 10 cm",
  adult: "on",
  consent: "on",
};

function check(changes: Record<string, string> = {}) {
  const form = new FormData();
  for (const [name, value] of Object.entries({ ...complete, ...changes })) {
    form.set(name, value);
  }
  return validateInquiry(form);
}

test("accepts an inquiry with only the required fields", () => {
  const { fields, errors } = check({ name: "  Ana Cruz " });
  assert.deepEqual(errors, {});
  assert.equal(fields.name, "Ana Cruz");
  assert.equal(fields.instagram, "");
  assert.equal(fields.message, "");
});

test("reports each missing required field on its own", () => {
  for (const name of ["name", "email", "idea", "placement", "size"]) {
    assert.deepEqual(Object.keys(check({ [name]: "   " }).errors), [name]);
  }
  for (const name of ["adult", "consent"]) {
    assert.deepEqual(Object.keys(check({ [name]: "" }).errors), [name]);
  }
});

test("checks that the email can be replied to", () => {
  for (const email of ["ana@email", "ana email.com", "a@b.com,c@d.com"]) {
    assert.ok(check({ email }).errors.email, email);
  }
  assert.deepEqual(check({ email: "ana+tattoo@email.com.ph" }).errors, {});
});

test("keeps line breaks only in the long fields", () => {
  const { fields } = check({
    name: "Ana\r\nCruz",
    idea: "A moon\r\nwith peonies",
    message: "Hi\r\nthere",
  });
  assert.equal(fields.name, "Ana Cruz");
  assert.equal(fields.idea, "A moon\nwith peonies");
  assert.equal(fields.message, "Hi\nthere");
});

test("limits the length of each field", () => {
  assert.deepEqual(check({ idea: "a".repeat(3000) }).errors, {});
  assert.deepEqual(check({ idea: "a".repeat(3001) }).errors, {
    idea: "Shorten this to 3000 characters.",
  });
});
