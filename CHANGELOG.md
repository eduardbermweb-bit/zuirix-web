# Changelog

## 2.0.0 — 2026-12-05
- Publishes release commit `6f8d4c8c05bf26759ee8fbe3469b494345dd186f` on `main` through PR #1; annotated tag `web-v2.0.0` points to the published commit.
- Verifies Cloudflare Workers production build `6a52e0ae-9010-429e-bb5a-60cabdf4341d` (version `22e09a46-049d-4693-bc50-2201dcc34510`), HTTPS and canonical redirects, production security headers, public asset MIME types, sitemap, robots, 404, and absence of preview `noindex`.
- Retains GitHub Pages configuration as redundant hosting; the public domain is served by Cloudflare Worker `zuirix-web` from `docs/` on `main`.
- Records Tally notification delivery to the creator mailbox and business email delivery to Zoho; no forwarding between mailboxes is configured.


- Connects the verified Tally lead form (`ladp2p`) through an accessible iframe and direct-link fallback; removes the obsolete hidden mailto form and its JavaScript/CSS.
- Verifies a clearly synthetic completed Tally submission, the confirmation screen, one stored response, and owner notification delivery to the internal account mailbox.
- Updates the public privacy notice for the live embedded form and its email notification flow; records the still-unverified routing from the public business alias separately.
- Updates the Tally contract and browser suite to require the official form URL and exercise the embedded form.
- Publishes the modular static website under `docs/` with native ES modules.
- Adds semantic navigation, keyboard focus states, reduced motion, and a responsive layout with direct email/WhatsApp channels and the verified Tally form.
- Removes the provisional WhatsApp number and fictional portfolio examples from the candidate.
- Adds a nine-state SVG Lex demonstration without engine audio or runtime dependencies.
- Consolidates the sole active website under `docs/`; removes duplicate root copies after checking references (Git history and source branches preserve recovery).
- Aligns commercial content to the owner-confirmed base prices, adds an explicit proposal process, FAQ, project-owned Lex entry, and privacy notice.
- Adds the owner-confirmed business WhatsApp channel (+507 6971-5647) and centralizes the email and WhatsApp destinations.
- Connects the verified official Tally form through a strict iframe allowlist and visible direct-link fallback.
- Adds a public-facing page for the Lex Motion Engine own-project case study without exposing private repository links, audio, production files, or master assets.
- Records restaurant, catalog, and reservation demo concepts privately; none are presented as available demos.
- Adds a local-only contact mock that neither sends nor stores entered data.
- Pins CI actions to verified full commit SHAs, disables persisted checkout credentials, and schedules Dependabot updates for Actions.
- Adds reproducible Playwright and axe browser checks for Chromium, Firefox and WebKit, including the six approved responsive widths, both color themes, all nine Lex states, keyboard navigation, reduced motion and no-JavaScript commercial content.
- Adds local Lighthouse mobile and desktop commands; screenshots and JSON reports remain outside the public tree.
- Fixes the mobile menu summary's accessible name so its visible label and computed name agree.
- Schedules weekly Dependabot updates for the pinned npm development toolchain as well as GitHub Actions.
- Adds pinned Wrangler development tooling and a configuration for Cloudflare Workers Static Assets; the served directory is only docs/.
- Adds a `docs/_headers` policy for static assets, Tally framing, security headers, and preview-only noindex; HSTS remains unset.
- Moves technical Markdown out of docs/ so Workers cannot serve architecture, security, Tally, or asset inventory notes as public site files.
- Updates the privacy notice for the active Tally form, email notification processing, and approved 90-day lead retention.
