# VaseSign Design System

Design system for **VaseSign** — a South African digital signing, verification, and document-trust platform, built by **Stars in a Vase Digital Trust** (holding company: Stars in a Vase Holdings). Brand tagline: **"Sign. Verify. Trust."**

VaseSign lets South African businesses prepare, review, send, sign, verify and evidence documents through ECTA-aware signing workflows, POPIA-aligned controls, AI document review, and a marketplace of connectors/industry appliances ("Feature Shop", "Connect", "Trust Center", "Vault", "AI"). It positions itself as a credible, locally-built alternative to global e-signature suites, with free electronic signing as the entry offer.

Internally the codebase still carries the legacy product name **"StarSign"** in some file names, CSS class prefixes (`ss-*`, `--sig-*`), and a superseded blue/violet + purple palette — `lib/brand.ts` confirms VaseSign is the current public name and StarSign is preserved only for redirects/backward compatibility. This design system uses the current VaseSign brand (navy + star gold) throughout and treats the legacy StarSign blue/violet/purple themes as **not in use**.

**Official logo received.** The user has since supplied the real brand kit (`uploads/vasesign-brand-assets/`) — a hand-drawn "vase as a single signature stroke" mark called **"Vessel & Verdict"**, in ink-navy + signature gold, with an Outfit wordmark. This supersedes the placeholder-type lockup this system originally shipped with; see the Brand section below and the `Brand` group cards.

## Source material

- Attached local codebase: `royal-sign-platform-v0/` (Next.js 15 / React 19 app, ~2700+ files) — a large, real production monorepo covering marketing site, authenticated app (documents, contracts, board governance, estate intelligence, real estate deals, KYC, wallet, Connect marketplace, admin), a DSS signing backend, and more.
- No Figma file or link was provided.
- No slide deck was provided.
- Key files read to build this system:
  - `lib/brand.ts` — canonical brand constants (name, tagline, legacy name, colors)
  - `app/vasesign-tokens.css`, `styles/vasesign-premium-theme.css`, `design/tokens/vasesign-tokens.json` — three independent token sources that all agree on navy + star-gold (used as ground truth)
  - `app/globals.css`, `tailwind.config.ts` — Tailwind/shadcn integration layer
  - `app/layout.tsx` — font loading (Fraunces, Plus Jakarta Sans, Inter, Playfair Display)
  - `components/ui/*` — shadcn/Radix component primitives in use across the app
  - `components/home/*` — marketing site (navbar, hero, footer)
  - `components/dashboard/*`, `components/documents/*` — authenticated app screens
  - `public/favicon.svg` — the only real brand mark found in the codebase

Two other stylesheets exist in the codebase but were intentionally **not** used as the basis for this system: `styles/starsign.css` (blue/violet "signature blue" + "stellar violet" palette) and `app/starsign-theme.css` ("Option B" gold + deep purple theme). Both are older/parallel design explorations superseded by the VaseSign navy+gold system that ships in `app/vasesign-tokens.css` and is layered last in `app/layout.tsx`.

## Brand assets (official)

