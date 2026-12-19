import assert from "node:assert/strict";
import { beforeEach, mock, test } from "node:test";
import { MAX_PHOTO_BYTES, TRAP_FIELD } from "./fields.ts";
import { handleInquiry } from "./server.ts";

const complete = {
  name: "Ana Cruz",
  email: "ana@email.com",
  idea: "Fine-line moon",
  placement: "Inner forearm",
  size: "About 10 cm",
  adult: "on",
  consent: "on",
  submissionId: "3f0c8a52-6f0e-4a55-9d0c-2b1f3e7a9c10",
};

// What the website sent to the script, and what the script answers.
let sent: string[];
let answer: () => Response;
const errorLog = mock.method(console, "error", () => {});

beforeEach(() => {
  sent = [];
  answer = () => Response.json({ ok: true, saved: true });
  errorLog.mock.resetCalls();
});

function jpeg(size = 3) {
  const bytes = new Uint8Array(size);
  bytes.set([0xff, 0xd8, 0xff]);
  return new File([bytes], "my photo.jpg", { type: "image/jpeg" });
}

async function submit({
  changes = {},
  photos = [],
  address = "203.0.113.7",
  config = {},
}: {
  changes?: Record<string, string>;
  photos?: File[];
  address?: string;
  config?: { url?: string; secret?: string };
} = {}) {
  const form = new FormData();
  for (const [name, value] of Object.entries({ ...complete, ...changes })) {
    form.set(name, value);
  }
  for (const photo of photos) form.append("photos", photo);

  const request = new Request("https://kuro.example/api/inquiry", {
    method: "POST",
    headers: { "x-forwarded-for": address },
    body: form,
  });
  const response = await handleInquiry(request, {
    url: "https://script.example/exec",
    secret: "test-secret",
    fetch: async (_url, options) => {
      sent.push(String(options?.body));
      return answer();
    },
    ...config,
  });
  return { status: response.status, body: await response.json() };
}

test("passes a valid inquiry to the script", async () => {
  const result = await submit({ photos: [jpeg(), jpeg()] });
  assert.deepEqual(result, { status: 200, body: { ok: true } });

  const { visitor, ...message } = JSON.parse(sent[0]);
  assert.match(visitor, /^[0-9a-f]{64}$/);
  assert.deepEqual(message, {
    secret: "test-secret",
    submissionId: complete.submissionId,
    inquiry: {
      name: "Ana Cruz",
      email: "ana@email.com",
      phone: "",
      instagram: "",
      idea: "Fine-line moon",
      placement: "Inner forearm",
      size: "About 10 cm",
      style: "",
      budget: "",
      dates: "",
      message: "",
    },
    photos: [
      { name: "photo-1.jpg", data: "/9j/" },
      { name: "photo-2.jpg", data: "/9j/" },
    ],
  });
});

test("says it was sent only when the script confirms it was saved", async () => {
  const answers: (() => Response)[] = [
    () => Response.json({ ok: true }),
    () => Response.json({ ok: false, error: "unauthorized" }),
    () => new Response("<html>Sign in</html>"),
    () => {
      throw new TypeError("fetch failed");
    },
  ];
  for (answer of answers) {
    const result = await submit();
    assert.deepEqual(result, {
      status: 502,
      body: { ok: false, error: "failed" },
    });
  }
});

test("passes on the spam limit", async () => {
  answer = () => Response.json({ ok: false, error: "limited" });
  assert.equal((await submit()).status, 429);
});

test("reports invalid fields without calling the script", async () => {
  const { status, body } = await submit({ changes: { email: "nope" } });
  assert.equal(status, 422);
  assert.deepEqual(Object.keys(body.errors), ["email"]);
  assert.equal(sent.length, 0);
});

test("refuses photos that break the rules", async () => {
  const fake = new File(["<script>"], "fake.jpg", { type: "image/jpeg" });
  const bad = [
    [jpeg(), jpeg(), jpeg(), jpeg(), jpeg()],
    [jpeg(MAX_PHOTO_BYTES + 1)],
    [fake],
  ];
  for (const photos of bad) {
    const { status, body } = await submit({ photos });
    assert.equal(status, 422);
    assert.deepEqual(Object.keys(body.errors), ["photos"]);
  }
  assert.equal((await submit({ photos: [jpeg(MAX_PHOTO_BYTES)] })).status, 200);
});

test("quietly drops spam that fills the hidden field", async () => {
  const result = await submit({ changes: { [TRAP_FIELD]: "buy now" } });
  assert.deepEqual(result, { status: 200, body: { ok: true } });
  assert.equal(sent.length, 0);
});

test("fails without calling the script when something is missing", async () => {
  assert.equal((await submit({ config: { url: undefined } })).status, 502);
  assert.equal((await submit({ config: { secret: undefined } })).status, 502);
  assert.equal((await submit({ changes: { submissionId: "1" } })).status, 502);
  assert.equal(sent.length, 0);
});

test("tells visitors apart without sending their address", async () => {
  await submit();
  await submit({ address: "203.0.113.8" });
  assert.notEqual(JSON.parse(sent[0]).visitor, JSON.parse(sent[1]).visitor);
  assert.ok(!sent[0].includes("203.0.113.7"));
});

test("never logs the inquiry or the secret", async () => {
  answer = () => new Response("Ana Cruz test-secret");
  await submit();

  const logged = JSON.stringify(errorLog.mock.calls.map((c) => c.arguments));
  assert.match(logged, /SyntaxError/);
  assert.doesNotMatch(logged, /Ana|email\.com|moon|test-secret/);
});
