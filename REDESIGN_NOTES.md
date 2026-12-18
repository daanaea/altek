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

### 2026-12-15 — Stage 3 draft (awaiting owner answers)
Page: https://claude.ai/artifact/7ZCNkaA4hRQKMhRADzwcaj (source `_audit/stage3/index.html`).
Proposed: positioning "Honest prices. Meticulous work. No surprises." (from real Google review themes) + 2 alternatives;
~45 pages: /services + 12 /services/<slug>, /gallery + 12 categories (renamed slugs, 301 from old), /about, /service-areas + 10 cities,
/property-managers, /faq, /contact, /privacy; form 4 required fields (name, phone, service, city/ZIP), email optional;
mobile sticky Call/Text/Estimate; 13-block home wireframe. Flagged CSLB licensing/advertising rules for owner to verify.
GA4: owner is setting it up through the existing Google tag (GT-573JLQ78 container with AW-17999843147); asked to upgrade the
Ads-managed Tag Manager account, then send the G- measurement ID.

- 2026-12-16 GA4 LIVE: measurement ID `G-2C3S22YQ8T` (stream "ALTEK PRO Website", stream id 16560751864), delivered through the
  existing Google tag (container GT-573JLQ78, loaded via gtag/js?id=AW-17999843147). Verified: live site sends g/collect hits with
  tid=G-2C3S22YQ8T plus Google Ads hits. No code change was needed. In redesign: keep the same gtag snippet (AW id); optionally add
  explicit `gtag('config','G-2C3S22YQ8T')`; add GA4 events for call/text/form. 2026-12-16 GA4 linked to the Google Ads account (personalized ads ON, auto-tagging ON). Do NOT import GA4 conversions into Ads (would double-count call/form conversions already tracked by AW tag).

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
- 2026-12-15 Owner answers after Stage 2 (allowed claims & exact meaning):
  - Estimate: itemized estimate in writing ON REQUEST, sent by text/email (labor items, price per item, materials if needed).
    OK copy: "Itemized written estimate on request". NOT: "always", "binding", "fixed price".
  - Visit confirmation: ALWAYS confirm before the visit (day before, or the evening before for morning jobs). OK copy: "We confirm every visit".
  - Warranty: NO formal warranty/guarantee. Never write "warranty", "guarantee", "guaranteed". Allowed idea: if a problem shows up
    after our work, we can come back to check it (whether free is NOT confirmed — don't say free).
  - (949) 383-6108 receives SMS → "Text Us a Photo" CTA is OK (sms: link).
  - Repeat clients: both individuals and businesses; invoices provided; insurance in place ($1M/$2M GL).
    COI-on-request not explicitly confirmed — ask before writing it.
- Owner accepted the 15 Stage-2 decisions (answered the questions as the go-ahead). Stage 3 started 2026-12-15.
- 2026-12-16 Stage 3 answers:
  1. Positioning APPROVED: "Honest prices. Meticulous work. No surprises."
  2. Gallery slugs: RENAME to service slugs + permanent (301/308) redirects from old `/gallery/<old>` (table in stage-3 page).
  3. City pages: explained to owner; awaiting confirmation of the 10 cities + cities NOT served + where most jobs are.
  4. About: owners prefer NOT to appear personally for now — no names, photos or bio of people on the site.
     About = company-focused (how we work, insurance, areas). The owner is also the craftsman → "owner-operated" is true.
     Google review texts mention "Al" (public on Google); asked owner whether to show such reviews verbatim or pick others.
  5. Return visit after a problem: do NOT mention on the site at all.
  6. COI: owner has an ACORD 25 certificate (CGL occurrence, policy period 2026-09-14 → 2027-09-14;
     $1M each occurrence, $2M general aggregate, $2M products-completed ops, $1M personal & adv injury). No auto / workers comp / umbrella on it.
     OK copy: "Certificate of insurance available on request". Never publish the certificate itself or the street address on it.
     Insurance claims on the site must be re-checked after 2027-09-14 (renewal).
  7. CSLB licensing/advertising rules: owner doesn't know → keep wording conservative; owner to verify before launch
     (esp. roof/large jobs). Pre-launch TODO.
- 2026-12-16 Cities (from owner's own job statistics; revenue figures kept out of the repo on purpose):
  10 city pages, ranked by number of jobs: Irvine (by far #1), Lake Forest + Foothill Ranch, Mission Viejo, Laguna Beach,
  Coto de Caza + Trabuco Canyon (highest average ticket), Newport Beach, Laguna Niguel, Costa Mesa, Rancho Santa Margarita, Dana Point.
  Owner travels to practically all of Orange County; far cities depend on job size → copy: serve all of OC, farther cities "call or text us
  about your project". Tustin, Ladera Ranch, Huntington Beach etc. go to the general list only.
- 2026-12-16 Reviews: show Google reviews verbatim INCLUDING ones that mention "Al" (owner's choice).
- 2026-12-16 Owner: do NOT show a jobs counter ("300+ jobs" feels too small). No job/client counts anywhere; no animated counters except other real numbers owner approves (e.g. insurance $1M/$2M is text, not a counter).
- Stage 3 complete.
- 2026-12-16 Stage 4 (design system + home page, 2 hero variants):
  - Tokens in tailwind.config.ts: navy 50–950 (logo #244567 = navy-700), ember (logo #F7641A = ember-500; ember-700 #C2410C for orange
    text on light), sand neutrals, ink/muted. Primary button = orange fill + navy-950 text (5.4:1; white on brand orange fails AA).
    Fonts: Fraunces (display, --font-display) + Inter (body). Type scale: display / h2 / h3 / lead / body / small. Radii card/btn, shadows card/lift/bar.
  - New components: components/site (Button, TrackedLink, Container, SectionHeading, MobileActionBar), new Header (transparent over
    dark hero on "/", mobile menu) and Footer (NAP w/o street address, email, hours, insurance). Home blocks in components/home/*.
  - Home = HeroA (full-bleed photo). /preview/hero-b = HeroB (split + mosaic), noindex; preview-only A/B switch (hidden when VERCEL_ENV=production).
  - Photos: 22 real job photos copied from E: (read-only) → assets/home/*.webp, EXIF/GPS stripped, house-number plaque blurred on the
    hero photo. cover.* files on E: look AI-generated → NOT used. Cities for project cards unknown → type only (ask owner).
  - Google tag (AW + GA4) now loads only when NODE_ENV=production and VERCEL_ENV!=preview → production unchanged, preview clicks
    don't create fake conversions. Verified locally: gtag loads, GA4 G-2C3S22YQ8T hits, call conversion nqbZCNGfjqgcEMue_4ZD fires on tel click.
  - ContactForm unchanged except submit button colors (contrast). Form conversion code untouched.
  - All home copy is DRAFT → goes to owner as a table in Stage 6. Form success text "reply within 24 hours" — confirmed true by owner 2026-12-17.
  - Roof card kept, wording neutral — owner still to check CSLB rules before launch.
- 2026-12-17 Design direction rework (uncommitted at time of writing):
  - Owner: first design "looks like a real-estate site"; sketch 1 "workshop" (/preview/workshop, Archivo condensed) = "too ordinary/cheap" → rejected.
  - Sketch 2 "studio" (/preview/studio: Geist + Geist Mono, dark ink hero, editorial numbered services index) shown; NOT yet approved.
    Header DARK_HERO_PATHS includes "/preview/studio" (sketch only).
  - Proof > decoration: the site must convince through real before/after, close-ups, verbatim reviews, confirmed process.
- 2026-12-17 Owner photo dump: 3 iCloud zips on E:\ALTEK PRO\Photos (read-only; copies extracted to the session scratchpad,
  2,366 unique photos reviewed). Excluded: personal photos, screenshots of messages, photos with people's faces.
  - Owner: photos of doubtful origin must NOT be used (East-coast-looking jobs, other company's BEFORE/AFTER collages, luxury bathroom,
    deck build with cable railing, desert pergola). The deck (`assets/home/project-deck.webp`) was one of them → replaced in all
    sketches by the Mission Viejo balcony photo. 7 such photos are LIVE in the current site gallery (blob): outdoor-projects/11,
    exterior-painting/09, 15, 16, kitchen-updates-cabinet-refinishing/07, 09, tv-mounting-wall-installations/09
    (sheet `_audit/stage4/live-gallery-doubtful.jpg`). Removal from production needs owner's OK (asked 2026-12-17).
  - 14 before/after pairs approved for use; owner OK to show both commercial jobs (fence, restaurant). Cities (owner):
    A kitchen cabinets — Irvine; B kitchen ceiling — Dana Point; C hallway ceiling — Lake Forest; D bathtub — Irvine; E bathroom wall — Irvine;
    F/G/H balcony rebuild, post, joists — Mission Viejo (one job, same dates); I front door — Laguna Beach; J side gate — Newport Beach;
    K exterior stairs — Los Angeles (outside OC); L exterior door — Coto de Caza; M commercial fence — Laguna Beach; N restaurant pendants — Newport Beach.
  - Processed → `assets/work/<service>-<city>-before|after.webp` (+ `-sm` 600px): max 1200px wide, WebP q74, no EXIF/GPS,
    auto-orient, light auto-levels only (no retouching of the work). Blurred: house number (I), fridge photos/magnets (B), bins + toys (J),
    signs/banner/car (M). Person cropped out (N after). Pair A aligned (after scaled 1.158) → only pair suitable for a drag slider;
    others are different angles → show side by side, not as a slider. Sheet: `_audit/stage4/pairs-processed.jpg`.

## Next
- Owner approves design direction (sketch 2 "studio" or changes). Then build the full home in that style with the 14 pairs as proof;
  remove rejected sketches (workshop, hero-b) after owner OK.
- Owner OK to remove the 7 doubtful photos from the live gallery (production change).
- 2026-12-17 Owner confirmed: we always reply within 24 hours → keep "reply within 24 hours" in form success text and emails.
- Stage 5: animations (Framer Motion), before/after polish, gallery masonry + lightbox.
- 2026-12-17 Owner APPROVED design direction "studio" (sketch 2). Built the full home on it (components/home/studio/*, app/page.tsx → StudioHome):
  hero (3 processed after-photos with cities) → 01 services index → 02 our work (aligned kitchen slider + 6 side-by-side pairs)
  → 03 balcony case Mission Viejo (post/joists/balcony) → 04 how we work (steps + confirmed standards) → 05 Google reviews verbatim
  → 06 property managers & business (restaurant + fence) → 07 areas → 08 FAQ → 09 contact (ContactForm unchanged).
  Site-wide fonts: Geist (sans + display) and Geist Mono; Inter and Fraunces removed. /preview/studio now redirects to "/".
  Verified locally: gtag + GA4 hits, call conversion fires on tel click, form present, 1 h1, no horizontal overflow at 390/1440.
  Reviews don't render locally (no Places key in .env); they do on Vercel. All copy is DRAFT → Stage 6 table.
  Disk C: was full (build failed with ENOSPC); freed by deleting the session's own temp copy of the iCloud photos (originals on E:).
  Old home blocks (HeroA/HeroB/etc.), /preview/hero-b and /preview/workshop are unused now — delete only after owner OK.
