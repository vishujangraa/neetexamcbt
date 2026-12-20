# DESIGN_SYSTEM.md — MOCKS FOR GRACY

> Unified visual specification for **MOCKS FOR GRACY** (`index.html` Hub & Pro CBT Exam Engine, `syllabus.html` 50-Unit Checklist, and exported single-file standalone exams).
> Strictly compatible with `GEMINI.md`: **100% offline-first, zero build tools, zero external CDNs or web fonts, CSS-first execution, and full preservation of all JS-wired IDs, classes, schemas, and `localStorage` keys.**

---

## 1. Design Philosophy & Current Baseline

**MOCKS FOR GRACY** is a high-focus medical entrance exam preparation workspace built for 3-hour timed CBT simulations, behavioral post-exam diagnostics, and long-horizon syllabus tracking.

### Current Token Divergence (To Unify)
| File | Current Default | Current Surface / Accent | Target Unified System |
| :--- | :--- | :--- | :--- |
| `syllabus.html` | `data-theme="dark"` | Obsidian `#0c0c12` + Soft Lavender `#b794f6` / `#d4bffc` | **Canonical baseline** (refine hygiene, remove glow/gradient clutter, align tap targets & SVG icons) |
| `index.html` | `data-theme="light"` | Slate `#f1f5f9` / `#0b1120` + Indigo `#4f46e5` / `#6366f1` | **Adopt Obsidian Pro Dark default + Soft Lavender accents** and matched `#f5f3fa` light mode |

### Visual Restraint Rules
1. **No heavy neon glows:** Eliminate colored outer box-shadows (e.g., `box-shadow: 0 4px 14px var(--accent-glow)` and `.brand-logo` lavender glow). Express hierarchy through subtle surface elevation steps and crisp `1px` hairline borders.
2. **No decorative hero clutter:** Remove ambient radial background gradients on `body`, decorative hero blur layers, and animated card gimmicks. Keep top headers compact and functional so the syllabus grid or exam workspace begins above the fold.
3. **Calm, zero-distraction exam mode (`#view-exam`):** Disable hover lift transforms (`translateY`) on question options and palette tiles during an active timed exam.

---

## 2. Color System: Theme Pair & Status Discipline

Both `index.html` and `syllabus.html` share identical semantic palettes across **Obsidian Pro Dark** (default) and **Lavender Light** (toggleable via `data-theme="dark" | "light"`).

### 2.1 Obsidian Pro Dark (Default — `data-theme="dark"`)
| Role | Hex / Value | Usage |
| :--- | :--- | :--- |
| Base Canvas (`--bg`) | `#0c0c12` | Page background across Hub, Exam, Results, History, and Syllabus |
| Elevated Chrome (`--bg-elev`, `--header-bg`) | `#12121b` | Sticky top bar, exam control bar, sticky filter toolbar, input fields |
| Primary Card (`--surface`, `--bg-card`) | `#161621` | Question panel, metric cards, syllabus unit cards, review cards, modals |
| Inset / Header Strip (`--surface-alt`, `--bg-sub`) | `#1c1c2b` | Card headers, exam sub-bar, SVG diagram wrap, table headers, footers |
| Hover Surface (`--surface-hover`) | `#232336` | Interactive row/button/table hover background |
| Hairline Border (`--border`) | `rgba(196, 181, 253, 0.14)` | Card frames, table dividers, subtle separators (solid fallback `#272538` for opaque contexts) |
| Strong Hairline (`--border-strong`) | `rgba(196, 181, 253, 0.28)` | Inputs, outline buttons, inactive palette tiles, modal borders |
| Primary Ink (`--text`) | `#f3f1fa` | Question stems, headings, primary labels |
| Muted Ink (`--text-muted`) | `#a49fc0` | Subtitles, secondary descriptions, inactive tabs |
| Dim / Metadata Ink (`--text-dim`, `--text-subtle`) | `#8a84a6` | Captions, table metadata, section tags (tuned for WCAG AA legibility on `#161621`) |
| **Brand Accent (`--accent`, `--primary`)** | `#b794f6` | Active nav tab, primary CTAs, selected option border/letter, active filter borders |
| **Accent Bright / Hover (`--accent-bright`, `--primary-hover`)** | `#d4bffc` | Button hover fill, unit code text, active pill text |
| **Ink on Solid Lavender** | `#110d1b` | High-contrast text inside `#b794f6` / `#d4bffc` primary buttons & active tabs |
| **Accent Soft (`--accent-soft`, `--primary-soft`)** | `rgba(183, 148, 246, 0.16)` | Selected option fill, active pill fill, code chips, soft primary badges |
| **Accent Border (`--primary-border`)** | `rgba(183, 148, 246, 0.36)` | Soft primary badge and quick-load card borders |

