import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import vm from "node:vm";

const code = readFileSync(new URL("./Code.js", import.meta.url), "utf8");

// Positions in a saved row. These start at 0, unlike Sheets columns.
const STATUS = 2;
const PHONE = 5;
const INSTAGRAM = 6;
const IDEA = 7;
const SIZE = 9;
const MESSAGE = 13;
const PHOTOS = 14;
const ALERT = 15;

let rows, emails, properties, cache, emailWorks, lockIsFree, doPost;

/** Stand-ins for the Google services that Code.js uses. */
function fakeGoogle() {
  const sheet = {
    appendRow: (row) => rows.push([...row]),
    getLastRow: () => rows.length,
    getRange: (row, column) => ({
      getValue: () => rows[row - 1][column - 1],
      setValue: (value) => (rows[row - 1][column - 1] = value),
      createTextFinder: (text) => ({
        matchEntireCell: () => ({
          findNext: () => {
            // Sheets hides the leading ', so the search ignores it too.
            const index = rows.findIndex(
              (cells) => String(cells[column - 1]).replace(/^'/, "") === text,
            );
            return index < 0 ? null : { getRow: () => index + 1 };
          },
        }),
      }),
    }),
  };

  return {
    console: { log() {}, error() {} },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({ getSheetByName: () => sheet }),
      flush() {},
    },
    MailApp: {
      sendEmail(message) {
        if (!emailWorks) throw new Error("Email is down");
        emails.push(message);
      },
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key) => properties.get(key) ?? null,
        setProperty: (key, value) => properties.set(key, value),
      }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (key) => cache.get(key) ?? null,
        put: (key, value) => cache.set(key, value),
      }),
    },
    LockService: {
      getScriptLock: () => ({ tryLock: () => lockIsFree, releaseLock() {} }),
    },
    Utilities: {
      base64Decode: (data) => Buffer.from(data, "base64"),
      newBlob: (bytes, type, name) => ({ bytes, type, name }),
      formatDate: (date) => date.toISOString().slice(0, 10),
    },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput: (text) => ({ setMimeType: () => text }),
    },
  };
}

beforeEach(() => {
  rows = [["(headers)"]];
  emails = [];
  properties = new Map([
    ["SECRET", "test-secret"],
    ["ALERT_EMAIL", "artist@example.com"],
  ]);
  cache = new Map();
  emailWorks = true;
  lockIsFree = true;

  const context = vm.createContext(fakeGoogle());
  vm.runInContext(code, context);
  doPost = context.doPost;
});

const ana = {
  name: "Ana Cruz",
  email: "ana@email.com",
  phone: "",
  idea: "Fine-line moon",
  placement: "inner forearm",
  size: "About 10 cm",
  style: "",
  budget: "",
  dates: "",
  instagram: "",
  message: "",
};
const photo = (name) => ({ name, data: "/9j/" });

const postText = (contents) => JSON.parse(doPost({ postData: { contents } }));

function post(changes = {}) {
  return postText(
    JSON.stringify({
      secret: "test-secret",
      submissionId: "id-1",
      visitor: "visitor-1",
      inquiry: ana,
      photos: [],
      ...changes,
    }),
  );
}

const saved = { ok: true, saved: true };
const refused = (error) => ({ ok: false, error });
const inquiries = () => rows.slice(1);

test("saves a row and emails the artist", () => {
  const photos = [photo("one.jpg"), photo("two.jpg")];
  assert.deepEqual(post({ photos }), saved);

  const [row] = inquiries();
  assert.equal(inquiries().length, 1);
  assert.equal(row[STATUS], "New");
  assert.equal(row[PHOTOS], 2);
  assert.equal(row[ALERT], "Sent");

  const [email] = emails;
  assert.equal(emails.length, 1);
  assert.equal(email.to, "artist@example.com");
  assert.equal(email.replyTo, "ana@email.com");
  assert.equal(email.name, "Ana Cruz via Kuro Tattoo");
  assert.equal(email.subject, "New inquiry: Ana Cruz, inner forearm");
  assert.equal(email.attachments.length, 2);
  assert.match(email.body, /Budget: Not given/);
});