Source: `uploads/vasesign-brand-assets/` (see that folder's own `README-integration.md` and `design-philosophy.md`).

- **Mark:** a vase drawn as one continuous calligraphic stroke, finished with a signature-flourish underline and a four-point star (a nod to the StarSign heritage name). Two detail levels ship — `vasesign-icon.svg` (full detail) and `vasesign-icon-small.svg` (simplified, legible at ≤48px).
- **Lockups:** `vasesign-logo-dark.svg` (white + gold wordmark, for dark surfaces — used throughout this system's dark-canvas default) and `vasesign-logo-light.svg` (navy + gold wordmark, for light/print surfaces).
- **Favicons/app icons:** full favicon set (`favicon.ico`, 16/32px PNGs, apple-touch-icon, Android Chrome 192/512) plus `site.webmanifest`, all copied into `assets/`.
- **Palette (exact, from the brand kit):** Ink Navy deep `#0A1230` / light `#16224F`, Signature Gold `#C9A24B`, Gold Highlight `#EED9A0`, Wordmark Navy `#101A3F`, Slate `#8B93AD` — exposed as `--brand-*` aliases in `tokens/colors.css`, extremely close to (and layered alongside) the ink/gold primitives already inferred from the codebase.
- **Wordmark typeface:** Outfit Bold, shipped as outlined SVG paths (no font dependency for the lockup itself) — added as `--font-wordmark` in `tokens/typography.css` for any *new* live-text lockups. Body/UI copy still uses Plus Jakarta Sans/Inter per the actual product codebase.
- **Tagline:** the brand kit's tagline is **"Sign with certainty"** — this replaces "Sign. Verify. Trust." (the tagline inferred earlier from `lib/brand.ts`) wherever the lockup itself is shown; `lib/brand.ts`'s tagline may still be current in-app microcopy the user hasn't updated yet, so both are noted here.
- **Design philosophy ("Vessel & Verdict"):** trust as a container, a signature as the moment it's sealed — one unbroken calligraphic line (echoing cryptographic integrity/no tampering), ceremonial negative space, binary ink+gold palette, a single star at the flourish's optical counterweight, and “redraw don't shrink” simplification at small sizes.

## Components

Core UI primitives, authored fresh (the codebase's own primitives are shadcn/Radix wrappers not directly portable) but matched to VaseSign's exact tokens, radii, and shadows:

- **Button** — primary (gold gradient) / secondary (outline) / ghost / destructive, 3 sizes
- **Card** — base surface, hairline border, card/raised elevation
- **StatusBadge** — signed / pending / rejected / draft / info pill with dot
- **Input** — labeled text field with hint/error states
- **StatCard** — dashboard metric tile (label, serif value, trend delta)
- **DocRow** — document list row (icon, name, meta, trailing status)

### Intentional additions
None of the above are inventions beyond what the source needs — they map directly to patterns seen repeatedly in `components/dashboard/`, `components/documents/`, and `components/ui/` (stat cards, document tables, badges, forms). No Toast/Tabs/Dialog/etc. were added since no concrete UI kit screen in this system currently needs them.

## UI Kit

- **`ui_kits/vasesign-app/`** — a single click-through recreation covering: marketing homepage (navbar + hero + stats + footer), login, dashboard (stat cards + recent documents), documents list, and a signing-ceremony screen. Built from `components/home/hero-section.tsx`, `components/home/navbar.tsx`, `components/dashboard/stat-cards.tsx`, and `components/documents/documents-table.tsx`.

## Index

- `styles.css` — root stylesheet, imports everything below
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `fonts.css`, `base.css`
- `guidelines/` — 16 foundation specimen cards (Colors, Type, Spacing, Brand groups)
- `components/core/` — Button, Card, StatusBadge, Input, StatCard, DocRow (+ `.d.ts`, `.prompt.md`, `.card.html` each)
- `ui_kits/vasesign-app/` — the click-through product recreation
- `assets/` — `favicon.svg` (only real brand asset found)
- `SKILL.md` — Claude Code–compatible skill wrapper for this system

---

## Content fundamentals

**Voice:** Direct, plain-language, confident but not hyped. Sentences read like a knowledgeable colleague explaining a workflow, not marketing copy reaching for excitement. Long compound sentences are common in body copy (e.g. hero subhead strings together ECTA-awareness, POPIA alignment, AI review, and trust services in one flowing sentence) rather than short punchy fragments.

**Person:** Third person for the product ("VaseSign helps South African businesses…"), second person in UI/instructional copy ("Sign in to VaseSign", "Choose how VaseSign looks for you"). Rarely first person plural ("we"); the brand mostly lets the product name carry the sentence.

**Casing:** Sentence case throughout — headings, buttons, nav labels ("Start signing", "Explore Trust Center", "Sign up on this page"). No ALL-CAPS except small overline/label microcopy (uppercase + letter-spacing), which is a typographic device, not a tone choice.

**Local specificity:** Copy leans hard into South African context and regulatory literacy — ECTA (Electronic Communications and Transactions Act), POPIA, LPC, PPRA, jurisdiction packs — used precisely and with care (`BRAND_SAFE_COPY` in `lib/brand.ts` explicitly avoids overclaiming legal/compliance guarantees: "legal effect depends on applicable law, configuration and facts").

**Honesty over hype:** The brand actively hedges claims it can't fully back — e.g. "VaseSign does not claim QTSP or accredited TSA status unless separately verified," "Advanced or qualified electronic signature capabilities may depend on external trust service providers." This is a defining trait: confident about what it does, precise/legalistic about what it doesn't claim.

**Emoji:** Not used in body copy or navigation. A single ✦ star glyph appears once as a decorative bullet in a pill badge ("✦ Sign For Free. Forever."), echoing the brand's star motif — not a general emoji habit.

**Numbers/proof:** Stats are specific and rounded to a clean unit, not cherry-picked precision — "50,000+", "2,400+", "61+", "< 30s". Used sparingly (one stat row), not scattered as decoration.

**Taglines in rotation:** "Sign. Verify. Trust." (primary, three-beat imperative) and "Digital signing, verification, and trust workflows for serious business." (longer descriptive alt).

---

## Visual foundations

**Palette:** Deep navy ink (`#0B1220` canvas → `#070C18` sunken) as the primary surface, with a warm **star gold** (`#C8A45C`, hover `#D4B270`) as the singular accent — used for CTAs, focus rings, active nav states, and small decorative glows. No blue or purple in the current system (those belong to the superseded legacy themes). A parallel light "ivory" theme (`#FAFAF7` canvas, same gold accent, darker text) exists for print/light contexts. Semantic colors are muted, not saturated: success `#3FB68B` (soft green, not neon), warning `#E0A458` (warm amber, same hue family as gold), danger `#D9534F` (brick red), info `#6B8AFB` (soft periwinkle) — each has a "soft" near-black tint variant for chip/badge backgrounds on dark surfaces.

**Type:** Two-family system. **Fraunces** (serif, variable optical size) for display/hero moments and headings — set at low weight (300–600) with tight/negative letter-spacing for an editorial, confident feel. **Plus Jakarta Sans** (with Inter as fallback) for all UI, body copy, and labels. **JetBrains Mono** for references, timestamps, evidence hashes, and small uppercase overline labels. The serif is used sparingly — mainly hero headlines and stat-card numbers — everything else is sans.

**Spacing & layout:** 4px base unit (4/8/12/16/20/24/32/40/48/64/80/96px named scale). Sidebar-driven app layout: fixed 248px sidebar + 64px topbar, 960px max content width, 32px content padding (16px on mobile). Marketing pages use a wider 1200px container.

**Backgrounds:** No photography, no illustration, no repeating patterns. The signature background treatment is a near-black navy canvas with a **subtle SVG fractal-noise overlay** (`mix-blend-mode: overlay`, ~0.6 opacity) for tactile depth, plus soft, very-low-opacity gold radial glows (3–5% opacity, 100–120px blur) positioned off-canvas for ambient warmth — never a strong gradient background. No full-bleed hero imagery; the marketing hero is text + stats over the noise/glow canvas.

**Gradients:** Used narrowly and deliberately — only on the gold accent itself (a subtle 180° light-to-dark gold gradient on primary buttons and lockup marks) and on the ambient background glows described above. Never on large surfaces, never blue-to-purple (that's the legacy theme).

**Animation:** Minimal and functional, never decorative-heavy. Easing is a smooth ease-out cubic-bezier (`0.2, 0.8, 0.2, 1`); durations run 80ms (instant/press) → 600ms (hero entrance). No spring/bounce easing, no infinite decorative loops beyond a very subtle twinkle on the legacy hero (not carried into this system's default cards).

**Hover states:** Buttons brighten (`filter: brightness(1.08)`) rather than darken — consistent with a dark-canvas system where lightening reads as "activated." Nav links and secondary buttons get a soft background tint (`accent-soft`, ~8–10% opacity gold) rather than a color change.

**Press states:** Primary buttons translate down 1px with a flattened inset shadow — a tactile "pressed" cue, not a scale/shrink effect.

**Borders:** Hairline borders are the default separator — `rgba(255,255,255,0.06)` on dark surfaces, `#ECE9DF` on light. A stronger `border-strong` (`rgba(255,255,255,0.12)` / `#D8D3C4`) is reserved for inputs and interactive-element outlines.

**Shadows:** Two-tier system — `shadow-card` (subtle: 1px hairline shadow + 8px/24px soft blur) for resting cards, `shadow-raised` (4px/16px + 16px/48px) for modals/popovers/elevated cards. Both cards additionally carry an `inset 0 1px 0` highlight at the top edge for a subtle "lit from above" bevel. A dedicated `shadow-glow-gold` (a soft 4px gold ring) marks focus states and active accents — never a hard drop shadow in the brand color.

**Corner radii:** A clear small→large scale: 4px (xs, chips) → 6px (sm) → 10px (md, buttons/inputs) → 14px (lg, cards — the most common card radius) → 20px (xl) → 28px (2xl) → full pill (999px, badges/nav pills). Nothing is sharp-cornered; nothing goes past 28px except full pills.

**Cards:** 14px radius, 1px hairline border, dark surface one step lighter than canvas (`#111A2E` on `#0B1220`), two-shadow system above, 24px internal padding (20px on mobile). No colored left-border accent strip anywhere in the source — status is communicated via a small dot + pill badge instead.

**Transparency & blur:** Used specifically for navigation chrome (sticky navbar/topbar at `rgba(…, 0.7–0.85)` + `backdrop-filter: blur(16–24px)`) and modal overlays (`rgba(13,8,33,0.85)` + blur) — i.e. blur marks "floating above content," not a general aesthetic layered everywhere.

**Imagery color vibe:** No real product photography or illustration was found in the source (only a generic placeholder image in the marketing hero mock and a stock "placeholder-logo" SVG wordmark used by the underlying shadcn template — not a VaseSign asset). If/when real imagery is supplied, the existing dark-navy + warm-gold system suggests it should skew warm-neutral, not cool/blue, to stay consistent with the accent.

---

## Iconography

- **Library:** [Lucide](https://lucide.dev) (`lucide-react` in `package.json`), used as inline stroke icons throughout the app (navbar, stat cards, document rows, dropdown menus). Consistent 1.5–2px stroke weight, no fill.
- **No custom icon font or SVG sprite sheet** was found in the codebase — icons are imported individually per-component from the `lucide-react` package.
- **This design system:** links Lucide from CDN (`unpkg.com/lucide`) in the UI kit rather than re-hosting the whole set, since no local icon assets exist to copy.
- **Emoji:** not used as icons anywhere in the product.
- **Unicode glyphs:** a small number of hand-picked Unicode glyphs stand in for icons in specific spots — a ✦ star in one marketing badge, ▲/▼ trend arrows on stat deltas, an ⎘ document glyph on doc-row thumbnails in this system's `DocRow` component (placeholder pending a real Lucide `FileText` icon in consuming projects).
- **Brand mark:** superseded — see "Brand assets (official)" above. The codebase's own `public/favicon.svg` (a simple gold star burst) and `public/placeholder-logo.svg` (a generic v0/shadcn stock wordmark, never a real VaseSign asset) are no longer used now that the official "Vessel & Verdict" mark has been supplied.

## Fonts — substitution flag

**No local font binaries (.woff2/.ttf) exist in the attached codebase.** The source app loads Fraunces, Plus Jakarta Sans, Inter, and Playfair Display via `next/font/google` at build time — there are no static files to copy. `tokens/fonts.css` in this system pulls the same three families (Fraunces, Plus Jakarta Sans, JetBrains Mono) directly from the Google Fonts CDN so the system works standalone.

**Update:** the official brand kit confirms the wordmark itself uses **Outfit Bold**, shipped pre-outlined in the logo SVGs (no font file needed to reproduce the lockup as-is) — also added to `tokens/fonts.css`/`--font-wordmark` for any new live-text lockup. The brand kit suggests Outfit (headings) + Work Sans or Inter (body) as a UI pairing, which differs from the product codebase's actual Fraunces+Plus Jakarta Sans — for now this system keeps the codebase's product fonts for in-app UI (since that's what actually ships) and reserves Outfit for brand/logo contexts. Flag if you'd like the whole system to move to Outfit + Work Sans instead.
