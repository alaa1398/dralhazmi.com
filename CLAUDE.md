# dralhazmi.com

Bilingual (English, Arabic RTL) static website for Dr. Alaa Alhazmi, built with Astro and deployed by GitHub Pages on every push to `main`. See `AGENTS.md` for Astro dev-server notes.

Files kept off GitHub (documents, media, sensitive files) are listed in `FILES.md`.

## Key files

- `src/data/site.ts`: shared copy, navigation, treatments, UI strings.
- `src/layouts/Base.astro`: head, header, footer, contact bar.
- `src/styles/global.css`: the whole design system (tokens, components, both languages).
- `src/components/`: `PageHero`, `ContactBox`, `TreatmentList`, `Arcs`, `Wa`, `BrandMark`, `BrandHead`.
- `src/assets/brand/`: logo SVGs, favicon and app icons, referenced by file name (interim sketch files; see its README). `scripts/build-icons.mjs` rebuilds the icons.
- `src/pages/[lang]/`: one file per page; `team.astro` is intentionally hidden.
- `src/data/education/`: patient education guides (one file per guide) shown at `/learn/`. Every item carries an evidence tag and references; guides stay `draft` until the owner approves them. Source drafts, evidence reviews and open decisions are in `docs/education/`.
- `src/styles/learn.css`: styles for the library, guides and their two-sided A4 print layout.
- `public/faisal/`: two static noindex pages required for a Google app review. Do not restyle or reword their Google API sections.
- `FILES.md`: files kept off GitHub (screenshots and other media in `Private/`).

## Build and check

- Build: `timeout 300 npx -y node@24 node_modules/.bin/astro build` (Node 22.22 is too old).
- Preview: `python3 -m http.server -d dist`.
- Check: `npx -y node@24 scripts/check.mjs` (or `npm run check`) after a build. It runs axe-core 4.10.2 on every page in both languages at 1440 and 375 px (baseline 0 violations), overflow at 375 and 320 px, header nav on one row, guide print length (one A4 sheet), homepage weight against the budget below, and third-party requests; exits 1 on any problem.
- Before reporting: rebuild, run the check script, screenshot both languages.
- Budget: English homepage at or under about 300 KB, Arabic at or under about 450 KB, fonts included.

## Workflow

- Every change goes through a pull request into `main`; after merge confirm the "Deploy to GitHub Pages" run succeeded.
- Design changes: draft pull request with screenshots, merge only after the owner approves.
- Show the owner the exact before and after for any wording change.
- Patient material from the clinic working group is published only with the `publish-approved-draft` skill (`.claude/skills/publish-approved-draft/`): Notion Approval must be Approved, and the agents never edit this site.

## Content rules (owner's; do not break or propose removing)

1. Saudi Ministry of Health advertising rules: no testimonials or reviews, no before/after images, no superlatives or guarantees ("best", "leading", "painless"), no "free", no price promotions.
2. No robotic vendor or product names; say "robotic".
3. No "book" or "appointment" wording. Buttons say "Contact" / "Contact on WhatsApp" (Arabic: تواصل). Contact channels are WhatsApp and phone +966 50 970 4040 only. Calls are answered by "Faisal", an AI assistant, and this stays disclosed.
4. Never ask patients to send medical reports or records.
5. King Faisal Specialist Hospital & Research Centre appears only as past experience. No current workplace, address, hours, map or fees until the owner supplies the new facility. Robotic practice is in the past tense.
6. One real photo only (`src/assets/dr-alaa-alhazmi.jpg`). No stock or AI photos of people, no invented statistics, awards, logos or credentials.
7. Approved medical content, FAQs and sources, privacy notice and credentials are not rewritten for style. Layout, type, colour and components may change.
8. WCAG 2.2 AA, keyboard support, reduced motion, real RTL.
9. Static, fast, private: no frameworks, no third-party requests, no tracking (the privacy page promises this). The BMI calculator must never store or send input.
10. Current memberships (owner, 13 November 2026): ASMBS, ACS, IFSO, SAGES and the Society of Robotic Surgery (SRS) only. Do not list SASMBS, the American College of Healthcare Executives or any other society as a membership.
11. Ramadan FAQ shows published recommendations and his own (6 to 12 months). Return-to-work keeps the ASMBS figure (1 to 2 weeks).
12. The privacy page follows Saudi PDPL Articles 12 and 13.
13. Update "Updated November 2026" (`ui.reviewed`) whenever medical content changes.
