# Altek Pro — Redesign 2027 notes

Read this file first at the start of every session.

## Branches
- `main` — production (deployed by Vercel). Never push/merge here without the owner's explicit "ok".
- `redesign-2027` — all redesign work. Commit step by step; show via Vercel Preview.
- `local-work-oct-2026` — local-only branch (not on GitHub). Holds unsynced work found on this PC
  in Dec 2026 (last edited ~Oct 18, 2026), which conflicted with newer GitHub commits:
  - landing pages `/drywall-repair-patchwork` and `/exterior-wood-repair-restoration`
    (`components/landing/*`, `lib/landing-pages.ts`), incl. a mobile sticky contact bar;
  - OG images 1200×630 JPG in `public/og/`;
  - header scroll fix, robots/sitemap domain fix, static reviews data (`lib/reviews-data.ts`);
  - `backup/` (copies of ContactForm and layout before Google Ads conversion code).
  To be merged into `redesign-2027` selectively (GitHub main already has its own robots/sitemap/reviews changes).

## Session log
### 2026-12-15 — Session 1
- Git check: was on `main`, 9 commits behind GitHub, with uncommitted local edits.
- Saved local edits to `local-work-oct-2026`, fast-forwarded `main` to `origin/main` (3b60b47),
  created `redesign-2027` from it.
- Untracked junk left in place (awaiting owner's ok to delete): `how --name-status --oneline bd9dfd0`,
  `project-structure.txt` (2.6 MB).

### 2026-12-15 — Stage 1 audit (done, awaiting owner answers)
Local artifacts (gitignored): `_audit/before/` — screenshots 375/1440 (home, gallery, gallery/drywall),
Lighthouse HTML reports, `_audit/gallery-compare.json` (perceptual-hash match site ⇄ E:).

Facts found:
- Stack: Next.js 15.5.9, React 19, Tailwind 3, framer-motion, Vercel (+ Blob for gallery), Resend email, Google Sheets log, Google Places live reviews.
- Live URLs: `/`, `/gallery`, `/gallery/[12 slugs]`, `/robots.txt`, `/sitemap.xml`, `/api/contact`, `/api/upload`. No service/about/contact pages.
  Apex `altek-pro.com` → 307 (temporary) to `www`.
- Tracking (MUST keep): Google Ads tag `AW-17999843147` in `app/layout.tsx`;
  call conversion `AW-17999843147/nqbZCNGfjqgcEMue_4ZD` (`components/PhoneClickTracking.tsx`, any `tel:` click);
  form conversion `AW-17999843147/3ydGCKSfjqgcEMue_4ZD` + `form_submission` event (`components/forms/ContactForm.tsx`);
  Vercel Analytics events `call_click`, `request_job_click`, `request_job_submit`. NO GA4 installed. Google Search Console verification meta in layout.
- Leads: `/api/contact` → Resend email to EMAIL_TO (owner) + confirmation to client + Google Sheet row. Photos via `/api/upload` → public Vercel Blob (no rate limit / spam protection).
- Lighthouse (live, before): home mobile Perf 62 / A11y 96 / BP 79 / SEO 100, LCP 25.4 s; home desktop 75/96/78/100;
  gallery mobile 60/96/79/100, LCP 22.8 s; gallery desktop 97/96/78/100. Cause: `images.unoptimized: true`, cover PNGs 2–3 MB, originals up to 4032 px.
- Build: `npm run build` OK from OneDrive (only `<img>` lint warnings). Note: never run `npm ci` while another node process holds sharp's DLL (EPERM).
- Gallery: 508 images in blob map, 90 of them are root-level orphans not shown on site. ~250 photos on E: not yet on site. See table in chat / json.

### 2026-12-15 — Stage 2 research (done, awaiting owner review)
Screenshots (local): `_audit/research/` (`_sheet-desktop.jpg`, `_sheet-mobile.jpg`, per-site first screens).
Sites studied: mrhandyman.com, acehandymanservices.com, handymanconnection.com, besthandymanboston.com, myhandymanla.com,
blockrenovation.com, seapointe.com (OC), studio-mcgee.com, jacksondesignandremodeling.com,
pda.archi (Awwwards SOTD 2026-12-05), santalarch.com (SOTD 2026-11-15), zzdp.nl (Honorable Mention 2026-11-11).
Proposed 15 decisions (see chat report): real-photo hero + result headline + Call/Text-a-photo CTAs; honest sourced trust row;
sticky header phone + mobile bottom bar; short form (email optional, photos); services hub + page per service; city pages for
affluent nearby cities; numbered process; project cards (photo/type/city) + before/after slider + filters + load more;
restrained premium look (whitespace, navy + logo orange, warm neutrals); static verbatim Google reviews; CSS-light motion;
separate path for property managers/commercial; no popups.
Open questions to owner: written estimate before work? "on my way" texts? any workmanship warranty? does (949) 383-6108 receive SMS?
property-manager specifics (invoicing, recurring work, COI on request)?

## Decisions
- 2026-12-15 Owner: hero, service-card and gallery-cover images are MOSTLY AI-generated → redesign uses only
  real work photos from E:\ALTEK PRO\Photos\Gallery for anything presented as "our work". Generated images,
  if kept at all, only as neutral decoration, never labeled as projects.
- 2026-12-15 Owner confirmed TRUE: "Free Estimates", "Fast Response", hours Mon–Sun 8 AM–8 PM.
  Also confirmed earlier: insurance General Liability $1M per occurrence / $2M aggregate. NOT confirmed: "licensed".
- 2026-12-15 GA4: owner has none, wants it. Owner must create the GA4 property (Claude cannot create accounts);
  then add tag G-XXXX alongside existing AW tag, link GA4 ⇄ Google Ads.
- 2026-12-15 Junk removed (commit 2fe7bff + untracked deletes): root `how --name-status…` (git log dump),
  `project-structure.txt` (Windows tree dump), `public/images/gallery-backup/` (pre-compression copies, still in git history + originals on E:),
  `lib/blob-urls.json.bak`. The 9 git-ignored `*.backup.tsx` files were NOT on GitHub, so they were moved
  (not deleted) to `_audit/old-backup-files/`.
- October landing pages (branch `local-work-oct-2026`): owner doesn't remember details. They are one-page
  Google-Ads-style landings for drywall & exterior wood repair with real before/after photos, 3-step process,
  form, sticky Call/Text bar, own OG JPGs. Never went live (404) → no redirects needed. Plan: reuse structure/copy
  as the base for the new service pages. DO NOT reuse `lib/reviews-data.ts` from that branch: review texts there are
  paraphrased, not verbatim (e.g. C. Edward Buffington) and some names can't be verified — use only live Google
  Places reviews (verbatim, with links) + Yelp link.
- Service areas: owner wants all nearby cities to Irvine, prioritizing affluent ones. Proposed list to confirm in Stage 3.

## Next
- Owner's go for Stage 2 (research of reference sites); owner to create GA4 property and send Measurement ID.
