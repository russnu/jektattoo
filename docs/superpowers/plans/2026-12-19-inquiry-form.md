# Inquiry Form Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A custom inquiry form on `/inquire` that saves each inquiry to the artist's Google Sheet and emails it to them with photos attached, at no monthly cost.

**Architecture:** The browser shrinks photos and posts the form to a Next.js route handler. The server validates it and forwards JSON with a shared secret to a Google Apps Script web app, which writes the Sheet row and sends the Gmail alert. A route handler is used rather than a Server Action because Server Actions default to a 1 MB body limit.

**Tech Stack:** Next.js 16.3.5, React 19, TypeScript, Tailwind 4, Sanity, Google Apps Script (V8), Node 24's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-19-inquiry-form-design.md`

## Global Constraints

- No new packages. Tests use `node:test`, which runs TypeScript directly on the installed Node 24.
- Files loaded by tests use relative imports ending in `.ts`, not `@/`, because Node does not resolve the alias.
- Required: name, email, idea, placement, size, 18+ confirmation, consent. Optional: phone, style, budget, preferred dates, photos. Never ask for an Instagram handle.
- At most 4 photos, 768 KB each after shrinking (3 MB total), JPEG only once they leave the browser.
- Calls to action never say "Book now". Nothing implies that an inquiry is a booking.
- "Inquiry sent" appears only after the script's response body contains `saved: true`.
- `INQUIRY_SCRIPT_URL` and `INQUIRY_SCRIPT_SECRET` are server-only: never `NEXT_PUBLIC_`, never committed.
- Never log field values, photos, visitor addresses or the secret.
- Follow `apps/web/DESIGN.md`. Touch targets are at least 44px and respect reduced motion.
- Work on branch `feat/inquiry-form`. `docs/AGENTS.md` forbids commits unless requested, so the commit steps apply only if the owner approves them when choosing how to run this plan. Never push or deploy without being asked.

## Review Focus

1. **A retry after a timeout, where the first attempt was saved:** one row and one email, and the client sees success. Tasks 1 and 4.
2. **The client edits their answers after a failed attempt:** the new answers are saved, not silently treated as a repeat. Task 4.
3. **A phone number like `+63 917…`, or text starting with `=`:** appears in the Sheet exactly as typed. Task 1.
4. **Browser autofill filling the hidden trap field:** a real inquiry must not vanish, so the field has a neutral name and autofill is off. Tasks 2 and 4.
5. **A photo the browser cannot decode (some HEIC files) or cannot shrink enough:** that photo is named and can be removed; the rest of the form is untouched. Tasks 3 and 4.

## File Structure

| File                                              | Responsibility                                                  |
| ------------------------------------------------- | --------------------------------------------------------------- |
| `apps/inquiry-script/Code.js`                     | Sheet row, duplicate check, rate limit, email                   |
| `apps/inquiry-script/appsscript.json`             | Script permissions and web app settings                         |
| `apps/inquiry-script/Code.test.mjs`               | Runs `Code.js` against fake Google services                     |
| `apps/inquiry-script/README.md`                   | Owner setup steps                                               |
| `apps/web/src/lib/inquiry/fields.ts`              | Field names, limits and validation shared by browser and server |
| `apps/web/src/lib/inquiry/server.ts`              | Request handling and delivery to the script                     |
| `apps/web/src/lib/inquiry/photos.ts`              | Photo shrinking in the browser                                  |
| `apps/web/src/lib/inquiry/submission.ts`          | Submission ID and sending from the browser                      |
| `apps/web/src/app/api/inquiry/route.ts`           | Thin route that calls `server.ts`                               |
| `apps/web/src/components/inquiry/InquiryForm.tsx` | Form and its states                                             |
| `apps/web/src/components/inquiry/PhotoPicker.tsx` | Choosing, previewing and removing photos                        |

`apps/inquiry-script` deliberately has no `package.json`, so the pnpm workspace and lockfile are unaffected.

---

### Task 1: Google Apps Script

**Files:**

- Create: `apps/inquiry-script/Code.js`, `appsscript.json`, `Code.test.mjs`, `README.md`
- Modify: root `package.json` (`test` script)

**Interfaces:**

- Consumes: a JSON POST body

```ts
{
  secret: string;
  submissionId: string;
  visitor: string;
  inquiry: {
    name;
    email;
    phone;
    idea;
    placement;
    size;
    style;
    budget;
    dates;
  } // all strings, "" when not given
  photos: {
    name: string;
    data: string;
  }
  [];
} // base64 JPEG
```

