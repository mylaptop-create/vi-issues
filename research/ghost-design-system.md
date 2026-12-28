# Ghost Admin design system — read from source

Verified **Mon 28 Dec 2026** against `tryghost/ghost`, branch `main`, tree SHA `9d08eef4b21182f9b7fbfd75eb98a2151222dacc`
(`https://api.github.com/repos/tryghost/ghost/git/trees/main?recursive=1`, `truncated: false`).

## 0. Provenance, and why the paths you were given are wrong

`ghost/admin/app/styles/` **does not exist on `main` any more**. The admin was moved into a
monorepo (`clients/`) and its visual language was extracted into a package, **Shade**
(`clients/shade`). The design system is therefore:

| What | Where |
| --- | --- |
| Raw palette, type scale, radii, shadows, breakpoints, motion | `clients/shade/tailwind.theme.css` |
| Semantic (light + dark) tokens | `clients/shade/theme-variables.css` |
| Base layer, `.shade` root, `.section-heading`, `.shade-row` (list-row chrome) | `clients/shade/styles.css` |
| Reset scoped to `.shade` | `clients/shade/preflight.css` |
| **Admin's** document root (10px rem, Inter features, opsz) | `clients/admin/src/index.css` |
| **Admin's** legacy element defaults (h1–h6, `a`, `code`, forms) | `clients/admin/src/element-styles.css` |
| Fonts | `clients/admin/src/assets/fonts/inter-admin/fonts.css` |
| Components (buttons, cards, inputs, rows, badges…) | `clients/shade/src/components/**` |
| Layout shell (content width, gutters, page padding) | `clients/admin/src/layout/admin-layout.tsx` |

Fetch failures recorded, not worked around with guesses:

- `https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/admin/app/styles/variables.css` → **404 Not Found**
- `https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/admin/app/styles/app.css` → **404 Not Found**
- `https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/admin/app/styles/typography.css` → **404 Not Found**
- `https://api.github.com/repos/tryghost/ghost/contents/ghost/admin/app/styles?ref=main` → **404** `{"message":"Not Found"}`

Everything below comes from the files in the table above. Raw URLs are absolute and cited per section.

---

## 1. The single most important number: `1rem = 10px`

`clients/admin/src/index.css`:

```css
html {
  font-size: 62.5%;   /* ← 1rem = 10px */
  line-height: 1.65;
  letter-spacing: 0.01em;
}
```

Raw: `https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/admin/src/index.css`

Comment in the same file: *"Document root. Shade's spacing and type tokens assume a 10px rem."*
Every `rem` value below is converted to px on that basis. If you paste Ghost tokens into a page
with a 16px root, **everything is 60% too big**.

Second root rule, in `clients/shade/styles.css`:

```css
.shade {
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  letter-spacing: unset;
}
```

So: document 1.65 line-height / +0.01em tracking; the app shell (`.shade`) **resets to 1.5 and
untracked**. Component type does its own tracking. Do not copy `letter-spacing: 0.01em` onto UI text.

---

## 2. Colour

### 2.1 Raw palette

Source: `clients/shade/tailwind.theme.css` lines 20–125.
`https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/tailwind.theme.css`

The grays are **oklch, cool neutral (hue 255, chroma ≤ 0.0032)**, deliberately *not* Ghost's older
warm sand ("so Admin doesn't read brown or dated"). Colour families are Shapeshifter ramps
(TryGhost/shapeshifter `src/styles/tokens.css` @ `53cd116`). Orange and yellow are literal hex.

| Token | Repo value | sRGB (computed) |
| --- | --- | --- |
| `--color-white` | `oklch(100% 0 0)` | `#ffffff` |
| `--color-black` | `oklch(16% 0.002 255)` | `#0d0d0e` |
| `--color-gray-50` | `oklch(99% 0.0004 255)` | `#fbfcfc` |
| `--color-gray-100` | `oklch(97.83% 0.0006 255)` | `#f7f8f8` |
| `--color-gray-200` | `oklch(94.47% 0.0009 255)` | `#eceded` |
| `--color-gray-300` | `oklch(90.78% 0.0012 255)` | `#e0e0e1` |
| `--color-gray-400` | `oklch(86.68% 0.0015 255)` | `#d2d3d4` |
| `--color-gray-500` | `oklch(77.55% 0.0022 255)` | `#b5b6b7` |
| `--color-gray-600` | `oklch(70.33% 0.0027 255)` | `#9e9fa1` |
| `--color-gray-700` | `oklch(62.98% 0.0032 255)` | `#88898b` |
| `--color-gray-800` | `oklch(52.97% 0.003 255)` | `#6a6c6d` |
| `--color-gray-900` | `oklch(36.77% 0.0022 255)` | `#3e3f40` |
| `--color-gray-950` | `oklch(25.95% 0.0018 255)` | `#232425` |
| `--color-red-500/600/700` | `oklch(.685/.58/.475  .2/.2/.17  28)` | `#fd5b4e` / `#d7352d` / `#a7211d` |
| `--color-green-400/500/600/700` | `oklch(.78/.685/.58/.475  .1312/.16/.16/.136  158)` | `#64d197` / `#01b672` / `#009554` / `#00723d` |
| `--color-blue-300/400/500/700` | `oklch(.865/.78/.685/.475  .09/.1476/.18/.153  230)` | `#93deff` / `#28c7ff` / `#00aaf2` / `#0068a0` |
| `--color-purple-600/700` | `oklch(.58/.475  .18/.153  280)` | `#6967e1` / `#4f4caf` |
| `--color-pink-500/600` | `oklch(.685/.58  .18  355)` | `#eb629f` / `#c64080` |
| `--color-orange-500` | `#f5723a` | `#f5723a` |
| `--color-yellow-400/700` | `#f6dc2f` / `#7d6006` | same |
| `--color-ghostaccent` | `var(--accent-color, #ff0095)` | `#ff0095` fallback |

**The hex column is my sRGB conversion of the oklch strings** (OKLab → linear sRGB → sRGB, ±1 per
channel). The repo stores oklch; if you can, ship the oklch values and let the browser gamut-map.

### 2.2 Semantic colour — light

Source: `clients/shade/theme-variables.css` lines 4–206.
`https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/theme-variables.css`

