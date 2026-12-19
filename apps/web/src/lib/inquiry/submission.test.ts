import assert from "node:assert/strict";
import { test } from "node:test";
import { createSubmissionIds, sendInquiry } from "./submission.ts";

const reply = (status: number, body: object) =>
  sendInquiry(new FormData(), async () => Response.json(body, { status }));

test("turns the server's reply into what the form should show", async () => {
  const errors = { name: "Enter your name." };

  assert.deepEqual(await reply(200, { ok: true }), { status: "sent" });
  assert.deepEqual(await reply(422, { ok: false, errors }), {
    status: "invalid",
    errors,
  });
  assert.deepEqual(await reply(429, { ok: false }), { status: "limited" });
  assert.deepEqual(await reply(502, { ok: false }), { status: "failed" });
});

test("treats a lost connection or an error page as failed", async () => {
  const offline = async () => {
    throw new TypeError("Failed to fetch");
  };
  const errorPage = async () => new Response("<html>Too large</html>");

  for (const send of [offline, errorPage]) {
    assert.deepEqual(await sendInquiry(new FormData(), send), {
      status: "failed",
    });
  }
});

test("keeps the ID for a retry and changes it after an edit", () => {
  let count = 0;
  const idFor = createSubmissionIds(() => `id-${++count}`);

  function form(idea: string, photos: string[] = []) {
    const data = new FormData();
    data.set("idea", idea);
    for (const name of photos) {
      data.append("photos", new File(["x"], name, { lastModified: 1 }));
    }
    return data;
  }

  assert.equal(idFor(form("A moon")), "id-1");
  assert.equal(idFor(form("A moon")), "id-1");
  assert.equal(idFor(form("A moon and stars")), "id-2");
  assert.equal(idFor(form("A moon and stars", ["one.jpg"])), "id-3");
  assert.equal(idFor(form("A moon and stars", ["one.jpg"])), "id-3");
  assert.equal(idFor(form("A moon and stars")), "id-4");
});
