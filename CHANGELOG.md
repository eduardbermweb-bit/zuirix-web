# Changelog

## Unreleased — Zuirix Web v2.0 candidate

- Adds a modular, static website candidate in `docs/` with native ES modules.
- Adds semantic navigation, keyboard focus states, reduced motion, responsive layout, and a truthful mailto contact flow.
- Removes the provisional WhatsApp number and fictional portfolio examples from the candidate.
- Adds a nine-state SVG Lex demonstration without engine audio or runtime dependencies.
- Consolidates the sole active website under `docs/`; removes duplicate root copies after checking references (Git history and source branches preserve recovery).
- Aligns commercial content to the owner-confirmed base prices, adds an explicit proposal process, FAQ, project-owned Lex entry, privacy notice, and clear mailto behavior.
- Adds the owner-confirmed business WhatsApp channel (+507 6971-5647) and centralizes the email and WhatsApp destinations.
- Prepares a strict Tally embed and direct-link fallback. The official form is now published, but site integration remains disabled pending browser and notification verification.
- Adds a public-facing candidate page for the Lex Motion Engine own-project case study without exposing private repository links, audio, production files, or master assets.
- Records restaurant, catalog, and reservation demo concepts privately; none are presented as available demos.
- Adds a local-only contact mock that neither sends nor stores entered data.
- Pins CI actions to verified full commit SHAs, disables persisted checkout credentials, and schedules Dependabot updates for Actions.
- Adds reproducible Playwright and axe browser checks for Chromium, Firefox and WebKit, including the six approved responsive widths, both color themes, all nine Lex states, keyboard navigation, reduced motion and no-JavaScript commercial content.
- Adds local Lighthouse mobile and desktop commands; screenshots and JSON reports remain outside the public tree.
- Fixes the mobile menu summary's accessible name so its visible label and computed name agree.
- Schedules weekly Dependabot updates for the pinned npm development toolchain as well as GitHub Actions.
- Adds pinned Wrangler development tooling and a configuration for Cloudflare Workers Static Assets; the served directory is only docs/.
- Adds a candidate `docs/_headers` policy for static assets, Tally framing, security headers, and preview-only noindex; HSTS remains unset pending production HTTPS verification.
- Moves technical Markdown out of docs/ so Workers cannot serve architecture, security, Tally, or asset inventory notes as public site files.
- Updates the privacy notice to reflect the published Tally form and approved 90-day lead retention; receipt remains unverified.
