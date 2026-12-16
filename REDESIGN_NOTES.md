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

## Decisions
- (none yet)

## Next
- Owner answers to stage-1 questions, then Stage 2 (research of reference sites).
