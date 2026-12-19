const SHEET_NAME = "Inquiries";

const HEADERS = [
  "Received",
  "Reference",
  "Status",
  "Name",
  "Email",
  "Phone",
  "Instagram",
  "Idea",
  "Placement",
  "Size",
  "Style",
  "Budget",
  "Preferred dates",
  "Message",
  "Photos",
  "Alert",
  "Notes",
];

// Column numbers start at 1 in Google Sheets, not 0.
const COLUMN = { reference: 2, status: 3, alert: 16 };

const STATUSES = ["New", "Replied", "Deposit sent", "Confirmed", "Declined"];
const MAX_PER_VISITOR_PER_HOUR = 5;
const MAX_PER_DAY = 50; // Regular Gmail allows 100 recipients a day.

/** Run once by hand. Safe to run again: it never touches inquiry rows. */
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);

  sheet
    .getRange(1, 1, 1, HEADERS.length)
    .setValues([HEADERS])
    .setFontWeight("bold");
  sheet.setFrozenRows(1);

  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUSES, true)
    .build();
  sheet
    .getRange(2, COLUMN.status, sheet.getMaxRows() - 1, 1)
    .setDataValidation(statusRule);
}

/** Google calls this whenever something POSTs to the script's address. */
function doPost(e) {
  let request;
  try {
    request = JSON.parse(e.postData.contents);
  } catch {
    return reply({ ok: false, error: "invalid" });
  }

  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || request?.secret !== secret) {
    return reply({ ok: false, error: "unauthorized" });
  }
  if (!request.submissionId || !request.visitor || !request.inquiry) {
    return reply({ ok: false, error: "invalid" });
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return reply({ ok: false, error: "busy" });

  try {
    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    let row = findRow(sheet, request.submissionId);
    if (!row) {
      if (isLimited(request.visitor)) {
        return reply({ ok: false, error: "limited" });
      }
      row = addRow(sheet, request);
      countInquiry(request.visitor);
    }

    if (sheet.getRange(row, COLUMN.alert).getValue() !== "Sent") {
      sendAlert(sheet, row, request);
    }
    return reply({ ok: true, saved: true });
  } catch (error) {
    console.error("Inquiry not saved:", error.message);
    return reply({ ok: false, error: "failed" });
  } finally {
    lock.releaseLock();
  }
}

/** Values must be in the same order as HEADERS. Returns the new row's number. */
function addRow(sheet, { submissionId, inquiry, photos = [] }) {
  sheet.appendRow([
    new Date(),
    asText(submissionId),
    "New",
    asText(inquiry.name),
    asText(inquiry.email),
    asText(inquiry.phone),
    asText(inquiry.instagram),
    asText(inquiry.idea),
    asText(inquiry.placement),
    asText(inquiry.size),
    asText(inquiry.style),
    asText(inquiry.budget),
    asText(inquiry.dates),
    asText(inquiry.message),
    photos.length,
    "Email failed", // Becomes "Sent" once the email goes out.
    "",
  ]);
  SpreadsheetApp.flush();
  return sheet.getLastRow();
}

/** The row already holding this submission, if there is one. */
function findRow(sheet, submissionId) {
  return sheet
    .getRange(1, COLUMN.reference, sheet.getLastRow(), 1)
    .createTextFinder(submissionId)
    .matchEntireCell(true)
    .findNext()
    ?.getRow();
}

function isLimited(visitor) {
  const visits = Number(
    CacheService.getScriptCache().get(`visitor:${visitor}`),
  );
  return visits >= MAX_PER_VISITOR_PER_HOUR || countToday() >= MAX_PER_DAY;
}

function countInquiry(visitor) {
  const cache = CacheService.getScriptCache();
  const key = `visitor:${visitor}`;
  cache.put(key, String(Number(cache.get(key)) + 1), 3600);

  PropertiesService.getScriptProperties().setProperty(
    "DAILY_COUNT",
    JSON.stringify({ date: today(), count: countToday() + 1 }),
  );
}

function countToday() {
  const saved =
    PropertiesService.getScriptProperties().getProperty("DAILY_COUNT");
  const { date, count } = JSON.parse(saved || "{}");
  return date === today() ? count : 0;
}

function today() {
  return Utilities.formatDate(new Date(), "Asia/Manila", "yyyy-MM-dd");
}

/** Never throws: the inquiry is already saved, so a failed email must not undo that. */
function sendAlert(sheet, row, { inquiry, photos = [] }) {
  try {
    MailApp.sendEmail({
      to: PropertiesService.getScriptProperties().getProperty("ALERT_EMAIL"),
      replyTo: inquiry.email,
      name: `${inquiry.name} via Kuro Tattoo`,
      subject: `New inquiry: ${inquiry.name}, ${inquiry.placement}`,
      body: alertText(inquiry),
      htmlBody: alertHtml(inquiry),
      attachments: photos.map(({ name, data }) =>
        Utilities.newBlob(Utilities.base64Decode(data), "image/jpeg", name),
      ),
    });
    sheet.getRange(row, COLUMN.alert).setValue("Sent");
    SpreadsheetApp.flush();
  } catch (error) {
    console.error("Alert not sent:", error.message);
  }
}

/** The client's answers with their labels, in the order the email shows them. */
function answers(inquiry) {
  return [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Instagram", inquiry.instagram],
    ["Idea", inquiry.idea],
    ["Placement", inquiry.placement],
    ["Size", inquiry.size],
    ["Style", inquiry.style],
    ["Budget", inquiry.budget],
    ["Preferred dates", inquiry.dates],
    ["Message", inquiry.message],
  ].map(([label, value]) => [label, value || "Not given"]);
}

function alertText(inquiry) {
  return answers(inquiry)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n\n");
}

function alertHtml(inquiry) {
  return answers(inquiry)
    .map(([label, value]) => `<p><b>${label}</b><br>${escapeHtml(value)}</p>`)
    .join("");
}

/** Shows what a client typed as text, so it can never act as HTML. */
function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
}

/** A leading ' makes Sheets keep the value exactly as typed. */
function asText(value) {
  return value ? `'${value}` : "";
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
