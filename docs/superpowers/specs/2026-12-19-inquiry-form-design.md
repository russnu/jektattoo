# Inquiry form: design

Status: design approved in conversation 2026-12-19. Replaces the Tally embed planned in the PRD.

Items marked **(call)** were settled while writing this document and were not discussed. Correct any that are wrong.

## Why

Prospective clients, mostly on phones and arriving from Instagram, need one place to send a complete tattoo request. The artist wants requests in their email inbox, in a consistent shape, with a simple list to track them. It must cost as little as possible to run.

## Goals

- A visitor can send a complete inquiry, with photos, without leaving the site or signing in to anything.
- The artist gets one email per inquiry, with photos attached, and Reply writes to the client.
- Every inquiry is also a row in a Google Sheet the artist can track by status.
- No monthly cost and no domain required.

## Non-goals for this version

- Automatic receipts to clients, unanswered-inquiry reminders, calendar events, payment links.
- Sending or receiving Instagram messages through code.
- A database, accounts, or an admin screen.
- Saving photos to Google Drive or anywhere else outside the email (owner's decision, 2026-12-19).

## What would make it a failure

- Telling a client "sent" when the inquiry was not saved.
- Suggesting that an inquiry is a booking.
- Making client details or photos publicly reachable.

## Approaches considered

| Approach | Trade-off | Outcome |
|---|---|---|
| Tally embed | Least to build and keeps every submission, but the free plan shows its badge, limits styling, sends photos as links and cannot set the reply address | Rejected |
| Custom form + email service (Resend) | The usual choice, with good delivery logs, but needs an owned domain for proper use and the Sheet is separate work | Possible later replacement |
| Custom form + Gmail API or app password | Free, but fragile sign-in or a mailbox-wide password, and the Sheet is separate work | Rejected |
| **Custom form + Google Apps Script** | Free, needs no domain, and covers email and Sheet together. Some code runs outside Vercel and regular Gmail is capped at 100 recipients a day | **Chosen by the owner** |

## What the client sees

The form replaces the placeholder panel on `/inquire`. The "Before you start" and "What happens next" columns stay.

| Field | Required | Notes |
|---|---|---|
| Name | Yes | |
| Email | Yes | The artist's reply goes here |
| Phone | No | |
| Instagram | No | The client's handle |
| Describe your idea | Yes | Long text. Also takes preferences, things to avoid and questions, so there is no separate message field |
| Placement | Yes | Free text **(call)** |
| Approximate size | Yes | Free text, such as "about 10 cm" **(call)** |
| Style | No | Styles already in Sanity, plus "Not sure yet" **(call)** |
| Budget | No | Free text **(call)** |
| Preferred dates | No | Free text, more than one allowed **(call)** |
| Photos | No | Up to 4 images: references or the placement |
| I'm 18 or older | Yes | Checkbox |
| I agree to my details being used for this inquiry | Yes | Checkbox |

The separate alternative-date and additional-notes fields in the old PRD are dropped: preferred dates and the idea field cover them.

**Superseded 2026-12-19:** Instagram is now the preferred route, in its own section above the form, so the link below the button is gone. See `docs/PRD` §3.4. The original decision was:

Below the button: "Just have a quick question? Message me on Instagram". The link uses the Instagram entry in Sanity's social links and stays hidden until one exists **(call)**.

**States**

- **Sending:** the button is disabled and says so, which prevents double taps.
- **Sent:** the form is replaced by "Inquiry sent. This is not a booking yet. The artist will reply by email."
- **Invalid:** a plain message beside each field; nothing typed is lost.
- **Failed:** answers and photos stay in place, with a retry and the artist's email address and Instagram link. The email address opens the client's own email app. Inquiries sent that way do not reach the Sheet.

Use the site's existing visual language from `apps/web/DESIGN.md`. Labels are always visible, errors are announced to screen readers, and everything works by keyboard.

## What the artist gets

**Email**, sent by the artist's Google account to itself:

```
From:      Ana Cruz via Kuro Tattoo
Reply-To:  ana@email.com
Subject:   New inquiry: Ana Cruz, inner forearm
```

The body lists the answers; unanswered optional fields say "Not given". Photos are attached.

**Sheet row:** received date, reference, status, name, email, phone, Instagram, idea, placement, size, style, budget, preferred dates, photo count, alert, notes.

- **Status** is a dropdown: New, Replied, Deposit sent, Confirmed, Declined. It starts as New and only the artist changes it.
- **Alert** is "Sent" or "Email failed" **(call: its own column, so it never overwrites the status)**.
- **Notes** is for the artist.

**Photos** are only in the email. The Sheet shows how many were sent **(call)**, so the artist knows to look for them. If the email fails, the photos are lost, and the artist asks the client for them using the address in the row.

## How it works

```
Browser form -> Next.js server -> Apps Script web app -> Sheet row
                                                      -> Gmail alert with photos
```

**Browser**

- Shrinks photos and converts them to JPEG before sending. Photos total at most 3 MB **(call)**, because Vercel rejects requests above about 4.5 MB. Converting also drops embedded location data.
- If a photo cannot be read, it says which one and lets the client remove it.
- Creates one submission ID per inquiry and reuses it on retry. Changing an answer or photo creates a new ID, so edits are never mistaken for a repeat.

**Next.js server**

- Validates everything again, including file type, count and total size. Browser checks are a convenience only.
- Silently ignores submissions that fill the hidden trap field.
- Forwards the inquiry with a shared secret. The secret and script address live in server-only environment variables: `INQUIRY_SCRIPT_SECRET` and `INQUIRY_SCRIPT_URL`.
- Reports success only when the script's response body explicitly confirms the row was saved. The HTTP status alone is not enough, since Apps Script can return 200 for an error.

**Apps Script**, in this order:

1. Check the secret, which is kept in Script Properties and sent in the request body because Apps Script cannot read request headers.
2. If the submission ID already has a row, do not add another. If its alert was never sent, try the email again with the photos from this attempt. Then return success.
3. Apply the rate limit: a few inquiries per visitor per hour, plus a daily total below Gmail's cap **(call)**. The server sends a hashed visitor address for this. The script does the counting because separate Vercel server instances do not share memory. Repeats are checked first so that a retry is never refused.
4. Add the row, under a lock so simultaneous inquiries cannot collide.
5. Send the email with the photos attached and record the result in Alert.

Once the row is saved, an email problem still returns success, and the row shows "Email failed".

Text from clients is stored as plain text so that an answer beginning with `=` cannot run as a spreadsheet formula. It is also escaped in the email.

The script source and setup steps live in `apps/inquiry-script/` **(call)**. The deployed copy is pasted in by hand, so the repo copy must be updated with it.

## Privacy

- The Sheet is never shared publicly.
- Inquiry contents and photos are not written to server logs.
- The artist deletes old rows and emails by hand. How long to keep them is an open question.

## Setup needed from the owner

- The artist's Instagram address, added in Sanity.
- Confirmation of the Google account that owns the Sheet and sends the alerts. Assumed: the address already shown on the site.
- Someone signed in to that account to create the Sheet, paste in the script, approve its access and deploy it.

## Checks before launch

- Full inquiry with and without photos reaches the Sheet and inbox, with photos in the email only; Reply addresses the client.
- Script unreachable, wrong secret, email failure, retry after a timeout and oversized photos each behave as described.
- Photo upload from Instagram's built-in browser on a real Android phone and a real iPhone.
- An alert the account sends to itself produces a phone notification. If not, send alerts to a second address the artist uses.

## Left to the builder

Component structure, validation approach, test tooling (the repo has none yet), exact rate-limit numbers, image compression settings and final microcopy.