| Role | Token | Resolves to (light) | sRGB |
| --- | --- | --- | --- |
| Page canvas | `--background` | `--color-white` | `#ffffff` |
| Primary text | `--foreground`, `--text-primary` | `--color-black` | `#0d0d0e` |
| Secondary text | `--text-secondary`, `--muted-foreground` | `--color-gray-700` | `#88898b` |
| Tertiary / decorative text | `--text-tertiary` | `--color-gray-400` | `#d2d3d4` |
| Muted surface | `--muted`, `--accent` | `--color-gray-100` | `#f7f8f8` |
| Secondary surface / control fill | `--secondary` | `--color-gray-200` | `#eceded` |
| Card / panel | `--card`, `--surface-panel` | white | `#ffffff` |
| Elevated surface | `--surface-elevated` | white | `#ffffff` |
| Menu-on-elevated surface | `--surface-elevated-2` | white (light) | `#ffffff` |
| Popover | `--popover` | white | `#ffffff` |
| Hairline (cards, dividers) | `--border-default` | `color-mix(gray-200, gray-300)` | ≈ `#e6e7e7` |
| Subtle hairline | `--border-subtle` | `--color-gray-200` | `#eceded` |
| Floating-surface border | `--border` | `--color-gray-200` | `#eceded` |
| Strong border | `--border-strong` | `--color-gray-500` | `#b5b6b7` |
| Control border (outline button) | `--control-border` | `color-mix(gray-200, gray-300)` | ≈ `#e6e7e7` |
| Field border (inputs) | `--field-border` | `--color-gray-400` | `#d2d3d4` |
| **Primary / brand action** | `--primary` | `--color-black` | `#0d0d0e` |
| Primary text on it | `--primary-foreground` | white | `#ffffff` |
| Accent action (purple) | `--action-accent` | purple-600 | `#6967e1` |
| Accent hover | `--action-accent-hover` | purple-700 | `#4f4caf` |
| Destructive | `--destructive`, `--state-danger` | red-600 | `#d7352d` |
| Info / success / warning | `--state-info` / `--state-success` / `--state-warning` | blue-700 / green-700 / yellow-700 | `#0068a0` / `#00723d` / `#7d6006` |
| Publish celebration | `--publish-accent` | green-600 | `#009554` |
| Focus ring | `--focus-ring`, `--ring` | gray-600 | `#9e9fa1` |
| Row hover | `--table-row-hover` | `oklch(98.3% 0.0005 255)` | `#f9f9fa` |
| Row selected | `--table-row-selected` | blue-50 | `#f4fbff` |
| Ghost button hover | `--button-ghost-hover` | `color-mix(gray-700 10%, transparent)` | 10% #88898b |
| Tab active / secondary button fill | `--tab-active` | `color-mix(gray-700 10%, transparent)` | 10% #88898b |
| Modal backdrop | `--modal-backdrop` | `oklch(50% 0.003 255 / .2)` | ~20% grey veil |
| Sidebar surface | `--sidebar-background` | gray-50 | `#fbfcfc` |
| Sidebar active row | `--sidebar-accent` | gray-200 | `#eceded` |

### 2.3 Semantic colour — dark

Same file, `.dark` block (lines 240–386).

| Role | Card | sRGB |
| --- | --- | --- |
| Page canvas | `--background` = `oklch(0.178 0.002 255)` | `#111112` |
| `--color-black` (redefined) | `oklch(20.38% 0.002 255)` | `#161718` |
| Sidebar / elevated | `oklch(0.204 0.002 255)` | `#161718` |
| Elevation 2 (menus) | `oklch(0.235 0.002 255)` | `#1d1e1f` |
| Primary text | gray-200 | `#eceded` |
| Secondary text | gray-400 | `#d2d3d4` |
| Tertiary | gray-500 | `#b5b6b7` |
| Muted text (the one actually used as `text-muted-foreground`) | gray-600 | `#9e9fa1` |
| Border (floating surfaces) | `color-mix(gray-900 50%, transparent)` | 50% `#3e3f40` |
| Border default | gray-950 | `#232425` |
| Border strong | gray-700 | `#88898b` |
| Field border | gray-900 | `#3e3f40` |
| Primary (buttons) | gray-200 | `#eceded` |
| Primary foreground | `--color-black` | `#161718` |
| Destructive | red-500 | `#fd5b4e` |
| Info / success / warning | blue-400 / green-400 / yellow-400 | `#28c7ff` / `#64d197` / `#f6dc2f` |
| Focus ring | gray-900 | `#3e3f40` |

Dark shadows are re-declared stronger (lines 406–423), overriding `--tw-shadow` per `.shadow-*`
class — e.g. `.dark .shadow-md { 0 6px 12px -2px rgb(0 0 0/.25), 0 3px 6px -3px rgb(0 0 0/.25) }`.

### 2.4 Contrast — measured (this matters for an editorial page)

Computed from the hexes above (Atkinson/L, WCAG 2.x ratio):

| Pair | Ratio | Verdict |
| --- | --- | --- |
| `--text-primary` #0d0d0e on white | **19.4:1** | excellent |
| gray-900 #3e3f40 on white | **10.6:1** | excellent |
| gray-800 #6a6c6d on white | **5.3:1** | AA body |
| `--text-secondary` gray-700 #88898b on white | **3.5:1** | **fails AA for body text**; OK for ≥18px/600 or uppercase micro-labels |
| `--text-tertiary` gray-400 #d2d3d4 on white | **1.5:1** | decorative only |
| `--focus-ring` gray-600 #9e9fa1 on white | 2.65:1 | visible as a 1–2px ring, not as text |
| `--state-success` green-700 #00723d on white | 6.0:1 | AA |
| `--state-danger` red-600 #d7352d on white | 4.7:1 | AA |
| `--action-accent` purple-600 #6967e1 on white | 4.5:1 | AA (just) |
| dark secondary gray-600 on #111112 | 7.1:1 | AA |
| dark destructive red-500 on #111112 | 6.1:1 | AA |

Ghost itself uses `#88898b` for secondary UI text at 12–13px. For long-form prose on a request page,
use `--text-primary` or gray-900 — Ghost's *own* body text does exactly that (`element-styles.css`:
`body { color: var(--color-gray-900); font-size: 1.4rem }`).

---

## 3. Typography

### 3.1 Stacks and features

`clients/shade/tailwind.theme.css` lines 126–148:

```css
--font-sans: Inter, -apple-system, BlinkMacSystemFont, avenir next, avenir, helvetica neue,
             helvetica, ubuntu, roboto, noto, segoe ui, arial, sans-serif;
--font-serif: Georgia, serif;
--font-mono: Consolas, Liberation Mono, Menlo, Courier, monospace;
--font-body: var(--font-sans);
--font-heading: var(--font-sans);   /* headings are the same sans, not a display face */
```

Admin overrides the first family and pins Inter to its 14pt *text* design
(`clients/admin/src/index.css` lines 185–197):

```css
--font-sans: 'Inter Admin', Inter, -apple-system, … ;
--font-feature-settings: 'zero' 1, 'ss01' 1;                       /* slashed zero, single-storey a */
--heading-font-feature-settings: 'dlig', 'zero', 'ss01', 'cv05';   /* headings gain dlig + cv05 */
font-optical-sizing: none;
font-variation-settings: 'opsz' 14;
```