### 2.2 Matched Lavender Light Mode (`data-theme="light"`)
Both pages must switch smoothly into the same lavender-tinted light palette so switching from `index.html` to `syllabus.html` feels like one unified application:

| Role | Hex / Value | Usage |
| :--- | :--- | :--- |
| Base Canvas (`--bg`) | `#f5f3fa` | Page background |
| Elevated Chrome (`--bg-elev`, `--header-bg`) | `#ffffff` | Sticky top bar & filter toolbar (with `1px` `--border` bottom/outer hairline, replacing Slate `#0f172a` headers in light mode) |
| Primary Card (`--surface`, `--bg-card`) | `#ffffff` | Cards, unit containers, modals |
| Inset / Header Strip (`--surface-alt`, `--bg-sub`) | `#f8f6fc` | Card headers, exam sub-bar, SVG wrap, input backgrounds on `#ffffff` cards |
| Hover Surface (`--surface-hover`) | `#efeaf8` | Hover state for outline buttons and table rows |
| Hairline Border (`--border`) | `rgba(91, 63, 168, 0.14)` | Card & row hairlines |
| Strong Hairline (`--border-strong`) | `rgba(91, 63, 168, 0.30)` | Inputs, outline buttons, inactive controls |
| Primary Ink (`--text`) | `#1c1829` | Primary headings & stems |
| Muted Ink (`--text-muted`) | `#5a5370` | Subtitles & inactive controls |
| Dim Ink (`--text-dim`, `--text-subtle`) | `#736b8a` | Captions & metadata |
| **Brand Accent (`--accent`, `--primary`)** | `#7c3aed` | Active nav tab, primary CTAs, selected option accent |
| **Accent Hover (`--accent-bright`, `--primary-hover`)** | `#6d28d9` | Primary button hover |
| **Ink on Solid Accent** | `#ffffff` | High-contrast white text on `#7c3aed` / `#6d28d9` |
| **Accent Soft (`--accent-soft`, `--primary-soft`)** | `rgba(124, 58, 237, 0.10)` | Soft highlight backgrounds |
| **Accent Border (`--primary-border`)** | `rgba(124, 58, 237, 0.28)` | Soft primary borders |

> **Light-mode topbar consistency:** In `index.html`, replace hardcoded Slate colors (`#0f172a`, `#1e293b`, `#334155`, `#94a3b8`, `#cbd5e1`) on `.topbar`, `.exam-bar`, `.nav-tab`, `.font-btn`, `.hdr-btn`, `.subj-tab`, `.timer-pill`, and `.modal-head` with `--header-bg`, `--surface-alt`, `--border`, `--text`, and `--text-muted` variables so Light Mode and Dark Mode both match `syllabus.html`.

### 2.3 Strict Status Colors
Status colors carry **fixed domain meaning** across both files and must never be used decoratively:

