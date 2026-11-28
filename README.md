# Excel Formula Mastery Lab

An interactive, browser-based Excel formula trainer featuring a **3-Stage Difficulty Progression (Normal → Medium → Hard)** across all 90 formula exercises, powered by **HyperFormula** and **SheetJS**.

---

## 🎯 3-Stage Difficulty Switcher

Every formula exercise (SUM, SUMIF, SUMIFS, IF, VLOOKUP, XLOOKUP, INDIRECT, FILTER, etc.) features an integrated 3-stage difficulty ladder directly inside its exercise card:

1. **Stage 1 — Normal (Straightforward Syntax)**:
   - Direct, pure single-function drill teaching canonical formula mechanics (e.g. `=SUM(F2:F6)`, `=SUMIF(C2:C6, "Cloud", F2:F6)`, `=VLOOKUP(B2, A10:D14, 3, FALSE)`).
2. **Stage 2 — Medium (Two-Function Combination)**:
   - Practical pairing of the primary function with an operational helper function (e.g. `=SUM(D2:D6) - SUM(E2:E6)`, `=VLOOKUP(B2, $A$10:$D$14, 3, FALSE) * C2`, `=IF(AND(B2>=720, C2<0.35), "Approved", "Review")`).
3. **Stage 3 — Hard (Multi-Function Dynamic Scenario)**:
   - Multi-step, real-world business scenario chaining 3 or more functions dynamically (e.g. dynamic trailing moving sums with `=SUM(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))`, two-way matrix lookups with `=INDEX(B2:E6, MATCH(H2, A2:A6, 0), MATCH(I2, B1:E1, 0))`, or multi-condition array filters with `=FILTER(A2:F6, (G2:G6="Paid")*(F2:F6>=6000), "No Matches")`).

### Key Interaction & Validation Rules:
- **Zero Pre-Filled Answers**: Target formula cells and drag-fill columns are strictly initialized empty (`""`).
- **Unspoiled Syntax Screentips**: The Example Usage box displays clean generic A1 syntax (e.g., `=SUM(A1:A10)`, `=VLOOKUP(lookup_value, table_array, col_index, [range_lookup])`) so that answers are never spoiled before clicking "Reveal Answer Formula".
- **Dynamic Floating Toast Validation**: Clicking **Check Answer** or pressing **Ctrl+Enter** evaluates the spreadsheet against the target stage, validates evaluated outputs (including all drag-fill rows) and required keyword syntax, displays an animated success badge, and surfaces a prominent **Next Stage →** button that advances directly to the next stage upon completion.

---

## 📁 Project Architecture & Structure

```
excel_mastery_lab/
├── index.html                                   # Primary application entry point
├── excel_formula_mastery_lab.html               # Backwards-compatible legacy entry point
├── excel_formula_scenario_based_prompt_guide.md # Scenario blueprint reference guide
├── README.md                                    # Project documentation & reference
└── assets/
    ├── css/
    │   └── styles.css                           # Excel grid, marching ants, selection overlays & scrollbars
    ├── images/
    │   ├── favicon.png                          # 64x64 browser tab icon
    │   ├── logo-icon.png                        # 160x160 app brand mark (used in navbar & footer)
    │   └── logo.png                             # 737x635 high-resolution brand logo (used in overview card)
    └── js/
        ├── curriculum-data.js                   # Scenario-based formula exercises, datasets & 3-stage curriculum
        ├── state.js                             # Reactive application state, undo/redo history stacks
        ├── dom.js                               # Centralized DOM element queries and references
        ├── helpers.js                           # Cell coordinates, A1 reference parsing, matrix math
        ├── engine.js                            # HyperFormula calculation engine & Excel 365 polyfills
        ├── grid.js                              # Spreadsheet table renderer, range overlays & selection frames
        ├── autocomplete.js                      # Excel formula autocomplete, syntax hints & parameter screentips
        ├── shortcuts.js                         # Keyboard shortcuts (Ctrl+C/V/Z/Y), fill handle drag logic
        ├── validator.js                         # Answer validation, tolerance checks & .xlsx workbook upload
        ├── navigation.js                        # Compact formula navigation (Prev/Next), stage switcher & step-by-step explanations
        ├── events.js                            # Toolbar action buttons, theme toggler & window listeners
        └── app.js                               # Application bootstrap, DOM init & lifecycle runner
```

---

## 🏢 Real-World Business Scenarios

