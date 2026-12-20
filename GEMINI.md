# GEMINI.md — Repository Guardrails

These rules govern all edits to this repository (including UI/UX redesigns and maintenance updates).

## 1. Preserve the 6-File Offline-First Architecture
- The runtime PWA consists strictly of **6 root files**:
  1. `index.html` — Command Center, 4-Batch JSON Loader, Standalone Exam Exporter/Runner, Pro CBT Exam Engine, Behavioral Analytics & Results, History & Backup.
  2. `syllabus.html` — Interactive & Editable NEET (UG) 2027 Syllabus Checklist (50 units).
  3. `sw.js` — Service worker for offline precaching and network-first HTML updates.
  4. `manifest.json` — PWA manifest (`start_url: "./index.html"`, `scope: "./"`).
  5. `icon-192.png` — 192×192 app & maskable icon.
  6. `icon-512.png` — 512×512 app & maskable icon.
- **No build tools or bundlers:** Do not introduce Vite, Webpack, Parcel, Rollup, TypeScript compilation, CSS preprocessors requiring a build step, or `node_modules`. Everything must run directly from static files (GitHub Pages, local HTTP server, or `file://` for exported standalone HTML files).
- **No external CDNs or uncached web fonts:** Do not add Google Fonts, CDN scripts, or external stylesheets/images. Keep all styling, scripts, and SVGs self-contained using system font stacks (`system-ui`, `-apple-system`, etc.) so the hub, checklist, and exported single-file exams work 100% offline.
- **Standalone HTML packaging invariants:** Keep `index.html`'s single primary `<style>` inside `<head>` and main `<script>` as a direct child of `<body>` (`capturePristineTemplate()` reads `head style` and `body > script`, and `exportStandaloneExamHtml()` injects into `/*__STANDALONE_PACK_START__*/null/*__STANDALONE_PACK_END__*/`). Likewise preserve `syllabus.html`'s `downloadSavedHtml()` snapshot behavior (`#embedded-state`).

## 2. CSS-First Redesign Only
- Restrict redesign work to **CSS-first changes** (design tokens in `:root` / `html[data-theme="dark"]` / `html[data-theme="light"]`, typography, spacing, surfaces, cards, responsive breakpoints, and `@media print` rules).
- **Do NOT rewrite or alter core JavaScript logic**, specifically:
  - Exam navigation, option selection, strike-through elimination, and keyboard shortcuts (`1–4`, `Enter`, `M`, `C`, `ArrowLeft`, `ArrowRight`).
  - Wall-clock exam countdown timer, auto-submit on timeout, and per-question stopwatch (`startExamTimer`, `stopExamTimer`, `flushQuestionTime`, `updateTimerUI`).
  - Scoring (`+4` / `-1` / `0`), NTA 5-state palette counting, and behavioral analytics (First-Instinct Audit, 6-interval Fatigue Curve, Time-Trap Detector `>90s`, Chapter-Wise Heatmap, Mistake Tags).
  - Inline SVG rendering (`#q-svg-container`, `.q-svg-wrap`, `DEMO_QUESTIONS` SVGs, review/print SVG output, and brand logo SVGs).
  - JSON import/export, standalone HTML export, `.txt` report/concept exports, and print/PDF rendering.

## 3. Preserve All JS-Wired DOM IDs, Classes, and Script Slots
Do not rename, remove, or change the tag/structure contracts of elements queried or mutated by JS:

- **Top navigation & preferences (`index.html`):**
  - `#global-header`, `<nav class="nav-tabs">`, `#nav-hub`, `#nav-history`, `#nav-results`, `#nav-syllabus` (must stay a properly closed `<a href="./syllabus.html" id="nav-syllabus" class="nav-tab" ...>Syllabus</a>`)
  - `.font-btn` (`data-font="sm" | "md" | "lg"`), `#btn-toggle-dark`, `#btn-exam-dark`, `#btn-open-backup`
- **Views, modals, and drawers (`index.html`):**
  - `#view-hub`, `#view-standalone-start`, `#view-exam`, `#view-results`, `#view-history`, `#printReportContainer`, `#toast-wrap`
  - `#modal-resume`, `#modal-preset`, `#modal-submit`, `#modal-import-concepts`, `#modal-backup`, `#modal-confirm`
  - `#drawer-backdrop`, `#mobile-drawer`, `#pal-grid-d`, `#pal-grid-m`