Applied only to semantic headings (`h1…h6`) and to the `.heading-font-features` class.
The editor opts back into optical sizing (`.editor-optical-sizing { font-optical-sizing: auto;
font-variation-settings: normal }`) — i.e. **UI is pinned to opsz 14, reading surfaces are not.**

Font files: `InterVariable.woff2` + italic, `font-weight: 100 900`, `font-display: swap`,
registered **both** as `'Inter Admin'` and `'Inter'`
(`clients/admin/src/assets/fonts/inter-admin/fonts.css`).

Section headings add their own variation axis (`clients/shade/styles.css` lines 38–47):

```css
.section-heading { font-size: var(--text-section-heading); font-weight: 500;
  letter-spacing: -0.01em; line-height: 1.35;
  font-variation-settings: 'opsz' 28, 'wght' 500;
  font-feature-settings: 'dlig','zero','ss01','ss02','cv10','cv06'; }
```

Non-heading UI text is `'zero' 1, 'ss01' 1` only. Table figures use `tabular-nums`
(`PageHeaderCount`, sidebar shortcuts).

### 3.2 Size ramp

`--text-*` (tailwind.theme.css lines 189–213), px at 10px rem:

| Token | rem | px | Default line-height |
| --- | --- | --- | --- |
| `--text-2xs` | 1.0 | **10** | inherit |
| `--text-xs` | 1.1 | **11** | inherit |
| `--text-sm` | 1.2 | **12** | inherit |
| `--text-base` / `--text-control` | 1.3 | **13** | inherit (`.shade` = 1.5) |
| `--text-md` | 1.4 | **14** | inherit |
| `--text-control-lg` / `--text-field` | 1.4 | **14** | inherit |
| `--text-lg` | 1.5 | **15** | inherit |
| `--text-xl` | 1.7 | **17** | inherit |
| `--text-2xl` | 2.2 | **22** | inherit |
| `--text-3xl` | 2.8 | **28** | inherit |
| `--text-4xl` | 3.2 | **32** | inherit |
| `--text-5xl` | 4.0 | **40** | 1.15 |
| `--text-6xl` | 5.8 | 58 | 1 |
| `--text-7xl` | 7.0 | 70 | 1 |
| `--text-8xl` | 9.6 | 96 | 1 |
| `--text-9xl` | 12.8 | 128 | 1 |
| `--text-section-heading` | 1.6 | **16** | 1.35 |
| `--text-section-heading-lg` | 2.1 | **21** | — |

Line-height tokens: `none 1`, `snug 1.375`, `normal 1.5`, `relaxed 1.625`, `loose 2`,
`base 1.5em`, `tight 1.35em`, `tighter 1.25em`, `supertight 1.1em`.
Weight tokens: `--font-weight-title: 540`, `--font-weight-settings-heading: 540`;
everything else uses Tailwind's 400/500/600/700. Shade's `Text` maps
`regular 400 / medium 500 / semibold 600 / bold 700`.

Tracking tokens: `tightest -0.05em`, `tighter -0.025em`, `tight -0.01em`, `normal 0`,
`wide 0.01em`, `wider 0.025em`, `widest 0.5em`.
`--tracking-section-heading: -0.01em`, `--tracking-settings-heading: -0.01em`.

**Preflight neutralises Tailwind v4's font-size line-heights** (`clients/shade/preflight.css`
lines 1–15: `--text-*--line-height: initial`), so `text-sm` sets *only* size; line-height inherits
(1.5 from `.shade`) unless you set a leading class. This is why Ghost's type looks tight only
where a leading/tracking class is explicit.

### 3.3 Heading hierarchy — as implemented

`clients/shade/src/components/layout/heading.tsx` (all marked deprecated in favour of `Text`, but
this *is* the implemented scale):

| Element | Size | px | Weight | Tracking | Leading |
| --- | --- | --- | --- | --- | --- |
| `H1` | `2xl` | 22 | bold 700 | `tighter` −0.025em | 1.1 |
| `H2` | `xl` | 17 | bold 700 | `tighter` −0.025em | inherit (1.5) |
| `H3` | `lg` | 15 | semibold 600 | `tight` −0.01em | inherit |
| `H4` | `md` | 14 | semibold 600 | `tight` −0.01em | inherit |
| `HTable` (meta label) | `sm` | 12 | medium 500 | `wide` + uppercase | inherit |

Legacy element defaults still used by Settings/old screens
(`clients/admin/src/element-styles.css` lines 45–97), body = 14px:

| | px | tracking | leading |
| --- | --- | --- | --- |
| h1 | **29** (24 under 500px) | −0.021em (−0.019) | 1.3em |
| h2 | **22** (19 under 500px) | −0.019em | 1.3em |
| h3 | 19 (17 under 500px) | −0.017em | 1.3em |
| h4 | 17 | −0.013em | 1.3em |
| h5, h6 | 15 | −0.009em | 1.3em |

### 3.4 The type recipes that define "Ghost Admin"

All from source, not inferred:

| Use | Spec | File |
| --- | --- | --- |
| Page-header title (sticky band) | **15px / 600 / letter-spacing 0.1px**, `whitespace-nowrap` | `page-header.tsx` (`PageHeaderTitle`) |
| Large page title (list pages) | `clamp(28px, 4vw−12px, 44px)` / **500** / **−0.03em** / 1.15; earlier `clamp(28px, 2.76vw+6px, 44px)` in Shade standalone | `admin-layout.tsx` `largeTitleClassName`; `shade/styles.css` `--large-title-size` |
| Page-header breadcrumb | 12px, secondary, truncating, `max-w-40` per crumb | `page-header.tsx` |
| Page-header count badge | 13px, `tabular-nums`, secondary | `page-header.tsx` |
| Page-header description / meta | 12px secondary | `page-header.tsx` |
| Section heading (in-page/card) | **16px / 500 / −0.01em / 1.35 / opsz 28** | `shade/styles.css` `.section-heading` |
| Section heading large variant | **21px** | `theme-variables.css` `--text-section-heading-lg` |
| Settings heading | weight **540**, −0.01em | `theme-variables.css`, `.settings-heading` |
| Card title | 600, `leading-none`, −0.01em | `card.tsx` |
| Card description | 12px, muted | `card.tsx` |
| Table column label | **10px / 500 / 0.04em / uppercase / secondary** | `shade/styles.css` `.column-label` |
| Stat label | **13px / 400 / 1** secondary | `shade/styles.css` `.stat-label` |
| Stat value | **32px / 400 / −0.025em / 1 / opsz 36** | `shade/styles.css` `.stat-value` |
| KPI number (component) | 600, `≥2.2rem` (22px), −0.025em, `leading-none` | `metric-value.tsx` |
| Body copy (legacy admin) | 14px, gray-900, `text-rendering: optimizeLegibility` | `element-styles.css` |
| UI default text | 13px, `leading-normal` (1.5) | `styles.css` `.shade` |
| Form label | 13px / **500**, block, black | `label.tsx`, `element-styles.css` |