test("refuses a wrong or missing secret", () => {
  assert.deepEqual(post({ secret: "wrong" }), refused("unauthorized"));
  assert.deepEqual(post({ secret: undefined }), refused("unauthorized"));

  properties.delete("SECRET");
  assert.deepEqual(post({ secret: undefined }), refused("unauthorized"));
  assert.equal(inquiries().length, 0);
  assert.equal(emails.length, 0);
});

test("refuses an incomplete request", () => {
  assert.deepEqual(postText("not json"), refused("invalid"));
  assert.deepEqual(post({ submissionId: undefined }), refused("invalid"));
  assert.deepEqual(post({ visitor: undefined }), refused("invalid"));
  assert.equal(inquiries().length, 0);
});

test("keeps the inquiry when the email fails", () => {
  emailWorks = false;
  assert.deepEqual(post(), saved);
  assert.equal(inquiries()[0][ALERT], "Email failed");
});

test("does not save or email a repeat twice", () => {
  post();
  assert.deepEqual(post(), saved);
  assert.equal(inquiries().length, 1);
  assert.equal(emails.length, 1);
});

test("a repeat sends the email that failed, with its photos", () => {
  emailWorks = false;
  post();
  emailWorks = true;
  assert.deepEqual(post({ photos: [photo("one.jpg")] }), saved);

  assert.equal(inquiries().length, 1);
  assert.equal(inquiries()[0][ALERT], "Sent");
  assert.equal(emails[0].attachments.length, 1);
});

test("limits each visitor to 5 an hour, but never a repeat", () => {
  for (let i = 1; i <= 5; i++) post({ submissionId: `id-${i}` });

  assert.deepEqual(post({ submissionId: "id-6" }), refused("limited"));
  assert.deepEqual(post({ submissionId: "id-1" }), saved);
  assert.equal(inquiries().length, 5);
});

test("limits everyone together to 50 a day", () => {
  const send = (i) =>
    post({ submissionId: `id-${i}`, visitor: `visitor-${i}` });
  for (let i = 1; i <= 50; i++) assert.deepEqual(send(i), saved);
  assert.deepEqual(send(51), refused("limited"));
});

test("stores what clients type as plain text", () => {
  post({
    inquiry: { ...ana, phone: "+63 917 000 0000", idea: "=1+1", size: "3/4" },
  });
  const [row] = inquiries();
  assert.equal(row[PHONE], "'+63 917 000 0000");
  assert.equal(row[IDEA], "'=1+1");
  assert.equal(row[SIZE], "'3/4");
});

test("saves nothing when another inquiry holds the lock", () => {
  lockIsFree = false;
  assert.deepEqual(post(), refused("busy"));
  assert.equal(inquiries().length, 0);
});

test("saves and emails the Instagram handle and message", () => {
  post({
    inquiry: { ...ana, instagram: "@ana.cruz", message: "Is parking nearby?" },
  });
  const [row] = inquiries();
  assert.equal(row[INSTAGRAM], "'@ana.cruz");
  assert.equal(row[MESSAGE], "'Is parking nearby?");
  assert.match(emails[0].body, /Instagram: @ana\.cruz/);
  assert.match(emails[0].body, /Message: Is parking nearby\?/);
});

test("formats the email without letting client text act as HTML", () => {
  post({
    inquiry: {
      ...ana,
      idea: 'A moon\n<a href="https://bad.example">& stars</a>',
    },
  });
  const { htmlBody } = emails[0];
  assert.ok(htmlBody.includes("<p><b>Placement</b><br>inner forearm</p>"));
  assert.ok(
    htmlBody.includes(
      'A moon<br>&lt;a href="https://bad.example"&gt;&amp; stars&lt;/a&gt;',
    ),
  );
});