- Produces: `{ ok: true, saved: true }` or `{ ok: false, error: "unauthorized" | "invalid" | "limited" | "busy" | "failed" }`. Always HTTP 200, since Apps Script cannot set a status.
- Script Properties: `SECRET`, `ALERT_EMAIL`. Sheet tab: `Inquiries`.
- Columns A to O: Received, Reference, Status, Name, Email, Phone, Idea, Placement, Size, Style, Budget, Preferred dates, Photos, Alert, Notes.

- [ ] **Step 1: Set up the tests**

Set root `package.json` `test` to:

```json
"test": "node --test \"apps/inquiry-script/*.test.mjs\" \"apps/web/src/**/*.test.ts\""
```

In `Code.test.mjs`, load `Code.js` with `node:vm` and in-memory fakes for `SpreadsheetApp`, `MailApp`, `PropertiesService`, `CacheService`, `LockService`, `ContentService` and `Utilities`. The fake Sheet records written values and the fake MailApp records messages. `post(overrides)` calls `doPost({ postData: { contents } })` and returns the parsed response.

- [ ] **Step 2: Write the failing tests**

| Test                                           | Assertions                                                                                                                                                                                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| saves and emails                               | `{ok:true,saved:true}`; one row; Status `New`, Photos `2`, Alert `Sent`; one message with `replyTo: "ana@email.com"`, `name: "Ana Cruz via Kuro Tattoo"`, `subject: "New inquiry: Ana Cruz, inner forearm"`, 2 attachments |
| blank optional fields                          | message body contains `Budget: Not given`                                                                                                                                                                                  |
| wrong or missing secret                        | `unauthorized`; no row; no message                                                                                                                                                                                         |
| malformed JSON, or missing `submissionId`      | `invalid`; no row                                                                                                                                                                                                          |
| email throws                                   | `{ok:true,saved:true}`; Alert `Email failed`                                                                                                                                                                               |
| same ID after Alert `Sent`                     | success; still one row and one message                                                                                                                                                                                     |
| same ID after Alert `Email failed`             | success; one row; message sent with this attempt's photos; Alert becomes `Sent`                                                                                                                                            |
| sixth inquiry from one visitor within an hour  | `limited`; 5 rows                                                                                                                                                                                                          |
| repeat ID when the visitor is at the limit     | success, not `limited`                                                                                                                                                                                                     |
| 51st inquiry in a day, from different visitors | `limited`                                                                                                                                                                                                                  |
| `=1+1`, `+63 917 000 0000`, `3/4`              | each cell is written with a leading `'`                                                                                                                                                                                    |
| lock unavailable                               | `busy`; no row                                                                                                                                                                                                             |

- [ ] **Step 3: Run `pnpm test`.** Expected: FAIL, `Code.js` not found.

- [ ] **Step 4: Implement `doPost(e)` and `setup()` in `Code.js`**

The order in `doPost` is a decision, so keep it:

1. Parse, then check the secret.
2. `LockService.getScriptLock().tryLock(10000)`; hold it until the response is ready.
3. Look up `submissionId` in column B. If found, resend only when Alert is not `Sent`, then return success.
4. Check limits: 5 per visitor per hour (`CacheService`, key `visitor:<hash>`, 3600 seconds) and 50 per day (one Script Property holding `{date, count}`). Count only new inquiries.
5. Write the row with Alert already set to `Email failed`, then call `SpreadsheetApp.flush()`. If the script dies mid-email, the row is still truthful.
6. Send with `MailApp.sendEmail`, using a **plain-text body** so client text is never treated as HTML. On success set Alert to `Sent`.

Prefix every client-supplied cell with `'` so Sheets stores it as text. Wrap steps 3 to 5 so an unexpected error returns `failed`. Release the lock in `finally`.

`setup()` creates the `Inquiries` tab if missing, writes and freezes the header row, and adds the Status dropdown: New, Replied, Deposit sent, Confirmed, Declined. Running it twice must not change existing rows.

`appsscript.json`: `runtimeVersion: "V8"`, `timeZone: "Asia/Manila"`, `webapp: { executeAs: "USER_DEPLOYING", access: "ANYONE_ANONYMOUS" }`, and `oauthScopes` of only `spreadsheets.currentonly` and `script.send_mail` (full `https://www.googleapis.com/auth/` URLs).