Note the deliberate inversion: **the page header title (15px) is smaller than the large page title
(28–44px) and both are smaller than an h1 inside prose (29px)**. Ghost expresses hierarchy by
*position and whitespace*, then by 1–3px size steps plus weight, not by display type.

---

## 4. Spacing, radii, shadows, focus, motion, breakpoints

### 4.1 Spacing

`--spacing: 0.4rem` → **one Tailwind step = 4px**, not 8px
(`tailwind.theme.css` line 170).

| utility | px | utility | px |
| --- | --- | --- | --- |
| `1` | 4 | `6` | 24 |
| `1.5` | 6 | `7` | 28 |
| `2` | 8 | `8` | 32 |
| `2.5` | 10 | `9` | 36 |
| `3` | 12 | `10` | 40 |
| `4` | 16 | `12` | 48 |
| `5` | 20 | `16` | 64 |

Semantic gap scale used by `Stack` / `Inline` / `Grid` (`components/primitives/types.ts`):

| step | xs | sm | md | lg | xl | 2xl |
| --- | --- | --- | --- | --- | --- | --- |
| gap | 4 | 8 | 12 | 20 | 24 | 32 |
| padding | p-1 4 | p-2 8 | p-3 12 | p-5 20 | p-6 24 | p-8 32 |

Buttons, inputs and rows use only 4/6/8/12/16/20/24/28.

### 4.2 Radii

`tailwind.theme.css` lines 226–247:

| Token | rem | px | Used for |
| --- | --- | --- | --- |
| `--radius-xs` | 0.3 | **3** | badges (rounded shape), kbd, checkbox, menu items (flag off) |
| `--radius-sm` | 0.4 | **4** | `--radius-field` (inputs), links |
| `--radius-md` | 0.6 | **6** | control-sm, list-row hover fill |
| `--radius-lg` | 0.8 | **8** | `--radius-control` **and `--radius-card`** with admin7 on; `--radius-surface` |
| `--radius-xl` | 1.2 | **12** | `--radius-card` with admin7 off |
| `--radius-2xl` | 1.6 | 16 | |
| `--radius-3xl` | 2.4 | 24 | |
| `--radius-full` | — | 9999 | `--radius-badge`, `--radius-pill`, badges & buttons default |
| `--radius-menu` | — | `calc(8px + 2px)` = **10** | dropdown/select/popover surface |
| `--radius-menu-item` | — | **8** | menu rows |
| `--radius-trend-badge` | — | **8** | trend pills |
| `--radius-field` | — | **4** | every text-entry field |
| `--input-group-radius` | — | **9** | input groups |

The `.shade` scope (styles in `theme-variables.css` lines 427–432) redefines these to the rounder
set above; the *base* defaults (`--radius-control: radius-md` = 6, `--radius-card: radius-xl` = 12)
apply when `admin7Design` is **off**. Docs state it plainly: *"`Card` and `SettingGroup` round their
corners with `--radius-card`. With `admin7Design` on, it's 8px."*

Default `controlShape` is **`pill`** (`ShadeProvider` / `ShadeContext`, `controlShape ?? 'pill'`),
and Admin mounts `<ShadeApp>` without overriding it (`clients/admin/src/app-root.tsx`) — so
**buttons, badges and button-shaped selects are `rounded-full` in Ghost Admin**; `rounded` shapes
(8px) are the opt-in alternative.

### 4.3 Shadows

`tailwind.theme.css` lines 148–169, verbatim:

```css
--shadow:    0 0 1px rgba(0,0,0,.05), 0 5px 18px rgba(0,0,0,.08);
--shadow-xs: 0 0 1px rgba(0,0,0,.04), 0 1px 3px rgba(0,0,0,.03), 0 8px 10px -12px rgba(0,0,0,.1);
--shadow-sm: 0 0 1px rgba(0,0,0,.12), 0 1px 6px rgba(0,0,0,.03), 0 8px 10px -8px rgba(0,0,0,.1);
--shadow-md: 0 0 1px rgba(0,0,0,.12), 0 1px 6px rgba(0,0,0,.03), 0 8px 10px -8px rgba(0,0,0,.05),
             0px 24px 37px -21px rgba(0,0,0,.05);
--shadow-lg: 0 0 7px rgba(0,0,0,.08), 0 2.1px 2.2px -5px rgba(0,0,0,.011), … 0 76px 80px -5px rgba(0,0,0,.04);
--shadow-xl: 0 2.8px 2.2px rgba(0,0,0,.02), … 0 100px 80px rgba(0,0,0,.07);
--shadow-inner: inset 0 0 4px 0 rgb(0 0 0 / .08);
--shadow-none: 0 0 #0000;
```

Control shadows (theme-variables.css 189–196) — this is how Ghost draws a "outline" button without
a border:

```css
--control-outline-shadow:   lch(0 0 0 / .14) 0 0 0 .5px, lch(0 0 0 / .02) 0 3px 6px -2px,
                            lch(0 0 0 / .04) 0 1px 1px 0;
--control-pressed-shadow:   lch(0 0 0 / .07) 0px 1px 2px 0px inset;
```

Elevation vocabulary is *tiny*: cards rest with **no** shadow and `hover:shadow-xs`;
menus use `shadow-md`; dialogs `shadow-lg`; the floating glass sidebar its own layered shadow.
Nothing in Admin uses a large soft drop shadow.

Glass surface tokens exist for the floating sidebar only: `--surface-glass`
`oklch(97.83% .0006 255 / .5)`, `--border-glass rgb(255 255 255/.7)`,
`--shadow-glass-floating` / `--shadow-glass-docked`.

### 4.4 Focus

| Element | Recipe | File |
| --- | --- | --- |
| Button / Link / Toggle / icon buttons | `focus-visible:ring-1 focus-visible:ring-focus-ring focus-visible:outline-hidden` | `button-variants.ts`, `link.tsx` |
| Input / textarea / select | focus keydown: `border-focus-ring` + `ring-2 ring-focus-ring/25` (**no** outline) | `input-surface.ts` |
| Invalid field | `aria-[invalid=true]:border-destructive ring-destructive/20` (dark `/40`) | `input-surface.ts` |
| Badge | `focus:ring-2 ring-focus-ring ring-offset-2` | `badge-variants.ts` |
| Sidebar menu button | `focus-visible:ring-2 ring-sidebar-ring` | `sidebar.tsx` |
| Switch | `ring-2 ring-focus-ring ring-offset-2 ring-offset-background` | `switch.tsx` |

