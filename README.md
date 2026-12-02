# Excel Formula Mastery Lab

An interactive, browser-based Excel formula trainer featuring a **90-Formula Curriculum (270 Interactive Stages)** across **Basic (36)**, **Mid / Intermediate (34)**, and **Advanced (20)** tiers, powered by **HyperFormula**, **SheetJS**, and **Tailwind CSS**.

---

## ✨ Application Views & Features

### 1. Home View
- **Hero & Mastery Summary**: Quick launch/resume into the Formula Lab (`Start Lab →`) and live progress summary (`Formulas` & `Stages` mastered).
- **Global Formula Search**: Top-bar quick search with live autocomplete suggestions to jump directly to any formula (e.g., `XLOOKUP`, `SUMIFS`).
- **Explore the Curriculum**: Filterable tier cards (`All`, `Basic`, `Mid / Intermediate`, `Advanced`) to browse and launch exercises by skill level.

### 2. Formula Lab View
- **3-Stage Difficulty Switcher**: Every formula exercise includes a 3-stage progression directly inside the tutoring card:
  1. **Stage 1 — Normal**: Direct, single-function drill teaching canonical formula syntax (e.g., `=SUM(F2:F6)`, `=SUMIF(C2:C6, "Cloud", F2:F6)`, `=VLOOKUP(B2, A10:D14, 3, FALSE)`).
  2. **Stage 2 — Medium**: Practical two-function combination (e.g., `=SUM(D2:D6) - SUM(E2:E6)`, `=VLOOKUP(B2, $A$10:$D$14, 3, FALSE) * C2`, `=IF(AND(B2>=720, C2<0.35), "Approved", "Review")`).
  3. **Stage 3 — Hard**: Multi-step real-world business scenario chaining 3 or more functions dynamically (e.g., `=SUM(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))`, `=INDEX(B2:E6, MATCH(H2, A2:A6, 0), MATCH(I2, B1:E1, 0))`, `=FILTER(A2:F6, (G2:G6="Paid")*(F2:F6>=6000), "No Matches")`).
- **Problem-First Practice**: Presents the **Problem Statement**, target cell, and **Expected Outcome** first; **Step-by-Step Explanation** unlocks automatically after solving the stage.
- **Unspoiled Syntax & Example Box**: Displays generic A1 syntax and usage examples so answers are never spoiled before clicking **Reveal Answer Formula** or **Try Formula**.
- **Interactive Excel Grid**:
  - Live HyperFormula evaluation with Excel 365 polyfills.
  - Formula bar (`fx`), cell Name Box, formula autocomplete popup, and parameter ScreenTips.
  - Color-coded range selection overlays, drag-to-select/resize references, and corner fill-handle auto-fill.
  - Keyboard shortcuts: `Ctrl+Enter` (Check Answer), `Ctrl+C`/`Ctrl+V` (Copy/Paste), `Ctrl+Z`/`Ctrl+Y` (Undo/Redo).
  - **Upload `.xlsx`**: Load your own `.xlsx`, `.xlsm`, `.xls`, or `.csv` workbooks via SheetJS with multi-sheet tab switching.
- **Floating Toast Validation**: Clicking **Check Answer** (or pressing `Ctrl+Enter`) validates evaluated outputs (including drag-fill rows) and required syntax, then surfaces **Next Stage →** and **Next Formula →** actions.

### 3. History & Mastery Tracker
- **Automatic Local Persistence**: Saves completed stages, completion timestamps, and last-visited exercise in browser `localStorage`.
- **Weak Spots Tracking**: Flags stages with prior incorrect attempts for targeted retry and review.
- **Filtering & Search**: Filter completion history by tier (`Basic`, `Mid / Intermediate`, `Advanced`), `Weak Spots (Retry)`, or formula name, with an option to clear history.

### 4. Light & Dark Mode
- Toggle between Light and Dark themes from the top navigation bar.

---

## 📁 Project Architecture & Structure