| Status | Dark Mode Tokens | Light Mode Tokens | Strict Allowed Usage |
| :--- | :--- | :--- | :--- |
| **Emerald** (Completed / Correct) | Fill `#059669`, Ink/Accent `#34d399`, Soft `rgba(52, 211, 153, 0.16)`, Border `rgba(52, 211, 153, 0.38)`, Text `#6ee7b7` | Fill `#059669`, Ink/Accent `#059669`, Soft `rgba(5, 150, 105, 0.12)`, Border `rgba(5, 150, 105, 0.30)`, Text `#065f46` | Unit completed checks, `Answered` NTA palette state (`.st-ans`), `Answered & Marked` indicator dot, correct options & `W→R` catches, valid loaded batches, Launch/Submit actions, Biology bar |
| **Amber** (High Weightage & Warnings ONLY) | Accent `#f59e0b`, Text `#fbbf24`, Soft `rgba(245, 158, 11, 0.12)`, Badge `rgba(245, 158, 11, 0.18)`, Border `rgba(245, 158, 11, 0.38)` | Accent `#d97706`, Text `#b45309`, Soft `#fffbeb`, Badge `rgba(217, 119, 6, 0.14)`, Border `rgba(217, 119, 6, 0.35)` | **Strictly reserved** for High Weightage syllabus cards/pills/badges, Edit Mode banner, unfinished exam resume banner, Time-Trap Detector (`>90s`), non-urgent countdown display, `Retake Incorrect & Skipped` caution CTA, Chemistry bar |
| **Muted Red** (Errors & Destructive ONLY) | Fill `#b91c1c` / `#dc2626`, Accent `#f87171`, Soft `rgba(248, 113, 113, 0.14)`, Border `rgba(248, 113, 113, 0.35)`, Text `#fca5a5` | Fill `#b91c1c` / `#dc2626`, Accent `#dc2626`, Soft `rgba(220, 38, 38, 0.10)`, Border `rgba(220, 38, 38, 0.28)`, Text `#991b1b` | Incorrect answers, `Not Answered` NTA palette state (`.st-notans`), invalid JSON batches, `R→W` overthinking metric, mistake tags, urgent `<15%` timer state, and destructive buttons (`Clear`, `Discard`, `Reset`, `Delete`) |
| **Violet** (NTA Marked for Review) | Fill `#6d28d9`, Soft `rgba(124, 58, 237, 0.22)`, Border `rgba(167, 139, 250, 0.45)`, Text `#ddd6fe` | Fill `#6d28d9`, Soft `#f5f3ff`, Border `#ddd6fe`, Text `#5b21b6` | NTA `Marked for Review` (`.st-rev`, `.st-ansrev`, `#q-marked-pill`, `#btn-mark-next`). Deeper `#6d28d9` fill keeps Marked state unmistakably distinct from `#b794f6` active-question ring (`current`) |
| **Calm Sky** (Explanations & Accuracy) | Soft `rgba(56, 189, 248, 0.12)`, Border `rgba(56, 189, 248, 0.30)`, Text `#bae6fd` | Soft `#f0f9ff`, Border `#bae6fd`, Text `#075985` | Explanation box (`.exp-box`) and Accuracy metric card |

### 2.4 Diagram & Print Rules
- **Inline Question SVGs (`.q-svg-wrap`):** Render on `--surface-alt` (`#1c1c2b` dark / `#f8f6fc` light) with `color: var(--text)` so `stroke="currentColor"` / `fill="currentColor"` paths remain crisp in both themes.
- **Print / Save as PDF (`@media print`):** Always override to `#ffffff` page background, `#0f172a` text, `#cbd5e1` borders, and preserved `#fffbeb` High Weightage tint with `print-color-adjust: exact`.

---

## 3. Typography & Numeric Precision

### 3.1 Offline System Font Stacks (Zero External Fonts)
- **Primary UI & Exam Reading Stack:**
  ```css
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", Arial, sans-serif;
  ```
- **Monospace Stack (JSON loader, raw brief, stopwatch/timers where `.mono` is applied):**
  ```css
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  ```
- Never add `@import url(...)`, `<link rel="stylesheet" href="https://...">`, or remote `@font-face` rules.

### 3.2 Type Scale & Exam Reading Sizes
- Page / Mock Title: `clamp(1.25rem, 2.2vw, 1.65rem)`, weight `750–800`, `letter-spacing: -0.02em`
- Section / Card Title: `15px–16px`, weight `750–800`
- Body & Controls: `13px–14px` (`0.82rem–0.88rem`), `line-height: 1.5`
- Question Stem & Options (`#q-stem`, `.opt-text`): driven strictly by `html[data-fontsize]`:
  - `sm`: `14px` / `1.55`
  - `md`: `15.5px` / `1.65` (default)
  - `lg`: `17.5px` / `1.75`
- Kickers / Metric Labels / Badges: `11px–12px`, weight `700–800`, `letter-spacing: 0.04em`