- [ ] **Step 5: Run `pnpm test`.** Expected: PASS.

- [ ] **Step 6: Write `README.md`**

Numbered steps for someone who does not code: create a Sheet; open Extensions > Apps Script; paste both files (turn on "Show appsscript.json" in Project Settings); add the two Script Properties; run `setup` and approve access, including Google's unverified-app warning and why it appears; deploy as a web app; copy the `/exec` address. Also cover:

- Generate the secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- After changing the code, use Manage deployments > Edit > New version, which keeps the same address.
- Never share the Sheet publicly, and do not reorder columns A to O.

- [ ] **Step 7: Commit** `feat(inquiry): add Google Sheet and email script`

---

### Task 2: Validation and server route

**Files:**

- Create: `apps/web/src/lib/inquiry/fields.ts`, `server.ts`, `fields.test.ts`, `server.test.ts`; `apps/web/src/app/api/inquiry/route.ts`
- Modify: `apps/web/tsconfig.json` (add `"allowImportingTsExtensions": true`)

**Interfaces:**

- Consumes: Task 1's request and response.
- Produces, from `fields.ts`:

```ts
export type InquiryFields = Record<
  | "name"
  | "email"
  | "phone"
  | "idea"
  | "placement"
  | "size"
  | "style"
  | "budget"
  | "dates",
  string
>;
export type InquiryErrors = Partial<
  Record<keyof InquiryFields | "adult" | "consent" | "photos", string>
>;
export const MAX_PHOTOS = 4;
export const MAX_PHOTO_BYTES = 768 * 1024;
export const TRAP_FIELD = "kt_extra";
export const limits: Record<keyof InquiryFields, number>;
export function validateInquiry(form: FormData): {
  fields: InquiryFields;
  errors: InquiryErrors;
};
```

- Produces, from `server.ts`:

```ts
export type InquiryConfig = {
  url?: string;
  secret?: string;
  fetch?: typeof fetch;
};
export function handleInquiry(
  request: Request,
  config: InquiryConfig,
): Promise<Response>;
```

- `POST /api/inquiry` takes `FormData`: the nine fields, `adult`, `consent`, `submissionId`, `kt_extra`, and repeated `photos`.

| Result                | Status and body                            |
| --------------------- | ------------------------------------------ |
| Saved, or trap filled | 200 `{ ok: true }`                         |
| Invalid               | 422 `{ ok: false, errors: InquiryErrors }` |
| Rate limited          | 429 `{ ok: false, error: "limited" }`      |
| Anything else         | 502 `{ ok: false, error: "failed" }`       |

- [ ] **Step 1: Write the failing tests for `fields.ts`**

Limits: name 100, email 254, phone 40, idea 3000, placement 100, size 100, style 100, budget 100, dates 300.

- A complete form has no errors, and values are trimmed.
- Each missing required field gives exactly its own error. Whitespace only counts as missing.
- `ana@email` and `ana email.com` are rejected; `ana+tattoo@email.com.ph` is accepted.
- Line breaks in single-line fields become spaces (these reach email headers); line breaks in `idea` are kept.
- A value one character over its limit gives an error on that field.

Messages: "Enter your name.", "Enter an email address the artist can reply to.", "Describe your idea.", "Say where on your body it will go.", "Give a rough size.", "Confirm that you are 18 or older.", "Agree to this so the artist can use your details.", and "Shorten this to {limit} characters."

- [ ] **Step 2: Write the failing tests for `server.ts`**, passing a fake `fetch`

- A valid inquiry with 2 photos sends Task 1's exact body shape, base64 photos included, and returns 200.
- The script returning `saved: true` gives 200. `limited` gives 429. `unauthorized`, `busy`, `failed`, an HTML page with HTTP 200, a network error, or a timeout each give 502.
- A missing `url` or `secret` gives 502 without calling `fetch`.
- A filled trap field gives 200 without calling `fetch`.
- 422 for: 5 photos, a photo over 768 KB, a non-JPEG type, or a file labelled JPEG whose first bytes are not `FF D8 FF`.
- A `submissionId` that is not a UUID gives 502.
- `visitor` is a 64-character hex string that differs by address and never contains the address.
- Capture `console.error` on a failure: it contains the reason but not the name, email, idea or secret.

- [ ] **Step 3: Run `pnpm test`.** Expected: the new tests FAIL.

- [ ] **Step 4: Implement both files and the route**

