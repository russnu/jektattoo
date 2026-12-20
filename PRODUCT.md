# Product

<!-- impeccable:product-schema 1 -->

Shared context for the whole repo: `apps/web` (public Next.js site) and `apps/studio` (Sanity Studio used by the artist). The requirements authority is `docs/PRD`; this file captures the durable product truth future design work must respect.

## Platform

web

## Users

- **Prospective clients (primary):** people in and around Metro Manila considering a custom tattoo, mostly arriving on a phone from social media. They browse the artist's work, check styles, starting prices and policies, then message the artist on Instagram, or send the inquiry form, with their idea, placement, size, dates and reference images.
- **The artist (secondary, administrator):** a single independent tattoo artist who updates site content in Sanity Studio without touching code, and runs inquiries, scheduling, deposits and correspondence in familiar third-party tools.

## Product Purpose

The official online presence, portfolio and inquiry entry point for Kuro Tattoo. It gives visitors one professional place to see the work and start a request, by Instagram message first or through the inquiry form. Success means a visitor can judge the artist's work and start a well-prepared inquiry from a phone, and the artist can keep content current alone.

## Positioning

Undecided. The artist's identity, signature styles and approach have not been confirmed; do not invent specialties, credentials, years of experience or claims about the artist.

## Operating Context

- Inquiry, preferred → an Instagram message to the artist, opened from `/inquire`. These stay in Instagram: they do not reach the Google Sheet, and the site does not ask for age or consent first.
- Inquiry, alternative → the site's own form, sent through a Google Apps Script to the artist's Google Sheet (inquiry details) and inbox (email alert with photos attached). Design: `docs/superpowers/specs/2026-12-19-inquiry-form-design.md`.
- Review and conversation → Gmail, Instagram, WhatsApp or Messenger.
- Appointments → Google Calendar, created manually by the artist after agreeing on a date.
- Deposits → the artist's own bank or e-wallet, by QR code or transfer. He sends the details personally by email or Instagram after agreement; they never appear on the site or in Sanity.
- Confirmation → sent manually by the artist via Gmail after verifying the deposit.
- Content → Sanity (Artist, Portfolio Item, Tattoo Style, Service, FAQ, Aftercare, Testimonial, Social Link, Site Settings). Sanity holds website content only, never operational records.
- Hosted on Vercel. Studio location: Rosario, Pasig City, Philippines.

## Capabilities and Constraints

- Mobile-first responsive site: Home, Gallery (style and placement filters, detail pages), Booking (services, starting prices, process, deposit policy, FAQ), Artist (about and contact), Aftercare, Inquire.
- An inquiry never creates or confirms an appointment; payment and booking status are never shown as confirmed by the site.
- No accounts, CRM, chat, public availability calendar, booking engine, custom checkout or database.
- Tattoo quotes vary: show starting prices and estimated durations only, never as fixed prices.
- The inquiry form is part of the site's own design. It says "sent" only once the inquiry is saved, and falls back to the artist's email and Instagram when sending fails.
- The inquiry form has an optional Instagram handle field.
- **Contact order (decided 2026-12-19):** on `/inquire`, Instagram comes first in its own section and the form follows after an "or". The Instagram link comes from Sanity; without one, only the form shows.
- Low operating cost and simplicity outweigh features; integrations stay isolated and replaceable.
- **Terminology (decided):** the portfolio is the "Gallery" (renamed from "Work" 2026-12-18 for a museum feel; /work redirects); FAQ lives inside Booking; there is no separate Contact page.
- **Inquiry form (decided 2026-12-19):** custom form on `/inquire` with Google Apps Script, replacing Tally.
- **Open:** how long to keep inquiries and client photos, deposit amount and cancellation/refund policy, whether testimonials ship at launch, final domain and business email, which bank and e-wallet QR codes to offer.

## Brand Commitments

- Name: **Kuro Tattoo**. Working tagline in use: "Custom tattoos, thoughtfully designed for you and your body."
- Visual direction (revised 2026-12-17 at the owner's request, replacing "The Black Book"): "Nocturne", a night-sky editorial inspired by the palette and atmosphere of Van Gogh's *The Starry Night* without reproducing it. Midnight, indigo, muted cyan, moon yellow and a warm ember accent; expressive serif headings; transparent PNG cutouts of the work and the artist composed in front of moons and painted strokes. The work still leads: decoration frames it, never competes with it. `apps/web/DESIGN.md` is the single source of truth for visuals; `docs/PRD` §7 may still describe the previous direction.
- Information architecture (decided 2026-12-17): four sections (Gallery, Booking, Artist, Aftercare) plus Inquire as the one action; Contact folds into Artist; a shorter, work-led homepage; a pinned inquire bar on phones.
- Calls to action say "Inquire" / "Start an inquiry", and "Message on Instagram" on `/inquire`; never "Book now", because an inquiry does not book.
- A Kuro Tattoo logo exists but is not yet in the repo.

## Evidence on Hand

- **Exists, not yet in repo:** tattoo photography, confirmed services and pricing, logo/brand assets. Request these from the user before building surfaces that need them; keep placeholders until then.
- **Absent:** client testimonials, press, artist bio and portrait copy. Do not fabricate testimonials, reviews, quotes, client names or artist history.

## Product Principles

1. **The work leads.** Tattoo photography is the primary content; decoration and atmosphere support it, never compete with it.
2. **Every path ends at a good inquiry.** Make it easy, from any page and on a phone, to send a complete request with references.
3. **Honest about process.** Prices are starting points, inquiries are requests, and the artist confirms everything personally.
4. **The artist runs it alone.** Content must be editable in Sanity by a non-technical person; operations stay in tools they already use.
5. **Simple and cheap to run.** No separate backend, database or feature that the business doesn't clearly need.

## Accessibility & Inclusion

Mobile-first, touch-friendly targets, sufficient contrast on the dark palette, semantic HTML, descriptive alt text for tattoo images, keyboard-accessible controls with visible focus, readable type sizes, and respect for `prefers-reduced-motion`.