Ring colour is `--focus-ring` = gray-600 (light) / gray-900 (dark). **A 2px ring at 2.65:1 is visible
but not AA-compliant as a sole focus indicator** — Ghost relies on it plus the border change on
fields. If you copy this for a public page, keep the border change too.

### 4.5 Motion

`tailwind.theme.css` lines 249–267:

```css
--duration-fast: 150ms;   --duration-base: 250ms;   --duration-slow: 400ms;
--ease-standard: cubic-bezier(0.2, 0, 0, 1);
--ease-emphasized: cubic-bezier(0.16, 1, 0.3, 1);
--animate-fade-in: fadeIn .15s ease;  --animate-fade-out: fadeOut .15s ease;
--animate-modal-in: modalIn .25s ease;   /* translateY(32px) → 0 */
--animate-accordion-down: accordion-down .2s ease-out;
```

Screen transitions (`clients/admin/src/index.css`): page fade 200ms `--ease-standard`, chrome enter
450ms `--ease-emphasized`, sidebar 250ms, spinner fade delayed 500ms, large-title handover tied to
scroll (`animation-timeline: view()`) with a 150ms/450ms opacity fallback. Nav rows animate
`translateX(-24px) → 0, 300ms, cubic-bezier(0.22,1,0.36,1), 18ms stagger`. Menus slide 2 units
(`data-[side=bottom]:slide-in-from-top-2`). Component colour transitions are plain
`transition-colors` = Tailwind's 150ms `cubic-bezier(0.4,0,0.2,1)`.
Every animation block is guarded by `prefers-reduced-motion`.

### 4.6 Breakpoints

px, not rem (`tailwind.theme.css` lines 8–18):

| `sm` | `md` | `sidebar` | `tablet` | `lg` | `sidebarlg` | `xl` | `xxl` | `xxxl` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 480 | 640 | **800** | 860 | 1024 | 1240 | 1320 | 1440 | 1600 |

Admin's own layout switches: content width 1080 → **1280 at `min-[1380px]`**; mobile nav under
`sidebar` (800); page gutter 20 → 40 under `sidebar`; sidebar menu height token 32px;
`--mobile-navbar-height: 64px`.

---

## 5. Component recipes (as coded)

### 5.1 Buttons — `clients/shade/src/components/ui/button-variants.ts`

`https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/button-variants.ts`

Base: `inline-flex items-center justify-center gap-1.5 (6px); text-control (13px); whitespace-nowrap;
transition-colors; focus-visible:ring-1; disabled:opacity-50; [&_svg]:size-4 (16px) stroke 1.5`.

Sizes: `default h 32px, px 10 (overridden to 16 for `default` variant, 12 otherwise), py 8`;
`sm h 28 (h-7) px 12 text 12`; `lg h 44 (h-11) px 32 text 14 semibold`;
`icon 32×32`; `icon-sm 28×28 icons 12`.
Shape: `pill` (`rounded-full`, default via `controlShape`) or `rounded` (8px).

| variant | fill | text | weight | notes |
| --- | --- | --- | --- | --- |
| `default` (primary) | `--primary` black #0d0d0e | white | **600** | hover `bg-primary/90`; disabled = `--control-disabled-surface` + muted text |
| `outline` | transparent | foreground | 500 | **no border**: `shadow-control-outline`; pressed adds `--control-outline-pressed-shadow` + `--button-pressed` |
| `secondary` | `--tab-active` (10% gray-700) | secondary fg | 500 | hover `--secondary` (gray-200); pressed inset shadow |
| `ghost` | transparent | foreground | 500 | hover/active `--button-ghost-hover` = 10% gray-700 |
| `subtle` | transparent | foreground | 500 | hover `--accent` (gray-100) |
| `destructive` | red-600 | white | 500 | hover /90 |
| `destructive-ghost` | transparent | red | 500 | hover red/10 |
| `link` | transparent | primary | 500 | `underline-offset-4 hover:underline`, shape forced `rounded` |
| `dropdown` | transparent + `--control-border` | — | — | trailing chevron `size-4 stroke-2 opacity-50` |

There is **no purple/blue CTA**. The brand action is black-on-white, inverted in dark.

### 5.2 Inputs, selects, textareas — `input-surface.ts`

`https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/input-surface.ts`

- `rounded-field` = **4px**, `border border-field-border` (gray-400 light / gray-900 dark),
  `bg-field-surface` (= white / transparent-dark), `shadow-field: 0 0 #0000` (**no resting shadow**).
- Height `--control-height` **32px**, `px-3` (12), `py-1`, `text-(length:--text-field)` = **14px**.
- Focus: border → `--focus-ring` + `ring-2 /25`. Invalid: destructive border + ring. Disabled:
  `bg-field-disabled-surface` (gray-50) + muted text, opacity stays 100.
- Placeholder `--muted-foreground`. Textarea `line-height: 1.5em; resize: vertical`.
- Select trigger identical, 32px, 14px; `ghost`/`secondary` variants borrow **button** radius
  (`--radius-control`) and 13px text and read as buttons.
- Checkbox: 16×16, `rounded-xs` (3px), `border-border-strong`, checked = `bg-primary`.
  Switch: 28×16 track (`h-4 w-7`), 12px thumb, `data-checked:bg-primary` (dark: green-500).
- `--input-group-radius: 9px`; `--control-height-lg: 40px`.

### 5.3 Cards and panels — `card-variants.ts`, `card.tsx`, `setting-group-variants.ts`

```
outline: rounded-card(8) border border-border-default bg-card, transition-all, hover:shadow-xs
         header p-6 (24) gap-y-1.5 (6); content p-6 pt-0; footer p-6 pt-0
plain:   no border/radius; header border-b py-5; content border-b
ruled:   border-t, headers pt-3 / content pt-5
EmptyCard: same as outline + p-6
SettingGroup (outline): rounded-card, border-default, bg-card, p-5 (20) md:p-7 (28), gap-6 (24)
```

Card title 600/leading-none/tracking-tight; description 12px muted. Cards **rest flat**;
`shadow-sm` only when `highlighted`.

### 5.4 Links — `link.tsx`

`https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/link.tsx`

`text-foreground`, **always underlined**: `underline decoration-border-strong decoration-1
underline-offset-4`; hover thickens the *colour* to `decoration-foreground`; radius `rounded-xs`;
`focus-visible:ring-1`; inherits size/weight from surrounding text.

Contrast with the legacy anchor (`element-styles.css`): `a { color: var(--color-green-600) }`.
So: **modern Shade links are black underlined; legacy admin links are green**. For a public page,
pick one — Ghost's current components pick black-underlined.

