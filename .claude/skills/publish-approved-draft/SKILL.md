---
name: publish-approved-draft
description: Put patient material the Chair approved in the working group's Notion Drafts database onto the website, through a draft pull request the owner merges. Use when the owner says "publish this draft to the website", "/publish-approved-draft <Notion Drafts URL>", or asks to post approved patient education (for example the vitamin and mineral cards) on dralhazmi.com.
---

# Publish an approved draft

The clinic working group's members write patient material as drafts in Notion
(Private Practice → Clinic Working Group → Drafts, data source
`collection://426bddee-8801-81ef-be12-000b4926fbb1`). Members never change this
site. Approved material reaches it only through this skill, as a draft pull
request the owner reviews and merges. The full path is in GitHub
alaa1398/clinic-working-group `docs/WORKFLOW.md`.

## Refuse, and say why, unless all of these hold

- The page's **Approval** is **Approved**. Draft, Changes requested and Retired
  are refused.
- Its **Kind** is **Patient material**.
- It has both an English and an Arabic version, each written and reviewed in
  the working group. Never translate medical content here: a missing Arabic
  version goes back to the working group (Growth) as a task.
- It has no doses, supplement products or brand names (public material keeps
  these out), and no patient data.

## Steps

1. **Read it.** Fetch the Drafts page with the Notion MCP and check the
   conditions above. Note its Version, Member, and the Action Item it answers.
2. **Ask where it goes** the first time a kind of material is published: a new
   page (for example `src/pages/[lang]/learn/<slug>.astro`), a section on an
   existing page, or a link from `resources.astro`. Navigation and layout
   changes are design changes and need the owner's yes before building.
3. **Branch.** Create a branch from `main`. Never commit to `main`.
4. **Build the content** in the site's own pattern: bilingual `{ en, ar }`
   objects in the page, the existing components (`PageHero`, and so on) and
   `global.css`. Put the approved text in word for word. Only layout,
   headings structure and components may differ from the draft (content rule
   7). Keep the draft's sources as a visible sources list.
5. **Check it against every content rule** in `CLAUDE.md`, especially:
   - Rule 1 (MoH advertising): no testimonials, superlatives, guarantees,
     "free" or prices.
   - Rule 2: no vendor names.
   - Rule 3: "Contact" wording only, never "book".
   - Rule 4: never ask patients for reports.
   - Rule 6: no invented statistics.
   - Rules 8 and 9: WCAG 2.2 AA, real RTL, no third-party requests.
   
   If the approved text breaks a rule, stop and tell the owner. Don't reword
   it yourself.
6. **Update** `ui.reviewed` in `src/data/site.ts` to the current month in both
   languages (rule 13).
7. **Build and check** as `CLAUDE.md` says:
   - the Node 24 build;
   - axe-core on every page in both languages (0 violations);
   - no horizontal overflow at 375px and 320px;
   - the page-weight budgets;
   - screenshots of both languages.
8. **Open a draft pull request** with:
   - the Notion Drafts link and version;
   - the exact before and after wording;
   - the screenshots;
   - the check results.
   
   The owner merges it, and the skill never does. After the owner merges,
   confirm the "Deploy to GitHub Pages" run succeeded.
9. **Report:** the PR link, and anything that needs the owner (a rule
   conflict, missing Arabic, a placement decision).
