# DESIGN_SYSTEM.md — MOCKS FOR GRACY

> Unified visual specification for **MOCKS FOR GRACY** (`index.html` Hub & Pro CBT Exam Engine, `syllabus.html` 50-Unit Checklist, and exported single-file standalone exams).
> Strictly compatible with `GEMINI.md`: **100% offline-first, zero build tools, zero external CDNs or web fonts, CSS-first execution, and full preservation of all JS-wired IDs, classes, schemas, and `localStorage` keys.**

---

## 1. Design Philosophy & Visual Direction

**MOCKS FOR GRACY** is a personal, high-focus medical entrance exam preparation workspace built for calm long-horizon syllabus tracking, 3-hour timed CBT simulations, and post-exam behavioral diagnostics.

- **Theme Identity:** **Twilight Lavender** (default `data-theme="dark"`, true iris-lavender hue ~267° with `R > G`) paired seamlessly with **Pearl Lavender** (`data-theme="light"`).
- **Atmosphere & Restraint:**
  1. **Layered wisteria atmosphere on non-exam views:** Subtle static top-corner radial lavender washes over `--bg-app` on the Command Center, Results, History, Standalone Start, and Syllabus views.
  2. **Flat, restful 3-hour Exam Canvas (`#view-exam`):** Zero radial glow blooms behind active exam stems or options—keep `#view-exam` strictly flat `--bg-app` (`#241a30` dark / `#f6f2fb` light) with no hover lift transforms on question options or palette tiles.
  3. **Frosted translucent chrome:** Sticky headers (and desktop sticky syllabus filter toolbar) use translucent lavender surfaces with `backdrop-filter: blur(18px) saturate(150%)` (plus `-webkit-` prefix) and `env(safe-area-inset-*)` padding.
  4. **Soft tactile surfaces (no neon glows):** Generous card radii (`18px–22px`), `999px` pills, delicate `1px` lavender hairlines (`--border-hairline`), crisp control boundaries (`--border-control`), `-webkit-appearance: none` on buttons, and soft ambient depth shadows.

---

## 2. Color System: Twilight Lavender & Pearl Lavender

Both `index.html` and `syllabus.html` implement the exact same base token set across **Twilight Lavender** (default `data-theme="dark"`) and **Pearl Lavender** (`data-theme="light"`).

### 2.1 Twilight Lavender Dark Mode (Default — `data-theme="dark"`)

| Token | Value | Role & Usage |
| :--- | :--- | :--- |
| `--bg-app` | `#241a30` | Base page canvas across Hub, Exam, Results, History, and Syllabus (`theme-color` dark) |
| `--bg-subtle` | `#291e36` | Subtle inset surfaces, card headers, exam sub-bar, table headers, SVG wrap |
| `--bg-surface` | `#2e223d` | Primary cards, unit cards, question panel, modals, option rows |
| `--bg-elevated` | `#3b2b4d` | Elevated popovers, hover surfaces, lifted controls |
| `--border-hairline` | `rgba(221, 206, 250, 0.16)` | Card frames, row dividers, subtle layout hairlines |
| `--border-control` | `#9277b0` | Interactive control borders (buttons, inputs, checkboxes, palette tiles — `>= 3.0:1` WCAG) |
| `--ink-primary` | `#f6f2fc` | Headings, question stems, primary labels |
| `--ink-secondary` | `#c9b8df` | Subtitles, secondary descriptions, inactive tabs |
| `--ink-subtle` | `#ab97c4` | Captions, metadata, section tags (`>= 4.5:1` WCAG on `#2e223d` and `#3b2b4d`) |
| `--accent` | `#c9adff` | Accent text, active ring, focus outlines, selected option borders |
| `--accent-strong` | `#dcc7ff` | Hover emphasis, code chips, strong accent text |
| `--accent-soft` | `rgba(201, 173, 255, 0.16)` | Selected option fill, active filter pill tint, soft primary badges |
| `--accent-grad` | `linear-gradient(135deg, #c9adff 0%, #a885f3 100%)` | Primary CTAs, active navigation tabs, active font/subject/syllabus pills |
| `--accent-on` | `#1e112e` | High-contrast ink on `--accent` / `--accent-grad` surfaces |
| `--emerald` | `#4ade9a` | Completed / Correct accent (`#047857` solid button fill for white-text WCAG) |
| `--amber` | `#f5bf56` | High Weightage cards/badges & warnings (`--accent-on` text on solid `.btn-warning`) |
| `--rose` | `#f48a94` | Incorrect / Error / Destructive accent (`#be123c` solid button fill for white-text WCAG) |
| `--champagne` | `#e8cfa0` | **Strictly 100% completion milestone & High Weightage star micro-accent only** |
| `--nta-review` | `#6d28d9` | NTA `Marked for Review` tile fill with `1px–1.5px #c9adff` ring so it pops against `#2e223d` |