### 5.5 List rows and tables

`clients/shade/styles.css` `.shade-row` + `list.tsx` + `table.tsx`.

- Row: `border-b border-border` (hairline, 1px), last row transparent.
- Hover/selected fill is a **positioned pseudo-element**: `inset 0 calc(-4 * --spacing)` = bleeds
  **16px past the row's inline edges**, `border-radius: --radius-md` (6px), colour
  `--table-row-hover` #f9f9fa (dark: #161718). Selected: `--table-row-selected` #f4fbff.
- Adjacent rows drop their shared borders while hovering (no double lines).
- `ListItemActions`: `py-3` (12) `pl-2`, can hide until hover (`md:opacity-0` + group-hover).
- Right-hand rows get `pe-0` and square inner corners (`shade-row-end`).
- Table: `w-full caption-bottom text-base (13)`; head `column-label` **10px/500/0.04em/uppercase**,
  `h-(--control-height)` = 32px tall in normal pages and **44px sticky** under a large title;
  cell `p-2.5` (10px). **No vertical rules between columns**; separation is the hairline row border.
- Empty state: 48px muted circle + icon 16 + title 14/500 + description 12 muted, `max-w-[320px]`, gap 12.

### 5.6 Navigation rows — `sidebar.tsx`, `nav-menu-item.tsx`