- `visitor` is HMAC-SHA256, keyed with the secret, of the first `x-forwarded-for` address, or `"unknown"`.
- Time out the script call after 30 seconds with `AbortSignal.timeout`. The default redirect handling must stay on, because Apps Script answers through a redirect.
- `route.ts` exports `POST` and `maxDuration = 60`, and reads the two environment variables on each request.

- [ ] **Step 5: Run `pnpm test`, `pnpm lint` and `pnpm build:web`.** Expected: all pass, and `/api/inquiry` is listed as dynamic.

- [ ] **Step 6: Commit** `feat(web): add inquiry validation and API route`

---

### Task 3: Photo shrinking

**Files:**

- Create: `apps/web/src/lib/inquiry/photos.ts`, `photos.test.ts`

**Interfaces:**

- Consumes: `MAX_PHOTO_BYTES`.
- Produces:

```ts
export type Encode = (maxEdge: number, quality: number) => Promise<Blob>;
export function shrinkToFit(
  encode: Encode,
  maxBytes: number,
): Promise<Blob | null>;
/** Throws PhotoError when the file cannot be read or made small enough. */
export function preparePhoto(file: File): Promise<File>;
export class PhotoError extends Error {
  reason: "unreadable" | "too-large";
}
```

- [ ] **Step 1: Write the failing tests for `shrinkToFit`**

- It tries `[1600, 0.82]`, `[1600, 0.65]`, `[1280, 0.65]`, `[1024, 0.5]` in that order.
- It returns the first result at or under the limit and stops there.
- It returns `null` when all four are too large.

- [ ] **Step 2: Run `pnpm test`.** Expected: the new tests FAIL.

- [ ] **Step 3: Implement**

`preparePhoto` decodes through an `<img>` with an object URL, which keeps phone photos the right way up, and draws to a canvas over white so transparent images do not turn black. It never enlarges, exports `image/jpeg`, names the result `<original name>.jpg`, and always revokes the object URL. Redrawing also removes location data.

- [ ] **Step 4: Run `pnpm test`.** Expected: PASS. `preparePhoto` needs a real browser and is checked in Task 4.

- [ ] **Step 5: Commit** `feat(web): shrink inquiry photos in the browser`

---

### Task 4: Form on the Inquire page

**Files:**

- Create: `apps/web/src/lib/inquiry/submission.ts`, `submission.test.ts`; `apps/web/src/components/inquiry/InquiryForm.tsx`, `PhotoPicker.tsx`
- Modify: `apps/web/src/app/inquire/page.tsx`, `apps/web/src/components/ui/Button.tsx` (add `disabled?: boolean`), `apps/web/src/sanity/queries.ts`, `apps/web/src/sanity/content.ts`, `apps/web/src/sanity/types.ts` (generated), `apps/web/DESIGN.md`

**Interfaces:**

- Consumes: `validateInquiry`, `TRAP_FIELD`, `MAX_PHOTOS`, `preparePhoto`, `POST /api/inquiry`.
- Produces:

```ts
export type SendResult = { status: "sent" } | { status: "invalid"; errors: InquiryErrors } | { status: "limited" } | { status: "failed" };
export function sendInquiry(form: FormData, fetcher?: typeof fetch): Promise<SendResult>;
/** Same ID while the content is unchanged, a new one once it changes. */
export function createSubmissionIds(newId?: () => string): (form: FormData) => string;
export function getStyleNames(): Promise<string[]>; // content.ts
<InquiryForm styles={string[]} email={string} instagram={string | undefined} />
<PhotoPicker photos={File[]} onChange={(photos: File[]) => void} error={string | undefined} disabled={boolean} />
```

- [ ] **Step 1: Write the failing tests for `submission.ts`**