### 2.2 Pearl Lavender Light Mode (`data-theme="light"`)

| Token | Value | Role & Usage |
| :--- | :--- | :--- |
| `--bg-app` | `#f6f2fb` | Base page canvas (`theme-color` light) |
| `--bg-subtle` | `#ede5f7` | Subtle inset strips, card headers, exam sub-bar, table headers, SVG wrap |
| `--bg-surface` | `#ffffff` | Primary cards, unit containers, modals, option rows |
| `--bg-elevated` | `#f9f6fd` | Elevated surfaces & soft panels |
| `--border-hairline` | `rgba(59, 7, 100, 0.10)` | Card & row hairlines |
| `--border-control` | `#8f79b0` | Interactive control borders (`>= 3.0:1` WCAG on `#ffffff` and `#ede5f7`) |
| `--ink-primary` | `#231336` | Primary headings & stems |
| `--ink-secondary` | `#594670` | Subtitles & inactive controls |
| `--ink-subtle` | `#6e5a85` | Captions & metadata (`>= 4.5:1` WCAG) |
| `--accent` | `#6d44c8` | Focus rings, selected option accents, progress rings |
| `--accent-strong` | `#5832ab` | Accent text on light backgrounds & primary hover fill |
| `--accent-soft` | `rgba(109, 68, 200, 0.12)` | Soft highlight backgrounds |
| `--accent-grad` | `linear-gradient(135deg, #7f57d9 0%, #6439be 100%)` | Primary CTAs & active segmented tabs |
| `--accent-on` | `#ffffff` | Crisp white ink on `--accent` / `--accent-grad` |
| `--emerald` | `#059669` | Completed / Correct strokes & dots (`#065f46` text, `#047857` solid white-text buttons) |
| `--amber` | `#b45309` | High Weightage & warning accent (`#92400e` text on `#fef7e8` soft fills) |
| `--rose` | `#b91c1c` | Incorrect / Error / Destructive accent (`#991b1b` text on soft tints) |
| `--champagne` | `#8a651d` | **Strictly 100% completion milestone & High Weightage star micro-accent only** |
| `--nta-review` | `#6d28d9` | NTA `Marked for Review` tile fill with `#ffffff` ink |

### 2.3 Strict Status & Micro-Accent Rules
- **Emerald:** Completed units/checks, `Answered` NTA palette state (`.st-ans`), `Answered & Marked` indicator dot, correct answers & `W→R` catches, valid loaded batches, Launch/Submit actions, Biology bar.
- **Amber:** Strictly reserved for High Weightage unit cards/pills/badges, Edit Mode banner, unfinished exam resume banner, Time-Trap Detector (`>90s`), non-urgent countdown display, `Retake Incorrect & Skipped` caution CTA, Chemistry bar.
- **Rose:** Strictly reserved for incorrect answers, `Not Answered` NTA palette state (`.st-notans`), invalid JSON batches, `R→W` overthinking metric, mistake tags, urgent `<15%` timer state, and destructive buttons (`Clear`, `Discard`, `Reset`, `Delete`).
- **Champagne (`--champagne`):** Strictly reserved for the `100%` subject/overall completion milestone ring & check accent in `syllabus.html` and the High Weightage star icon micro-accent.
- **NTA Violet (`--nta-review`):** `Marked for Review` (`.st-rev`, `.st-ansrev`, `#q-marked-pill`, `#btn-mark-next`). In dark mode, render with a `1px–1.5px solid #c9adff` border/ring so `#6d28d9` pops against `#2e223d` without confusing with the active question outer ring (`current`).
- **Calm Sky:** Explanation box (`.exp-box`) and Accuracy metric card.