- **Exam, loader, syllabus draft, and results controls (`index.html`):**
  - `#q-stem`, `#q-svg-container`, `#q-options`, `#q-stopwatch`, `#q-marked-pill`, `#exam-timer-pill`, `#exam-timer-display`, `.subj-tab` (`data-subj`)
  - `#batch-ta-1`..`#batch-ta-4`, `.btn-load-batch`, `.batch-file-input`, `.btn-clear-batch`, `#input-quick-load-pack`
  - `#syl-tab-subject`, `#syl-tab-single`, `#syl-mode-subject`, `#syl-mode-single`, `#syl-phy`, `#syl-chem`, `#syl-bio`, `#syl-single`, `#syl-extra`
  - `.rev-filter-btn` (`data-filter`), `#rev-subj-filter`, `#review-list`, `#hist-archive-wrap`, `#concepts-tbody`
- **Interactive syllabus checklist (`syllabus.html`):**
  - `#default-syllabus` (`<script id="default-syllabus" type="application/json">`)
  - `#embedded-state` (`<script id="embedded-state" type="application/json">`)
  - `#statsGrid`, `#syllabusRoot`, `#subjectPills .pill` (`data-subject`), `#statusPills .pill` (`data-status`), `.stat-card` (`data-ft`, `data-fv`)
  - `#searchInput`, `#candidateNote`, `#saveStatus`, `#saveText`, `#editModeBtn`, `#doneEditingBtn`, `#saveHtmlBtn`, `#exportJsonBtn`, `#importJsonBtn`, `#importFileInput`, `#printBtn`, `#themeBtn`, `#resetBtn`, `#toggleAllCollapseBtn`, `#confirmModal`, `#toast`

## 4. Preserve `localStorage` Keys and JSON Schemas
- **Never rename or repurpose these `localStorage` keys:**
  - `syllabus.html`:
    - `neet2027_interactive_checklist_v1` — persisted checklist state (`STORAGE_KEY`)
    - `neet2027_checklist_theme_v1` — checklist light/dark theme (`THEME_KEY`)
  - `index.html`:
    - `neet_ug_hub_v5_data` — Hub history, concepts, syllabus draft/presets, preferences (`HUB_KEY`)
    - `neet_ug_hub_v5_active_session` — active Hub exam session (`SESSION_KEY`)
    - `neet_ug_standalone_session_<mockId>` — active Standalone exam session (`SESSION_KEY`)
    - `neet_ug_standalone_report_<mockId>` — latest Standalone exam report (`STANDALONE_REPORT_KEY`)
- **Preserve JSON backup & handoff schemas:**
  - Hub Backup (`.json`): `{ app: "NEET_UG_Hub_Backup", version: 5, exportedAt, data: { nextMockNum, nextLens, concepts, history, syllabusDraft, syllabusPresets, prefs } }`
  - 1-File Mock Pack (`.json`): `{ app: "NEET_UG_Mock_Pack", version: 1, exportedAt, mockId, mockLabel, mockNum, lens, durationMin, batches: { 1, 2, 3, 4 }, questions }`
  - Test-Taker Result Sync (`.json`): `{ app: "NEET_UG_Maker_Result_Sync", version: 1, exportedAt, mockId, mockLabel, lens, timestamp, scorecard, chapterAccuracy, mistakeTags, testedConcepts, report }`
  - Syllabus Checklist Backup / Embedded State: `{ schemaVersion: 1, savedAt, candidateNote, syllabus, progress }`

## 5. Service Worker Cache Discipline (`sw.js`)
- Whenever any runtime asset is added, removed, or modified:
  1. Keep `CORE_ASSETS` in `sw.js` updated with every runtime asset (`./`, `./index.html`, `./syllabus.html`, `./manifest.json`, `./icon-192.png`, `./icon-512.png`, plus any newly added assets).
  2. Bump `CACHE_NAME` in `sw.js` (e.g., `'neet-cbt-hub-v5'` → `'neet-cbt-hub-v6'`) so the `activate` handler deletes old caches and serves fresh files.
  3. Keep separate `cacheKey` entries for `./syllabus.html` and `./index.html` in the HTML navigation `fetch` handler (never hardcode all HTML responses to `'./index.html'`).