```
excel_mastery_lab/
├── .github/
│   └── workflows/
│       └── static.yml         # GitHub Pages static deployment workflow
├── index.html                 # Primary application entry point (Home, Formula Lab, History)
├── README.md                  # Project documentation
└── assets/
    ├── css/
    │   └── styles.css         # Excel grid, selection overlays, marching ants & scrollbars
    ├── images/
    │   ├── favicon.png        # Browser tab icon
    │   ├── logo-icon.png      # Brand mark (navbar & Apple touch icon)
    │   └── logo.png           # High-resolution brand logo (Lab overview card)
    └── js/
        ├── curriculum-data.js # 90-formula curriculum, datasets & 3-stage exercises
        ├── state.js           # Reactive state, localStorage persistence, undo/redo stacks
        ├── dom.js             # Centralized DOM element references
        ├── helpers.js         # Cell coordinates, A1 reference parsing, matrix math
        ├── engine.js          # HyperFormula calculation engine & Excel 365 polyfills
        ├── grid.js            # Spreadsheet renderer, range overlays & selection frames
        ├── autocomplete.js    # Formula autocomplete, syntax hints & parameter ScreenTips
        ├── shortcuts.js       # Keyboard shortcuts (Ctrl+C/V/Z/Y) & fill-handle auto-fill
        ├── validator.js       # Answer validation, weak-spot tracking & .xlsx upload
        ├── navigation.js      # Home/Lab/History views, tier/stage switching & explanations
        ├── events.js          # Search suggestions, toolbar actions, theme toggle & listeners
        └── app.js             # Application bootstrap & initialization
```

---

## 🏢 Real-World Business Scenarios

The 90-formula curriculum covers practical business workflows across key categories:

- **Math & Financial**: `SUM` (P&L rollup), `ROUND` (GST invoice tax), `SUMPRODUCT` (multi-array weighted valuation), `INDIRECT` (dynamic range selector), `OFFSET` (trailing moving averages).
- **Logical & Underwriting**: `IF`, `AND` (loan underwriting), `OR` (support ticket escalation), `NOT` (active subscription billing), `IFNA` & `IFERROR` (safe lookups & margins), `SWITCH` (regional tax brackets).
- **Text & Data Cleansing**: `TRIM` & `PROPER` (CRM lead normalization), `LEFT`/`RIGHT`/`MID` (badge & product code parsing), `REPLACE` (PCI-DSS card masking), `SUBSTITUTE` (SEO URL slugs), `TEXTJOIN` & `TEXTSPLIT`.
- **Date & SLA Tracking**: `TODAY` & `NOW` (invoice aging & SLA monitoring), `NETWORKDAYS` & `WORKDAY` (billable capacity & delivery dates), `EOMONTH` (fiscal quarter-end billing).
- **Lookups & Matrix Intersections**: `VLOOKUP`, `HLOOKUP`, `INDEX` + `MATCH` (two-way matrix lookups), `XLOOKUP` (reverse lookups with fallback).
- **Dynamic Array & Excel 365**: `FILTER`, `HSTACK`, `VSTACK`, `RANDARRAY`, `TOCOLS`, `TOROWS`, `CHOOSECOLS`, `CHOOSEROWS`, `ARRAYTOTEXT`.

---

## 🎨 Brand Asset Integration

- **Browser Favicon & Touch Icon**: `assets/images/favicon.png` and `assets/images/logo-icon.png` in `<head>`.
- **Top Navigation Bar**: `assets/images/logo-icon.png` paired with the **Master Mindz — Excel Formula Mastery Lab** header.
- **Lab Overview Card**: `assets/images/logo.png` in the Formula Lab sidebar overview card.

---

## 🚀 How to Run & Deploy

No build step or Node package installation is required:
- Open **`index.html`** directly in any modern browser (Chrome, Edge, Firefox, Safari).
- Or serve locally with any static web server:
  ```bash
  npx serve .
  # or
  python -m http.server 8080
  ```
- **GitHub Pages**: Pushing to `main` automatically deploys the static site via [`.github/workflows/static.yml`](.github/workflows/static.yml).
