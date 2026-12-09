# VaseSign — Figma import package

Contents
- `screens/` — all current screens (`*.dc.html`) with `support.js` and `_ds/` (VaseSign Design System). Superseded versions (Support Desk v1/v2, Documents v1, Bulk Signing v1) are excluded.
- `emails/` — HTML emails (table-based, import cleanly).
- `tokens/vasesign-tokens.json` — colours (dark, light, brand, status), type, radii, spacing in Tokens Studio format.

## Import into Figma
1. **Tokens:** Figma plugin *Tokens Studio* → Settings → Load JSON → `tokens/vasesign-tokens.json`; then "Create variables" to make Figma Variables.
2. **Screens:** unzip, serve the folder (`npx serve figma_import_package`, or open from a local server). Screens are live components, so they must render in a browser first.
3. In the browser at 1440px wide, use the **html.to.design** plugin (or Figma's "Import from URL") on each screen URL; for dark/light screens run once per theme. Pick the viewport 1440 (desktop) or 390 (Mobile App Screens).
4. Emails: open `emails/*.html` the same way at 600px.
5. Fonts: install Fraunces, Plus Jakarta Sans, JetBrains Mono, Outfit (Google Fonts) before importing, or text will fall back.

## Notes
- Imports arrive as auto-layout frames with real text, but not as linked components — rebuild buttons, badges and cards as Figma components from the first imported instance.
- Interactive states (tabs, modals, approval steps) are separate states in the prototype; capture them by clicking through before importing each.
- Logos: use `_ds/…/assets/` (SVG) for the Vessel &amp; Verdict mark.
