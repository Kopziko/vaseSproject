# VaseSign — Figma import package

Contents
- `screens/` — all current screens (`*.dc.html`) with `support.js` and `_ds/` (VaseSign Design System). Superseded versions (Support Desk v1/v2, Documents v1, Bulk Signing v1) are excluded.
- `emails/` — HTML emails (table-based, import cleanly).
- `tokens/vasesign-tokens.json` — colours (dark, light, brand, status), type, radii, spacing in Tokens Studio format.

## Import into Figma

1. **Tokens:** Figma plugin *Tokens Studio* → Settings → Load JSON → `tokens/vasesign-tokens.json`; then "Create variables" to make Figma Variables.
2. **Screens:** serve the **package root** (not just `screens/`) so `emails/assets/` resolves too:
   ```
   npx serve figma_import_package
   ```
   Screens are live components, so they must render in a browser first.
3. In the browser at 1440px wide, use the **html.to.design** plugin (or Figma's "Import from URL") on each screen URL; for dark/light screens run once per theme. Pick the viewport 1440 (desktop), 390 (Mobile App Screens) or the size in the table below (each screen declares its own `$preview` size).
4. Emails: open `emails/*.html` the same way at 600px.
5. Fonts: **no install needed any more** — Fraunces, Plus Jakarta Sans, JetBrains Mono and Outfit ship as WOFF2 in `screens/_ds/…/assets/fonts/` and are wired up in `tokens/fonts.css`. Installing them locally still gives the crispest Figma text layers.

## What changed in this build (offline/import fixes)

The original package did not render: 6 referenced files were missing and the runtime
could only boot with network access. Every screen and email now renders with **zero
errors** in a headless Chromium pass.

| Was | Now |
| --- | --- |
| `vasesign-logo.js` missing (62 mounts) | Rebuilt component: vase-and-flourish mark + `VaseSign` wordmark, dark/light/`mark` variants, colours from `--brand-*` tokens |
| `doc-page.js` missing (5 print templates) | Rebuilt `<doc-page>` custom element — A4/Letter sheets, `slot="header"`/`slot="footer"` repetition, explicit `section.page` breaks, print CSS |
| `image-slot.js` missing | Rebuilt drop-in image/logo placeholder with the VaseSign mark as its empty state |
| `ios-frame.jsx` missing (15 mobile frames) | Rebuilt `IOSDevice` frame (status bar, dynamic island, home indicator) |
| `brand-teal.css` missing (18 screens) | Added: deep-teal scale (`--teal-*`), `--seal-gold*`, `--bdt-brand`, opt-in `.theme-teal` |
| `assets/logo-*.png` missing (emails, invoice, statement) | Generated at 3× from the SVG lockups, plus `vasesign-icon/-logo-dark/-logo-light.svg` in `assets/`, `screens/assets/`, `emails/assets/` and the DS `assets/` folder |
| `uploads/pasted-*.png` missing (Consumer Feature Catalogue) | Seven stand-ins generated from the matching screens (dashboard, document detail, build fields, add signers, feature shop, bulk signing, secure submissions) |
| Runtime fetched React/Babel from unpkg | `support.js` is now offline-first: vendored UMD builds in `screens/vendor/` (`react`, `react-dom`, `babel`), CDN used only if the local copy is absent |
| Web fonts came from Google Fonts only | Self-hosted WOFF2 subsets (17 files, ~316 KB) with the CDN `@import` kept as fallback |
| Dashboard's design-system bundle was never linked | Script tag added — its `StatCard`, `Button`, `Card`, `DocRow`, `StatusBadge` mounts were empty boxes |
| `StatCard` trend used `▲`/`▼` (missing from brand fonts → tofu) | Inline SVG chevrons, coloured by trend |
| `✓ ✕ → ← ⋯ ⏱` etc. relied on OS symbol fonts | `icons/` + `icon-glyphs.css` + `glyph-shim.js` swap them for Lucide glyphs at runtime, keeping the character in `data-glyph` |
| Signature Setup bound `src="{{ a.img }}"` | Neutral placeholder; no request for a `{{…}}` URL at parse time |
| `Canvas × Email` logo lockup clipped | SVG width is now computed from real glyph advances |

Build your own copies over the generated ones if you have the originals — the file
names and paths match the references in the screens exactly.

## Design system (`design-system/`)

A token-driven design system covering the front end **and** the operator/backend
surfaces, packaged for Figma.

- **146 variables · 8 collections · 2 themes** — `figma/vasesign.variables.json`
  imports into Figma Variables with an `Ink` (dark) and `Ivory` (light) mode on
  the semantic collection.
- **Four documents** — `pages/index.dc.html` (start here), `Foundations`,
  `Components`, `ApiContract`, plus an applied `BackOffice` admin screen.
- **Eight 2x boards** — both themes of each document, in
  `renders/png@2x/design-system/`, tagged `design-system-board` in the manifest.
- **One source of truth** — `tokens/vasesign.dtcg.json`; run
  `node design-system/scripts/build-tokens.mjs` to regenerate the CSS, both
  Figma files and the token reference.

The **API & data contract** page is a spec, not an as-built dump — no server
source exists in this package, so the resource shapes and endpoints are derived
from what the screens render and persist. Reconcile before integrating.

See `design-system/README.md` for the import steps and the rules worth keeping.

## Homepage (`screens/Homepage.dc.html`)

A rebuild of **www.vasesign.com**'s home page, 1:1 in structure and copy, as an
offline dc template you can screenshot or import into Figma.

**Provenance — read this before treating it as pixel-identical.** This sandbox
cannot reach vasesign.com (DNS resolves, TLS is refused), so the live site's
HTML, CSS and images could not be pulled. What *is* faithful:

- **Copy** — every heading, paragraph, capability card, plan, price and the
  cookie banner are transcribed from the live page.
- **Section order** — announcement bar → nav → hero + audit-trail card →
  pipeline → proof chips → access/sign-in → marketplace → 16 platform pillars →
  AI review → evidence-backed signing → industry appliances → security → pricing
  → closing CTA → footer → cookie banner.
- **Behaviour** — theme toggle (dark/ivory), ZAR/USD/EUR price switch with a
  fixed rate so the layout is stable, full responsive breakpoints.

What is **not** the real site: type scale, spacing, imagery, icons and exact
colours follow the VaseSign design system in this package rather than the live
CSS. Treat it as a high-fidelity design reference, not a forensic clone.

To refresh it against the real site, point `scripts/capture.mjs` at the live URL
(needs network access) or paste the live markup and re-run the importer.

## Screen inventory and import sizes

Every screen carries its intended viewport in `data-props → $preview`; import at that size.

| Screen | Import at | Notes |
| --- | --- | --- |
| Dashboard | 1200×860 | dark; toggle theme for light |
| Documents v2 | 1280×900 | |
| Document Detail v2 | 1440×900 | own `.t-dark`/`.t-light` theme system |
| Signing Ceremony | 1280×900 | |
| Signing Progress | 1280×900 | |
| Add Signers and Send | 1160×900 | |
| AI Review | 1160×860 | |
| Rafiki AI | 1200×860 | |
| Billing 360 | 1280×900 | scenario props: standing, autoRenew |
| Billing Admin | 1280×900 | |
| Board Governance | 1080×900 | |
| Board Document Templates | 1200×920 | image-slot logo |
| Legal Desk / Affidavits / Real Estate | 1160×900 / 900×880 / 1080×900 | |
| Trust Center Page | 1280×900 | |
| **Homepage (live site)** | 1440×900 viewport, 8536 px tall | rebuild of www.vasesign.com; see provenance note above |
| Marketing / Pricing / Product | 1280×900 | `MarketingNavbar` etc. from the DS bundle |
| Onboarding | 720×880 | |
| Mobile App Screens | 1280×900 | 15 iOS frames, 410×860 each |
| Feature Shop / Feature Catalogue | 1360×900 / 1280×900 | |
| Invoice Template / Statement of Accounts | A4 (794×1123 px) | print template, `doc-page` |
| Compliance Certificate Template | A4 | |
| Evidence Document Templates | A4, 3 pages | |
| VaseSign Consumer Feature Catalogue | Letter, 13 pages | includes the reconstructed screenshot stand-ins |
| Support Desk v3 / Workflows v2 / Configuration v2 / Access Control v2 | 1280×900 / 1280×900(920) | |

## Rendered PNGs (`renders/`)

A headless-Chromium pass of the whole package, so you can import images instead of
URLs when a plugin is unavailable or a screen is too dynamic to capture.

| Folder | What | Use |
| --- | --- | --- |
| `renders/png@2x/` | 49 screens + 4 emails at device pixel ratio 2 (e.g. Dashboard 2400×1720) | **Drag into Figma.** Figma reads the 2x metadata and places them at the right frame size |
| `renders/png/` | Same images at 1× (Dashboard 1200×860) | Previews, docs, quick reference — ~4 MB total |
| `renders/contact-sheet.png` | All 53 tiles labelled in one sheet | Visual index |
| `renders/manifest.json` | Per-file name, 1×/2× path, import width/height, pixel size | Build a script or check a screen's intended size |

Every screen is captured **full-page** at its own `$preview` width, so tall
screens arrive complete rather than cut at the viewport. Print templates
(`doc-page`) render each physical page as its own sheet with a drop shadow —
crop each sheet if you need true edge-to-edge A4 frames.

To refresh after editing a screen:

```bash
npx serve .                     # package root, port 3000
npm i puppeteer-core sharp
CHROME=/path/to/chrome node scripts/capture.mjs
```

`scripts/capture.mjs` re-runs the exact capture used here: 2× device pixels,
full-page, per-screen `$preview` width, output to `renders/`.

Note: PNG imports are flat images — you get pixel-perfect fidelity but not
editable text layers. Use html.to.design / Import from URL (above) when you need
real Figma text and auto-layout.

## Notes
- Imports arrive as auto-layout frames with real text, but not as linked components — rebuild buttons, badges and cards as Figma components from the first imported instance.
- Interactive states (tabs, modals, approval steps) are separate states in the prototype; capture them by clicking through before importing each.
- Logos: use `_ds/…/assets/` (SVG) for the Vessel & Verdict mark.
- Screens with a sun/moon control render dark by default; import once per theme (`themeClass` toggles `.theme-ivory`).
- `doc-page` templates paginate on `@media print`; for a clean 1:1 Figma page import use the screen rendering (each physical page is its own sheet with a drop shadow).