- 200 gives `sent`, 422 gives `invalid` with its errors, 429 gives `limited`. 502, a network error and a non-JSON reply (such as Vercel's 413 page) give `failed`.
- The ID stays the same for identical content; it changes when a field changes, and when a photo is added or removed (compare name, size and last-modified time).

- [ ] **Step 2: Run `pnpm test`** (expect FAIL), implement `submission.ts`, then run again (expect PASS).

- [ ] **Step 3: Load the styles**

Add `STYLE_NAMES_QUERY` (`tattooStyle` documents with a name, ordered by name, returning names), run `pnpm typegen`, and add `getStyleNames()`. `git diff` on `types.ts` should show only the new query.

- [ ] **Step 4: Build `PhotoPicker`**

A labelled `<input type="file" accept="image/*" multiple>` styled as the existing dashed drop area, with a thumbnail and a "Remove {file name}" button for each photo. Photos are prepared as they are chosen, and "Preparing photos…" is announced. Messages:

- "{file name} couldn't be read. Try a screenshot of it, or send it after the artist replies."
- "{file name} is too large. Try a smaller version."
- "You can add up to 4 photos." The first four are kept.

- [ ] **Step 5: Build `InquiryForm`**

Field order follows the spec's table. Labels stay visible, optional fields say "(optional)", and inputs use text of at least 16px so iPhones do not zoom. Set `autocomplete` on name, email and phone, and `inputMode` to match. Style is a select with "Not sure yet" as the empty choice.

The trap field is named `TRAP_FIELD`, moved off-screen rather than `display: none`, with `autocomplete="off"`, `tabIndex={-1}` and an `aria-hidden` wrapper.

| State   | Behavior                                                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Invalid | Message under each field, linked with `aria-describedby`; focus moves to the first error                                      |
| Sending | Button disabled and reads "Sending…"; also disabled while photos are being prepared                                           |
| Sent    | Form replaced by heading "Inquiry sent" and "This is not a booking yet. The artist will reply by email."; heading takes focus |
| Failed  | `role="alert"`: "Your inquiry wasn't sent. Your answers are still here, so you can try again." with email and Instagram links |
| Limited | `role="alert"`: "Too many inquiries were sent from your connection. Please try again in an hour." with the same links         |

Below the button, only when `instagram` is set: "Just have a quick question? Message me on Instagram".

- [ ] **Step 6: Put it on the page**

Replace the placeholder panel in `inquire/page.tsx`, keeping its arched frame and the "Form not loading?" line. Pass the social link labelled `Instagram`. Replace the "Inquiry form slot" entry in `DESIGN.md` with the form's fields and states.

- [ ] **Step 7: Run `pnpm test`, `pnpm lint` and `pnpm build:web`.** Expected: all pass.

- [ ] **Step 8: Check it in the browser**

Run a throwaway local server outside the repo that stands in for the script and can answer saved, limited, failed or slowly. Point `INQUIRY_SCRIPT_URL` at it in `.env.local`, then confirm:

- At 375px and desktop width: no sideways scrolling, and it matches the design.
- Empty submit shows every required message and focuses the first.
- Sent, failed and limited states; answers and photos survive a failure.
- Retry unchanged sends the same `submissionId`; editing a field first sends a new one.
- A 10 MB photo arrives as a JPEG of 768 KB or less, the right way up. A text file renamed `.jpg` shows the "couldn't be read" message.
- The whole form works by keyboard, with no console errors.

Remove the temporary `.env.local` values afterwards.

- [ ] **Step 9: Commit** `feat(web): add inquiry form to the Inquire page`

---

### Task 5: Connect and launch checks

Needs the owner: access to the Google account, and Vercel settings.

**Files:**

- Modify: `apps/web/README.md`

- [ ] **Step 1: Document the setup.** Add an "Inquiry form" section to `apps/web/README.md`: the two environment variables, the `apps/inquiry-script/README.md` link, and `pnpm test`.

- [ ] **Step 2: Owner follows `apps/inquiry-script/README.md`**, then enters the script address and secret in `.env.local` and Vercel themselves. They should not paste the secret into chat. If `spreadsheets.currentonly` turns out not to work in the deployed script, change that one scope to `spreadsheets` and note it in the README.

- [ ] **Step 3: Owner adds the Instagram address** to the artist's social links in Sanity.

- [ ] **Step 4: Send real test inquiries and confirm:**

- With and without photos: one row, one email, photos attached, and Reply addresses the client.
- `+63 917 000 0000` and `=1+1` appear in the Sheet exactly as typed.
- A wrong secret shows the failed state and adds no row.
- The artist's phone shows a notification. If not, set `ALERT_EMAIL` to a second address they use.

- [ ] **Step 5: On a Vercel preview, test inside Instagram's own browser** on a real Android phone and a real iPhone: open the link from a DM and from a profile, add photos, and send. If photos fail there, the form must still send without them; record the result and raise it with the owner before launch.

- [ ] **Step 6: Owner deletes the test rows and emails.**

- [ ] **Step 7: Commit** `docs(web): document inquiry form setup`