### 3.3 Mandatory `tabular-nums`
Apply `font-variant-numeric: tabular-nums;` to every timer, score, counter, percentage, and numeric table cell so live ticking and filter updates never cause horizontal layout shift:
- **Timers & Counters (`index.html`):** `#exam-timer-display`, `.timer-pill`, `#q-stopwatch`, `#q-badge-num`, `#stab-ans-*`, `#stab-tot-*`, `#exam-hdr-ans`, `#exam-hdr-tot`, `#exam-hdr-rev`, `.pal-btn`, `#sub-cnt-*`, `.legend-item strong`
- **Scores, Analytics & Hub Metrics (`index.html`):** `.metric-value`, `#res-score`, `#res-max`, `#res-acc`, `#res-time`, `#res-cor`, `#res-inc`, `#res-skp`, `#res-logged-time`, `#hub-mock-label`, `#hub-mock-num`, `#hub-concept-count`, `#hub-mock-count`, `#sa-q-count`, `#sa-max-marks`, `#sa-duration`, `td.num`, `td.right`
- **Checklist Progress (`syllabus.html`):** `.stat-value`, `.stat-sub`, `.subject-meta`, `.unit-progress-mini`, `.unit-code`, `.date-input`

---

## 4. UI Hygiene & Iconography

### 4.1 Replace Raw Emoji Labels with Minimal Inline SVGs
Raw OS emojis (`✏️`, `💾`, `📤`, `📥`, `🖨`, `☀️`, `🌙`, `🔍`, `📊`, `🔁`, `⚛`, `⚗`, `🧬`) render inconsistently across platforms and add visual noise. Replace button, stat-card, and input emojis with uniform inline SVGs:

```html
<!-- Standard inline icon specification: 15×15 (14×14 inside compact badges/pills) -->
<svg class="ico" width="15" height="15" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="1.9" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">...</svg>
```

| Control / Slot | Current Emoji / Glyph | Replacement Minimal SVG Icon |
| :--- | :--- | :--- |
| `#editModeBtn` | `✏️ Edit Syllabus` / `✓ Editing ON` | Pencil / Check-circle SVG + `Edit Syllabus` / `Editing ON` |
| `#saveHtmlBtn` | `💾 Download Saved HTML` | Download-tray SVG + `Download Saved HTML` |
| `#exportJsonBtn` | `📤 Export JSON` | Upload/Export-arrow SVG + `Export JSON` |
| `#importJsonBtn` | `📥 Import JSON` | Download/Import-arrow SVG + `Import JSON` |
| `#printBtn` | `🖨 Print / PDF` | Printer SVG + `Print / PDF` |
| `#themeBtn` / `#btn-toggle-dark` | `☀️ Light` / `🌙 Dark` | Sun / Moon SVG + `Light` / `Dark` |
| `#resetBtn` | `↺ Reset` | Rotate-CCW SVG + `Reset` |
| `#searchInput` icon | `🔍` | Search magnifier SVG inside `.search-icon` |
| `#toggleAllCollapseBtn` | `↕ Collapse All` | Chevrons-up-down SVG + `Collapse All` / `Expand All` |
| `syllabus.html` stat cards & subjects | `📊`, `🔁`, `⚛`, `⚗`, `🧬`, `★` | Clean minimal line icons (bar-chart, repeat, atom, flask, helix, star) in `15×15` SVG |

> **JS-preservation note (`GEMINI.md`):** When updating labels that JS toggles dynamically (e.g., `themeBtn`, `editModeBtn`, `toggleAllCollapseBtn`, `colBtn` in `syllabus.html`), keep text inside a dedicated `<span class="btn-label">` or swap only the icon/text node without modifying state, storage, or export logic. Keep plain text ASCII/punctuation glyphs (`+4 / -1`, `R→W` / `W→R`, `1–4`) intact where used in `.txt`/JSON exports.

