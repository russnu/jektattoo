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
  "Photos",
  "Alert",
  "Notes",
];

// Column numbers start at 1 in Google Sheets, not 0.
const COLUMN = { reference: 2, status: 3, alert: 15 };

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
      body: alertText(inquiry, photos.length),
      htmlBody: alertHtml(inquiry, photos.length),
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

/** The client's answers in titled groups, in the order the email shows them. */
function sections(inquiry) {
  return [
    {
      title: "Tattoo",
      rows: [
        ["Idea", inquiry.idea],
        ["Placement", inquiry.placement],
        ["Size", inquiry.size],
        ["Style", inquiry.style],
      ],
    },
    {
      title: "Booking",
      rows: [
        ["Budget", inquiry.budget],
        ["Preferred dates", inquiry.dates],
      ],
    },
    {
      title: "Contact",
      rows: [
        ["Name", inquiry.name],
        ["Email", inquiry.email],
        ["Phone", inquiry.phone],
        ["Instagram", inquiry.instagram],
      ],
    },
  ];
}

/** Photos are only in the email, so the artist needs to know to keep them. */
function photoNote(count) {
  if (!count) return "No photos were sent.";
  return `${count} ${count === 1 ? "photo" : "photos"} attached. Keep this email: photos are not saved in the Sheet.`;
}

function alertText(inquiry, photoCount) {
  const groups = sections(inquiry).map(({ title, rows }) => {
    const lines = rows.map(
      ([label, value]) => `${label}: ${value || "Not given"}`,
    );
    return [title.toUpperCase(), ...lines].join("\n");
  });

  return [
    `New inquiry from ${inquiry.name}`,
    ...groups,
    photoNote(photoCount),
    "Reply to this email to answer the client directly.",
  ].join("\n\n");
}

/** Styles are inline because many email apps ignore <style> tags. */
function alertHtml(inquiry, photoCount) {
  const groups = sections(inquiry)
    .map(
      ({ title, rows }) => `
        <h2 style="margin:28px 0 8px;padding-bottom:6px;border-bottom:1px solid #d9dce8;font-size:16px;color:#1d2a6e">${title}</h2>
        <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">
          ${rows.map(([label, value]) => rowHtml(label, value)).join("")}
        </table>`,
    )
    .join("");

  return `
    <div style="max-width:600px;margin:0 auto;padding:24px;background:#ffffff;color:#222222;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
      <h1 style="margin:0 0 4px;font-size:22px;line-height:1.3;color:#0a1030">New inquiry from ${escapeHtml(inquiry.name)}</h1>
      <p style="margin:0;color:#5b6275">Reply to this email to answer the client directly.</p>
      ${groups}
      <p style="margin:28px 0 0;padding:12px 16px;background:#f3f4fa;border-left:3px solid #3552b0">${photoNote(photoCount)}</p>
    </div>`;
}

function rowHtml(label, value) {
  const answer = value
    ? escapeHtml(value)
    : '<span style="color:#6b7280">Not given</span>';

  return `<tr>
    <td style="width:130px;padding:6px 12px 6px 0;vertical-align:top;color:#5b6275">${label}</td>
    <td style="padding:6px 0;vertical-align:top">${answer}</td>
  </tr>`;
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