### 2.4 Diagram & Print Rules
- **Inline Question SVGs (`.q-svg-wrap`):** Render on `--bg-subtle` (`#291e36` dark / `#ede5f7` light) with `color: var(--ink-primary)` so `stroke="currentColor"` / `fill="currentColor"` paths remain crisp in both themes.
- **Print / Save as PDF (`@media print`):** Override to `#ffffff` page background, `#0f172a` text, `#cbd5e1` borders, and preserved `#fffbeb` High Weightage tint with `print-color-adjust: exact`.

---

## 3. Typography & Numeric Precision

### 3.1 Offline System Font Stacks (Zero External Fonts)
- **Primary UI & Exam Reading Stack:**
  ```css
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", Arial, sans-serif;
  ```
- **Monospace Stack (JSON loader, raw brief, stopwatch/timers where `.mono` is applied):**
  ```css
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  ```
- **Optional Calm Welcome Touch (Strictly 1 Instance):**
  ```css
  font-family: Georgia, "Times New Roman", Times, serif;
  font-style: italic;
  ```
  Used solely for one serene Command Center welcome tagline (`Focused practice, steady progress`).
- Never add `@import url(...)`, `<link rel="stylesheet" href="https://...">`, or remote `@font-face` rules.

### 3.2 Type Scale & Exam Reading Sizes
- Page / Mock Title: `clamp(1.25rem, 2.2vw, 1.65rem)`, weight `750–800`, `letter-spacing: -0.02em`
- Section / Card Title: `15px–16px`, weight `750–800`
- Body & Controls: `13px–14px` (`0.82rem–0.88rem`), `line-height: 1.5`
- Question Stem & Options (`#q-stem`, `.opt-text`): driven strictly by `html[data-fontsize]`:
  - `sm`: `14px` / `1.55`
  - `md`: `15.5px` / `1.65` (default)
  - `lg`: `17.5px` / `1.75`

### 3.3 Mandatory `tabular-nums`
Apply `font-variant-numeric: tabular-nums;` to every timer, score, counter, percentage, ring readout, and numeric table cell (`#exam-timer-display`, `.timer-pill`, `#q-stopwatch`, `#q-badge-num`, `.pal-btn`, `.metric-value`, `.stat-value`, `.stat-ring-pct`, `.stat-sub`, `.unit-progress-mini`, `td.num`, `td.right`, etc.).

---

## 4. UI Craft, Progress Rings & Mobile-Native Hygiene

### 4.1 Circular SVG Progress Rings (`syllabus.html`)
- Upgrade the 6 summary cards (`Overall Units`, `High Weightage`, `Physics`, `Chemistry`, `Biology`, `Revisions Done`) in `renderStats()` to pair the `tabular-nums` `.stat-value` with a lightweight inline circular SVG progress ring (`44×44`, smooth `stroke-dashoffset` transition).
- When a card reaches `100%`, mark it `.is-complete` and transition the ring & center check icon to `--champagne` with a soft micro-highlight.
- Preserve all `computeStats()`, `data-ft`, `data-fv`, `.stat-card`, `.hw-card`, `.stat-label`, `.stat-value`, and `.stat-sub` contracts.

### 4.2 Serene Command Center Hierarchy (`index.html`)
- Keep Quick Load, Active Paper Profile, Anti-Repeat/Weak Spots, and Step A spacious and calm with soft frosted lavender surfaces.
- Wrap the 4 secondary Maker batch paste textareas inside a collapsible native `<details class="maker-batches-wrap" open>` while keeping Step B's summary header and Launch / Export / Demo action bar permanently visible.

### 4.3 Mobile-Native & Touch Ergonomics
- Global `html`: `-webkit-tap-highlight-color: transparent`, `-webkit-text-size-adjust: 100%`, `overscroll-behavior: none`.
- Buttons and tactile controls: `-webkit-appearance: none; appearance: none; touch-action: manipulation; user-select: none; -webkit-user-select: none;`.
- Gate all `:hover` styles behind `@media (hover: hover) and (pointer: fine)` and apply crisp `:active` press feedback (`transform: scale(0.97)`).
- Maintain `>= 44px` mobile tap targets across `@media (max-width: 768px), (pointer: coarse)` and `16px` minimum input/textarea/select font size on touch viewports to prevent Safari auto-zoom.
- Sync `<meta name="theme-color" id="themeColorMeta">` dynamically (`#241a30` dark / `#f6f2fb` light), keep `manifest.json` `theme_color` & `background_color` at `#241a30`, and bump `CACHE_NAME` in `sw.js` on every update.