### 4.2 Minimum `44px` Mobile Tap Targets
On touch viewports (`@media (max-width: 768px)` and `@media (pointer: coarse)`), every interactive control must have at least **`44px × 44px`** hit area (either visually or via hit-padding):
- **Global & Header controls:** `.nav-tab`, `.font-btn` (`min-width: 44px; min-height: 44px`), `.hdr-btn`, `#themeBtn`, `#editModeBtn`, `#saveHtmlBtn`, etc.
- **Exam controls (`index.html`):** `.subj-tab`, `.btn`, `.btn-sm` (raise mobile `min-height: 44px`), `.opt-row` (`min-height: 52px`), `.opt-elim-btn` (`min-width: 44px; min-height: 44px` on mobile), `#pal-grid-m .pal-btn` (`min-height: 44px`), `#q-marked-pill` (`min-height: 44px` on mobile).
- **Hub & Checklist controls:** `.stepper-btn` (`min-width: 44px; min-height: 44px` on mobile), `.syl-tab`, `.pill`, `.collapse-btn`, `.hw-toggle-btn`, `.del-btn`, `.mtag-btn`, `.ts-chip`, and `.chk-wrap` (`min-width: 44px; min-height: 44px` touch wrapper around the `18px–23px` visual `.chk-box`).

### 4.3 Compact Top Navigation for `~390px` Phone Screens
At `390px` viewport width (`366px` content width with `12px` side padding), `#global-header` in `index.html` and `<header>` in `syllabus.html` must never overflow horizontally or wrap tabs onto ragged multi-line pills:

1. **Two-row mobile header structure (`@media (max-width: 640px)`):**
   - **Row 1 (Brand + Compact Utilities):**
     - `.brand-logo`: `34px × 34px` (`flex-shrink: 0`)
     - `.brand-title`: `14px`, `.brand-sub`: hidden on `< 480px` so brand + utility buttons comfortably share Row 1.
     - `.topbar-actions`: compact utility controls (`S/M/L` segmented toggle + `Backup` + theme icon/short label), `gap: 6px`.
   - **Row 2 (`<nav class="nav-tabs">` full-width compact segmented bar):**
     - `width: 100%; display: flex; flex-wrap: nowrap; gap: 4px; padding: 4px; overflow-x: auto; scrollbar-width: none;`
     - Each `.nav-tab` (`#nav-hub`, `#nav-history`, `#nav-results`, `#nav-syllabus`):
       - `flex: 1 0 auto; min-height: 44px; padding: 8px 10px; font-size: 12px; justify-content: center; text-align: center; white-space: nowrap;`
     - Because `#nav-results` stays `.hidden` until a mock is completed, 3 visible tabs (`Command Center`, `History & Backup`, `Syllabus`) fit comfortably inside `366px`; when all 4 tabs are visible (`#nav-results` shown), horizontal scroll with `white-space: nowrap` prevents 2-line label wrapping while preserving `>= 44px` height and all existing text/IDs.
2. **Exam Sub-bar (`#view-exam` at `390px`):**
   - Keep `.subj-tab` (`Physics`, `Chemistry`, `Biology`) scrollable on one row with `min-height: 44px`, and move the compact `Answered / Marked` summary cleanly without squeezing subject tabs below legible width.
3. **Syllabus Header Actions (`syllabus.html` at `390px`):**
   - Arrange `.header-actions` in a clean `grid-template-columns: repeat(2, minmax(0, 1fr))` mobile layout (`gap: 8px`) with `min-height: 44px` per button so all 8 action controls align in neat two-column rows instead of ragged pills.

---

## 5. Implementation Checklist (Before Any CSS Redesign Commit)
1. Keep the 6-file offline-first architecture (`index.html`, `syllabus.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`).
2. Keep `index.html`'s single `<style>` in `<head>` and main `<script>` as a direct child of `<body>` (`capturePristineTemplate()`).
3. Verify all DOM IDs/classes/data attributes in `GEMINI.md` remain untouched and functional across Hub, Standalone Start, Exam Engine, Results, History, and Syllabus.
4. Test both `data-theme="dark"` (default) and `data-theme="light"` at `390px` mobile and `1280px` desktop widths, plus `@media print`.
5. Bump `CACHE_NAME` in `sw.js` (e.g., `'neet-cbt-hub-v5'` → `'neet-cbt-hub-v6'`) whenever `index.html` or `syllabus.html` is updated.
