# VaseSign Design System

A design system for the VaseSign front end **and** the operator/backend surfaces behind it, packaged so it survives the trip into Figma.

Everything here resolves to a token. The same token names appear in three places — Figma variables, CSS custom properties, and the API's theme payload — so a rename in one breaks all three. Treat the names as permanent.

---

## What's in the box

```
design-system/
├── tokens/
│   └── vasesign.dtcg.json      ← source of truth (W3C DTCG format)
├── scripts/
│   ├── build-tokens.mjs        ← generates everything below
│   └── render-boards.mjs       ← 2x PNG boards + manifest entries
├── css/
│   ├── vasesign-tokens.css     ← generated: all custom properties
│   └── fonts.css               ← generated: 17 self-hosted @font-face
├── fonts/                      ← 17 woff2 (Fraunces, Plus Jakarta, JetBrains, Outfit)
├── figma/
│   ├── vasesign.variables.json ← import into Figma Variables
│   ├── vasesign.tokens-studio.json ← same data, Tokens Studio flavour
│   └── Tokens-Reference.md     ← generated table
├── pages/
│   ├── index.dc.html           ← start here
│   ├── Foundations.dc.html     ← colour, type, space, radius, elevation, motion
│   ├── Components.dc.html      ← the 6 primitives + operator patterns
│   ├── BackOffice.dc.html      ← applied: billing & seats admin screen
│   ├── ApiContract.dc.html     ← resources, state machine, endpoints, errors
│   └── ds.css                  ← documentation stylesheet
└── renders/                    ← (under ../renders) 1x + 2x boards, 2 themes
```

**146 variables · 8 collections · 2 themes · 4 documents · 8 boards.**

---

## Getting it into Figma

### 1. Variables first

Import `figma/vasesign.variables.json` with a Variables importer plugin, or `figma/vasesign.tokens-studio.json` if you use Tokens Studio.

The **`VaseSign`** collection carries the semantic tokens in two modes:

| Mode | Use |
| --- | --- |
| **Ink** | Dark canvas — the app and default marketing surface |
| **Ivory** | Light / print surface |

Bind fills, borders and text colours to **semantic** tokens only. The `VaseSign / Primitives` collection is documentation — binding a layer to `ink/700` instead of `bg-surface` means the layer will not respond to a mode switch.

Type, spacing, radius, elevation and motion each get their own single-mode collection.

### 2. Boards second

Drag the 2x PNGs from `renders/png@2x/design-system/` onto the canvas. Figma reads the pixel density and places them at 1440 CSS width.

| Board | File (1x / 2x) |
| --- | --- |
| Foundations | `foundations-ink.png` · `foundations-ivory.png` |
| Components | `components-ink.png` · `components-ivory.png` |
| Back office | `back-office-ink.png` · `back-office-ivory.png` |
| API contract | `api-contract-ink.png` · `api-contract-ivory.png` |

Every board ships in both themes, so you can annotate the mode switch itself.

### 3. Editable layers (optional)

The `.dc.html` pages use the same token names as the CSS, so html.to.design recovers real layers rather than a screenshot. Serve the package root and point the plugin at `design-system/pages/`.

---

## The documents

### Foundations
Colour ramps (Ink, Ivory, Slate, Star Gold) with hex values; the 23 semantic tokens side-by-side in both modes; the 9-step type scale; 13 spacing steps; 7 radii; 3 elevations; 4 motion durations.

### Components
The six primitives that ship in `screens/_ds/_ds_bundle.js`, with props read from the bundle rather than invented:

| Component | Props |
| --- | --- |
| `Button` | `variant` primary/secondary/ghost/destructive · `size` sm/md/lg · `icon` |
| `Input` | `label` · `hint` · `error` |
| `StatusBadge` | `status` signed/pending/rejected/draft/info |
| `StatCard` | `label` · `value` · `change` · `trend` up/down |
| `DocRow` | `name` · `meta` · `status` |
| `Card` | `elevated` · `style` |

Plus the operator patterns built from them: nav item, audit stamp, hash line, data table.

### Back office
A real admin screen — billing, seats, MFA posture, append-only billing events — built only from the primitives. It exists to prove the system holds up under dense operator data, which the marketing screens never test.

### API & data contract
The backend half: five core resources with field-level types, the document state machine and its legal transitions, thirteen endpoints mapped to the screen that calls each one, request/response examples, webhook shape, auth scopes and a nine-code error catalogue with the message the UI shows.

> **This is a spec, not an as-built dump.** No server source is in this package. The shapes are derived from what the screens actually render and persist. Reconcile against your implementation before the first integration test.

---

## Rebuilding

Tokens are generated — never edit `css/` or `figma/` by hand.

```bash
cd VaseSign_figma_import_package
node design-system/scripts/build-tokens.mjs
```

That reads `tokens/vasesign.dtcg.json` and rewrites the CSS, both Figma files, the token reference table and the font faces (copying the woff2 files from the `_ds` bundle).

To regenerate the boards:

```bash
npx serve .                      # static server on :3000
npm i puppeteer-core sharp       # if not already present
CHROME=/path/to/chrome node design-system/scripts/render-boards.mjs http://localhost:3000
```

Output lands in `renders/png/design-system/` and `renders/png@2x/design-system/`, and the entries merge into `renders/manifest.json` (tagged `kind: "design-system-board"` so they survive re-runs).

---

## Rules worth knowing

**Numbers get gravity.** Document titles, amounts and reference numbers use Fraunces or JetBrains Mono — never the UI sans. Anything a user might quote to a lawyer or auditor gets typographic weight.

**Gold is a commitment.** One primary action per view. Gold marks the step that advances the document. Destructive actions live behind a confirmation.

**Evidence is visible.** Hashes, timestamps and state badges are never hidden behind a disclosure. The audit trail is the product.

**Badges stay quiet.** Mono, uppercase, 11px, low-contrast fill with a coloured dot. A table of 40 documents should not look like an alarm panel.

**Light mode is a mode, not a second design.** The same component, one variable swap. If something only works in one theme, it is a bug in the token, not a reason to fork the component.
