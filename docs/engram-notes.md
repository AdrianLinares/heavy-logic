# HEAVY LOGIC — Engram notes

This file exports the three Engram observations directly related to HEAVY LOGIC. It excludes unrelated personal/work memories and workstation-specific absolute paths. Historical observations are labeled with their original dates; the current repository and website source remain authoritative.

## Repository technology review

- **Engram ID:** 800 · **Type:** discovery · **Recorded:** 2026-12-15 · **Topic:** `github-tech-profile`
- **What:** The reviewed public repositories predominantly used Vite, React, TypeScript, and Tailwind. Some projects also used Supabase or Neon/PostgreSQL, and deployment examples included Netlify, Docker, and GitHub Actions.
- **Why:** The review informed the technology choice for the HEAVY LOGIC company site.
- **Where:** Public repositories included `agenda-virtual-liceo`, `petcare-app`, `microreserva`, `generador-rotulos`, and `portfolio`.
- **Learned:** The portfolio's static HTML precedent suited a single marketing page, so the HEAVY LOGIC site uses dependency-free HTML, CSS, and browser modules rather than introducing a framework. No Next.js usage was found in the reviewed repositories at the time. The brand assets use a shield with circuit traces, a grayscale palette, and a dark-red accent. The initial workspace was empty; the project was later moved into this repository.

## Static-site architecture

- **Engram ID:** 801 · **Type:** architecture · **Recorded:** 2026-12-15 · **Topic:** `heavy-logic-static-site`
- **What:** Implemented a semantic, dependency-free landing page in `heavy-logic-site/` with editable email and WhatsApp values in `contact-config.mjs`.
- **Why:** A single-page marketing site does not need a backend; a lightweight implementation keeps deployment simple while contact destinations are still being prepared.
- **Where:** `heavy-logic-site/index.html`, `styles.css`, `main.mjs`, `contact-config.mjs`, `contact-channels.mjs`, `favicon.svg`, `README.md`, and `tests/contact-channels.test.mjs`. The selected visual direction is `design/heavy-logic/01-circuit-studio.html`.
- **Learned:** Empty contact configuration hides both links and shows a setup note. Configured values produce `mailto:` and `wa.me` links. The design canvas opens and refreshes the artboards; its handoff-status action rejected an empty part identifier, so no implementation status was recorded there.

## Repository publication

- **Engram ID:** 804 · **Type:** decision · **Recorded:** 2026-12-16 · **Topic:** `heavy-logic-github-publish`
- **What:** Published this repository at <https://github.com/AdrianLinares/heavy-logic> as a public GitHub repository on `main`.
- **Why:** The owner requested upload to GitHub and explicitly chose public visibility and inclusion of the 13 original brand images.
- **Where:** The initial commit is `b21ea5d` (`feat: add HEAVY LOGIC company site`). The commit uses GitHub's noreply address for its author identity.
- **Learned:** The initial upload included the site, three design alternatives, the design manifest, and 13 images. `.atl/`, `.env*`, `design/**/handoffs.json`, and build output are excluded by `.gitignore`. The parent-run Node tests passed (2/2), the independent public-content review passed, and the remote `main` ref matched the local commit after publication.