`SidebarMenuButton`: `h 32px (--control-height), px-3 (12), gap-2 (8), rounded-control (8px),
text 13px / 500, icons 16px` (nav icons keep Lucide's default 2px stroke; `Button`'s base class is
the one that forces 1.5). Hover `bg-sidebar-accent/70`, active
`bg-sidebar-accent` (gray-200) + accent foreground; sub-items `font-weight 425`, `pl-2`.
Sidebar surface `--sidebar-background` (gray-50 light / #161718 dark), `--sidebar-border` = gray-100.

### 5.7 Badges, pills, indicators — `badge-variants.ts`, `trend-badge.tsx`, `indicator-variants.ts`

| size | height | padding-x | text |
| --- | --- | --- | --- |
| `default` | **18 (h-4.5)** | 6 | **11px** |
| `sm` | 20 | 8 | 12px |
| `md` | 24 | 10 | 12px |

Base: `inline-flex items-center border font-semibold tracking-normal; shape pill (default) or
rounded-xs (3px)`. Variants: `default` black/white; `secondary` gray-200 with **70% opacity text**;
`destructive` red/20 + red; `success` green/20 + green; `warning` `--badge-warning`; `purple`;
`outline` (transparent + `--border`). Trend pill: `h-[22px]`, 11px, radius 8, `state-*/10` fill,
`state-*` text + 12px arrow. Status dot: 8 / 12 / 16px (§`size-2/3/4`), warning uses
`--state-warning-fill` (not the text token — the token comment explains it goes brown).

### 5.8 Popovers, menus, tooltips, dialogs

- Dropdown/Select/Popover content: `bg-surface-elevated-2`, `border border-border/60`
  (dark `/30`), `rounded-menu` (**10px**), `shadow-md`, `p-1`; item `rounded-menu-item` (8px),
  `px-2 py-1.5`, 13px, icon 16, hover/focus `--interactive-hover`. Submenu uses `shadow-lg`.
- Tooltip: `rounded-menu`, `px-3 py-1.5`, **11px**; default `bg-primary text-primary-foreground`
  (dark: popover colours); `white` variant `bg-surface-elevated-2 shadow-md`.
- Dialog: `bg-surface-elevated-2`, `p-6`, `max-w-lg`, `rounded-lg` (8), `shadow-lg`, gap 24,
  backdrop `--modal-backdrop`; modal motion 250ms `ease`.
- Banner: `rounded-lg`(8), `p-3` (md), border + tinted surface for semantic variants, flat colour
  with darker text for the four coloured tones (no outline on coloured ones).

### 5.9 Icons

`Icon` sizes: `sm size-3 (12)`, `md size-4 (16, default)`, `lg size-6 (24)`, `xl size-8 (32)`.
UI line icons are **Lucide at `strokeWidth 1.5`** by default; page-header actions override to
`stroke-2`; `[&_svg]:shrink-0`. Empty-state and row icons are 16.

---

## 6. Layout rules

From `clients/admin/src/layout/admin-layout.tsx` and the page templates:

| Rule | Value |
| --- | --- |
| Content max width | `--content-width: 1080px`, **1280px from `min-[1380px]`** (token `max-w-page` itself is 120rem = 1200px, overridden by Admin) |
| Page gutter | `--page-gutter: 20px`; **40px** from `sidebar` (800px) |
| Page horizontal padding (templates) | `px-4` (16) → `lg:px-6` (24), re-pointed to `--page-gutter` by Admin |
| Sticky header top padding | **28px** (`pt-[28px]`), band `py-5` (20) |
| Header background | `linear-gradient(to bottom, background, background/70, background/70)` + `backdrop-blur-md` |
| Header separator | `border-b 1px --border`, with **32px `padding-bottom`** under a large title; a FilterBar replaces it |
| Gap below header | 24px (`[data-page-header=page-header] ~ * { margin-top: 24px }`) |
| Page body bottom padding | 16 → **32px** at `lg` |
| Stack gaps inside header | `gap="lg"` = 20px |
| Section rhythm | cards `p-6` (24); SettingGroups `p-5`→`p-7` (20→28), `gap-6` (24), groups `gap-y-7` (28); 2-col `gap-x-8 gap-y-6` (32/24) |
| Grids | `Grid` supports 1,2,3,4,5,6,12 columns; settings 2-col only from `md` (640) |
| Hairlines | always `1px` `--border` / `--border-default`; **never** 2px, never coloured except semantic/danger |
| Sidebar | 316px classic (300px token), **269px** floating Admin-7 capsule; mobile nav 64px tall |
| Containers | `prose` 65ch; `3xl` 76.8rem (768px); `7xl` 1320px; page 1200px |
| Large-title space above | `clamp(gutter, …, 100px)`; size `clamp(28px, 4vw−12px, 44px)` |

The whole shell is "one flat page, hairline dividers, black primary action, muted metadata".
There are **no** gradient heroes, no coloured section backgrounds, no decorative borders, and
exactly one shadow level per surface.

---

## 7. Translation guide — applying this to one editorial request page

Constraints of the job: a single page, editorial, one primary action, long-form copy, no app chrome.

### Do

1. **Set the rem basis only if you port tokens.** Either (a) copy Ghost's values and set
   `html{font-size:62.5%}` (then `1.3rem` = 13px), or (b) convert to px and forget rem. Never mix.
2. **Canvas** `#ffffff` (`--background`); **text** `#0d0d0e` (`--text-primary`); **secondary**
   `#88898b` only for labels/meta ≥12px, **never for paragraph copy** (3.5:1). Body copy at
   `#3e3f40` (gray-900, 10.6:1) if you want Ghost's softer-than-black body, or `--text-primary`.
3. **h1**: 28px–44px, weight 500, tracking −0.03em, line-height 1.15 (Ghost's large page title).
   If the request page is a *document*, use Ghost's prose h1: 29px / 700 / −0.021em / 1.3.
4. **h2**: 22px / 700 / −0.025em (Ghost `H2`), or 21px / 500 / −0.01em / 1.35 for a
   "section-heading" feel. Choose one system and hold it.
5. **h3**: 17px / 600 / −0.025em; **h4/label**: 15px / 600 / −0.01em.
6. **Body**: 13px for UI text, **14px for prose** (`element-styles.css`), line-height 1.5–1.65,
   tracking 0 (the admin's +0.01em document tracking must be removed on prose).
7. **Labels/eyebrows**: 10px / 500 / 0.04em / uppercase / secondary — Ghost's `column-label`.
   One per block, not above every paragraph.
8. **Primary action**: solid `#0d0d0e` pill, white 13px/600 text, 32–44px tall, `px 16–32`,
   hover 90% black. Secondary: transparent + `--control-outline-shadow` (a 0.5px hairline *shadow*,
   not a 1px border), 13px/500. Tertiary: ghost (10% gray-700 hover wash).
9. **Fields**: 32 or 40px, 4px radius, 1px `#d2d3d4` border, no inner shadow, 14px text,
   focus = border to `#9e9fa1` + 2px 25% ring; invalid = `#d7352d` border + 20% ring.
10. **Dividers**: 1px `#e6e7e7` / `#eceded`, full width of the content column. Sections separated by
    **space (24/28/32px)**, with a hairline only where Ghost would put one (above a list, below a
    sticky header, between list rows).
11. **Links**: underlined, `decoration` 1px in `--border-strong`, text stays black, offset 4px,
    hover the underline darkens. No colour change, no coloured links.
12. **Cards** (only if the request needs a grouped block): white, 1px `#e6e7e7`, 8px radius,
    24px padding, flat at rest, `shadow-xs` on hover. Nothing else.
13. **Radii**: 4 (fields), 6 (row hover), 8 (cards/controls), 12 (large containers), full (pills).
    Never mix 5/10/16 arbitrarily.
14. **Motion**: 150ms for state changes, 200–250ms for entrances, `cubic-bezier(0.2,0,0,1)`;
    nothing longer than 450ms; honour reduced motion.
15. **Type scale discipline**: 10 → 12 → 13/14 → 17 → 22 → 28/32. Five sizes cover a whole page.

### Don't

- Don't use ghost.org marketing: `InterDisplay`, 5.8rem/3.4rem hero type, `#3eb0ef` blue,
  `#ff247d` pink, `#ffd400` yellow, `#f1f2f3` wash, 140rem containers, `h2 { font-weight: 300;
  opacity: .55 }`. Those are brand-site rules, not admin ones.
- Don't put a gradient, coloured band or illustration behind a section (banners are the only
  sanctioned colour blocks, and they're flat).
- Don't use purple `--action-accent` (#6967e1) as the page's CTA — it is reserved for accent
  actions *inside* the product. The primary action is black.
- Don't add a second shadow level, glow, or hover lift (`hover:-translate-y` appears only on the
  gradient Banner-in-card pattern).
- Don't use `--text-tertiary` (1.5:1) for anything that carries meaning.
- Don't tint `--state-warning` as a fill (it goes brown) — use `--state-warning-surface`/`-fill`.
- Don't use 2px+ borders, rounded > 12px on content blocks, or coloured dividers.
- Don't add `dark:` colour variants when a semantic token exists (Shade's own rule, docs
  `tokens.mdx`): a `dark:` colour usually means the wrong token was picked.
- Don't apply the document's `letter-spacing: 0.01em` to headings; Ghost's heading tracking is
  negative (−0.01 to −0.03em) and the shell resets tracking to 0.

### Where Ghost's admin and ghost.org marketing diverge (verified, don't mix)

| Axis | Admin (Shade) | ghost.org marketing |
| --- | --- | --- |
| Source | `clients/shade/tailwind.theme.css` | `https://ghost.org/css/main.min.082313ffce252c712e796a613773eb6f5cc18e12968db4ba2af64812966d9aad.css` |
| Root size | `html { font-size: 62.5% }` | `html { font-size: 62.5% }` (same) |
| Heading family | single variable `Inter` (`opsz` 14 pinned, `cv05`+`dlig` on headings) | `--font-heading: "InterVariable"` / `"InterDisplay", sans-serif`; body `"InterVariable"` |
| Feature settings | `'zero' 1,'ss01' 1`; headings `+'dlig','cv05'` | `"liga","calt","cv11","cv10","ss03","ss01"` |
| Neutrals | oklch cool grays, `--color-black` #0d0d0e | `--color-base:#15171a`, `--color-darkgrey:#343f44`, `--color-midgrey:#738a94`, `--color-lightgrey:#c5d2d9`, `--color-wash:#f1f2f3` |
| Accents | black primary; purple-600 accent; state ramps | blue `#3eb0ef`, pink `#ff247d`, yellow `#ffd400`, green `#5dcf1f`, lime `#d1ff19`, teal `#009c7e` |
| Type scale | 10–44px UI; 58–128px exist but unused in admin | 1.2rem–12.8rem; h1 **5.8rem/600**, section h2 **3.4rem/600 −0.66px**, lead h2 **2.2rem/300 1.5em −1px opacity .55**, `12.8rem`, `9.6rem`, `7.2rem`, `4.8vw` |
| Tracking | tokens −0.05…+0.5em; headings −0.01…−0.03em | `--tracking-tight:-0.025em`, `--tracking-wide:.025em`, `--tracking-wider:.05em`, `--tracking-widest:.1em` |
| Radii | 3/4/6/8/10/12/16/24/full | 5px, 4px, 2px, 6px, 8px, 12px, 16px, 50% |
| Max width | `--content-width` 1080 → 1280 | 140rem / 128rem |
| Buttons | pill black, 32–44px | 5px-radius small buttons, blue/black variants |
| Shadows | one flat elevation per surface, hairline 0.5px control shadows | mixed `0 2px …` borders + 4–5px radii |
| Motion | 150/250/400ms, `cbez(.2,0,0,1)` | Tailwind defaults `150ms cbez(.4,0,.2,1)` |

---

## 8. One-screen implementation summary

**Setup** — `html{font-size:62.5%}` (1rem=10px) **or** convert everything to px; Inter (variable,
`opsz` 14, `font-feature-settings:'zero' 1,'ss01' 1'`; headings add `'dlig','cv05'`); page
`line-height:1.5`; **no** global letter-spacing on type.

**Tokens**

| Token | Value | px |
| --- | --- | --- |
| Page / card surface | `#ffffff` | — |
| Ink | `#0d0d0e` | — |
| Ink softened (body prose) | `#3e3f40` (gray-900) | — |
| Secondary UI text | `#88898b` (gray-700) | labels/meta only |
| Muted surface | `#f7f8f8` | — |
| Hairline (cards, dividers) | `#e6e7e7` (`--border-default`) | 1px |
| Hairline (floating surfaces) | `#eceded` (`--border`) | 1px |
| Field border | `#d2d3d4` | 1px |
| Primary action | `#0d0d0e` fill / `#ffffff` label | — |
| Accent (in-product only) | `#6967e1` | — |
| Success / info / warning / danger | `#00723d` / `#0068a0` / `#7d6006` / `#d7352d` | — |
| Row hover / selected | `#f9f9fa` / `#f4fbff` | — |
| Dark canvas / elevated / menu | `#111112` / `#161718` / `#1d1e1f` | — |
| Dark ink / secondary | `#eceded` / `#9e9fa1` | — |

**Type**

| Role | Size | Weight | Tracking | Leading |
| --- | --- | --- | --- | --- |
| Page title (large) | 28–44 (`clamp(28px,4vw−12px,44px)`) | 500 | −0.03em | 1.15 |
| Header title (band) | 15 | 600 | +0.1px | 1.5 |
| Prose h1 | 29 | 700 | −0.021em | 1.3 |
| h2 | 22 | 700 | −0.025em | 1.5 |
| Section heading | 16 (21 large) | 500 | −0.01em | 1.35 |
| h3 | 17 | 600 | −0.025em | 1.5 |
| h4 / field label | 14–15 | 600 | −0.01em | 1.5 |
| Body (prose) | 14 | 400 | 0 | 1.5–1.65 |
| UI default | 13 | 400–500 | 0 | 1.5 |
| Meta / description | 12 | 400 | 0 | 1.5 |
| Badge | 11 | 600 | 0 | — |
| Column/eyebrow label | 10 | 500 | +0.04em, uppercase | 1 |

**Geometry** — 4px spacing unit; radii 4 (fields) / 6 (row fill) / 8 (cards, controls, menus 10) /
12 (containers) / full (pills); control height 32 (lg 40; buttons 28/32/44); card padding 24
(groups 20→28); section gaps 24–32; content max 1080→1280 with 20→40px gutters; header pt 28,
py 20, 32px under-title + 1px hairline; body bottom 32.

**Shadows** — cards flat, `hover: 0 0 1px rgba(0,0,0,.04), 0 1px 3px rgba(0,0,0,.03),
0 8px 10px -12px rgba(0,0,0,.1)`; menus `--shadow-md`; dialogs `--shadow-lg`; outline controls use
`0 0 0 .5px rgba(0,0,0,.14)` instead of a border.

**Interaction** — focus: 1px ring `#9e9fa1` on controls, 2px ring `#9e9fa1` @25% + border change on
fields; transitions 150ms state / 200–250ms entrance, `cubic-bezier(0.2,0,0,1)`; honour
`prefers-reduced-motion`.

**Rules** — one black primary action; hairline dividers only; hierarchy from 1–3px size steps +
weight + tracking + space, never decoration; no gradients, glows, coloured bands or extra shadow
levels; links are black and underlined; secondary grey is for labels, not prose.

---

## 9. Citation index

| File | Raw URL |
| --- | --- |
| `clients/shade/tailwind.theme.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/tailwind.theme.css |
| `clients/shade/theme-variables.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/theme-variables.css |
| `clients/shade/styles.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/styles.css |
| `clients/shade/preflight.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/preflight.css |
| `clients/shade/tokens.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/tokens.css |
| `clients/admin/src/index.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/admin/src/index.css |
| `clients/admin/src/element-styles.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/admin/src/element-styles.css |
| `clients/admin/src/app-root.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/admin/src/app-root.tsx |
| `clients/admin/src/assets/fonts/inter-admin/fonts.css` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/admin/src/assets/fonts/inter-admin/fonts.css |
| `clients/admin/src/layout/admin-layout.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/admin/src/layout/admin-layout.tsx |
| `clients/shade/src/components/ui/button-variants.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/button-variants.ts |
| `clients/shade/src/components/ui/button.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/button.tsx |
| `clients/shade/src/components/ui/badge-variants.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/badge-variants.ts |
| `clients/shade/src/components/ui/card-variants.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/card-variants.ts |
| `clients/shade/src/components/ui/card.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/card.tsx |
| `clients/shade/src/components/ui/input-surface.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/input-surface.ts |
| `clients/shade/src/components/ui/input.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/input.tsx |
| `clients/shade/src/components/ui/link.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/link.tsx |
| `clients/shade/src/components/ui/list.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/list.tsx |
| `clients/shade/src/components/ui/table.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/table.tsx |
| `clients/shade/src/components/ui/sidebar.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/sidebar.tsx |
| `clients/shade/src/components/ui/dropdown-menu.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/dropdown-menu.tsx |
| `clients/shade/src/components/ui/dialog.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/dialog.tsx |
| `clients/shade/src/components/ui/tooltip.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/tooltip.tsx |
| `clients/shade/src/components/ui/trend-badge.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/trend-badge.tsx |
| `clients/shade/src/components/ui/indicator-variants.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/indicator-variants.ts |
| `clients/shade/src/components/ui/metric-value.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/metric-value.tsx |
| `clients/shade/src/components/ui/icon.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/ui/icon.ts |
| `clients/shade/src/components/layout/heading.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/layout/heading.tsx |
| `clients/shade/src/components/primitives/text.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/primitives/text.tsx |
| `clients/shade/src/components/primitives/types.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/primitives/types.ts |
| `clients/shade/src/components/patterns/page-header.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/patterns/page-header.tsx |
| `clients/shade/src/components/patterns/setting-group-variants.ts` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/patterns/setting-group-variants.ts |
| `clients/shade/src/components/page-templates/list-page.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/page-templates/list-page.tsx |
| `clients/shade/src/components/page-templates/detail-page.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/components/page-templates/detail-page.tsx |
| `clients/shade/src/providers/shade-provider.tsx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/providers/shade-provider.tsx |
| `clients/shade/src/docs/tokens.mdx` | https://raw.githubusercontent.com/TryGhost/Ghost/main/clients/shade/src/docs/tokens.mdx |
| ghost.org marketing CSS (for the divergence table only) | https://ghost.org/css/main.min.082313ffce252c712e796a613773eb6f5cc18e12968db4ba2af64812966d9aad.css |
