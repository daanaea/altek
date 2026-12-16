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

## Decisions
- (none yet)

## Next
- Stage 1: audit (code, pages, forms, analytics/Ads tags, Lighthouse, screenshots, gallery vs E:\ALTEK PRO\Photos\Gallery).