All exercises have been upgraded from isolated single-cell drills into realistic, multi-function business scenarios as outlined in the blueprint:

- **Math & Financial**:
  - `SUM`: Quarterly P&L rollup combining gross revenue and subtracting returns (`=SUM(D2:D6) - SUM(E2:E6)`).
  - `ROUND`: GST tax calculations on invoice subtotals (`=ROUND(B2 * 0.18, 2)`).
  - `SUMPRODUCT`: Multi-array weighted net valuation (`=SUMPRODUCT(C2:C6, D2:D6, E2:E6)`).
  - `INDIRECT`: Dynamic range total selector (`=SUM(INDIRECT(B2))`).
  - `OFFSET`: Dynamic 3-month moving average of trailing sales (`=AVERAGE(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))`).
- **Logical & Underwriting**:
  - `IF`: Tiered sales performance bonus calculations (`=IF(C2>B2, C2*0.10, 0)`).
  - `AND`: Loan underwriting approval combining Credit Score & DTI (`=IF(AND(B2>=720, C2<0.35), "Approved", "Review")`).
  - `OR`: Support ticket escalation routing (`=IF(OR(B2="Delayed", C2="VIP"), "Escalate", "Normal")`).
  - `NOT`: Subscription renewal billing for non-cancelled accounts (`=IF(NOT(B2="Cancelled"), C2, 0)`).
  - `IFNA` & `IFERROR`: Graceful lookup fallbacks and safe profit margin calculators.
  - `SWITCH`: Multi-state regional tax bracket mapper (`=C2 * SWITCH(B2, "TN", 0.18, "KA", 0.18, "MH", 0.12, 0.05)`).
- **Text & Data Cleansing**:
  - `TRIM` & `PROPER`: CRM lead name deduplication and capitalization (`=PROPER(TRIM(A2))`).
  - `LEFT`, `RIGHT`, `MID`: Department badge classifiers, contract expiry year extraction, and product plant code parsing.
  - `REPLACE`: PCI-DSS payment card masking (`=REPLACE(A2, 6, 9, "XXXX-XXXX")`).
  - `SUBSTITUTE`: SEO URL slug generation (`=LOWER(SUBSTITUTE(TRIM(A2), " ", "-"))`).
  - `TEXTJOIN` & `TEXTSPLIT`: Attendance roster joining and pipe-delimited database payload parsing.
- **Date & SLA Tracking**:
  - `TODAY` & `NOW`: Overdue invoice aging buckets and SLA breach monitoring.
  - `NETWORKDAYS` & `WORKDAY`: Project billable capacity (8 hrs/day) and scheduled delivery dates.
  - `EOMONTH`: Fiscal quarter-end billing renewal dates.
- **Lookups & Matrix Intersections**:
  - `VLOOKUP`: Dynamic rate card order valuation.
  - `HLOOKUP`: Horizontal quarterly tier discount application.
  - `INDEX` + `MATCH`: Two-way matrix rate lookup intersecting Product row and Region column.
  - `XLOOKUP`: Leftward reverse column lookups with custom fallback.
- **Dynamic Array & Excel 365**:
  - `FILTER`, `HSTACK`, `VSTACK`, `RANDARRAY`, `TOCOLS`, `TOROWS`, `CHOOSECOLS`, `CHOOSEROWS`, `ARRAYTOTEXT`.

---

## 🎨 Asset & Logo Integration

The application integrates brand assets in standard locations:

1. **Browser Favicon & Touch Icon**:
   - `assets/images/favicon.png` bound to `<link rel="icon">` in `<head>`.
   - `assets/images/logo-icon.png` bound to `<link rel="apple-touch-icon">`.
2. **Top Navigation Bar Brand Header**:
   - `assets/images/logo-icon.png` rendered with a styled container in the top navigation header alongside the curriculum title and badge.
3. **Lab Overview & Curriculum Card**:
   - `assets/images/logo.png` featured in the left sidebar overview card for brand recognition.
4. **Application Footer**:
   - `assets/images/logo-icon.png` featured in the bottom footer alongside engine attributions.

---

## 🚀 How to Run

No build step or Node package installation is required:
- Simply double-click **`index.html`** or **`excel_formula_mastery_lab.html`** to run directly in any modern browser (Chrome, Edge, Firefox, Safari).
- Or serve using any static web server:
  ```bash
  npx serve .
  # or
  python -m http.server 8080
  ```
