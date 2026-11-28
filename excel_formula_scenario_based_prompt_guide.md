# Master Prompt & Real-World Scenario Guide for All 81 Excel Formulas

Use the **Master Prompt** below whenever you want to upgrade or expand your **Excel Formula Mastery Lab** (`excel_formula_mastery_lab.html`) with rich, real-world business scenarios where formulas are combined naturally (such as `=SUM(INDIRECT(...))`, `=INDEX(MATCH(...))`, `=IF(AND(...))`, and `=FILTER(..., XLOOKUP(...))`).

---

## 1. Copy-Paste Master Prompt to Upgrade All Exercises into Real-World Scenarios

> **Copy and paste this prompt directly into the chat whenever you are ready to apply these upgrades to your HTML app:**
>
> "Upgrade all 81 formula exercises in `excel_formula_mastery_lab.html` from isolated single-cell syntax drills into realistic, scenario-based business exercises where formulas are combined with real-world helper functions (for example, `=SUM(INDIRECT(B2))` for dynamic range summing, `=IF(AND(...), ..., ...)` for multi-condition sales commissions, `=INDEX(..., MATCH(...))` for two-way HR lookups, `=SUMIFS(..., EOMONTH(...))` for monthly financial rollups, and `=FILTER(..., ISNUMBER(SEARCH(...)))` for live dashboard search). Keep every target cell and drag-fill output column completely empty, keep generic `A1` examples in the Example Usage box, and validate both the calculated values and formula keywords."

---

## 2. Complete Scenario Blueprint Across All 8 Formula Categories

### A. Math & Others (16 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`SUM`** | **Quarterly P&L Rollup:** Sum regional revenue blocks and subtract returns. | `=SUM(D2:D6) - SUM(E2:E6)` |
| **`SUMIF`** | **Category Expense Audit:** Sum all expenses tagged `"Cloud"` across a ledger. | `=SUMIF(B2:B10, "Cloud", D2:D10)` |
| **`SUMIFS`** | **Multi-Criteria Sales Commission:** Sum revenue for `"South"` region where status is `"Paid"` and units `>= 20`. | `=SUMIFS(F2:F10, B2:B10, "South", G2:G10, "Paid", D2:D10, ">=20")` |
| **`SUMPRODUCT`** | **Weighted Invoice Valuation:** Calculate total order revenue (`Units * Unit Price * (1 - Discount%)`) without helper columns. | `=SUMPRODUCT(C2:C6, D2:D6, 1-E2:E6)` |
| **`NUMBERVALUE`** | **European Bank Statement Cleanup:** Parse `"1.450,80"` into a real number and add 18% GST. | `=NUMBERVALUE(B2, ",", ".") * 1.18` |
| **`CHAR`** | **Multi-Line Mailing Label Builder:** Combine Name, Street, and City separated by line breaks (`CHAR(10)`). | `=A2 & CHAR(10) & B2 & CHAR(10) & C2` |
| **`UNICODE`** | **Data Encoding Validator:** Verify the starting character code of imported product SKUs. | `=UNICODE(LEFT(A2, 1))` |
| **`UNICHAR`** | **KPI Status Star Rating:** Render dynamic visual stars (`★`) based on customer satisfaction score. | `=REPT(UNICHAR(9733), B2)` |
| **`RAND`** | **A/B Test Traffic Splitter:** Assign `"Group A"` or `"Group B"` randomly to incoming leads. | `=IF(RAND()<0.5, "Group A", "Group B")` |
| **`RANDBETWEEN`** | **Dynamic 6-Digit OTP Generator:** Generate a random security code prefixed with `"OTP-"`. | `="OTP-" & RANDBETWEEN(100000, 999999)` |
| **`HYPERLINK`** | **Dynamic Support Ticket Launcher:** Build clickable ticket links from base URL + Ticket ID. | `=HYPERLINK("https://helpdesk.io/" & A2, "Open " & A2)` |
| **`OFFSET`** | **Rolling 3-Month Moving Average:** Average the last 3 months of sales dynamically from an anchor cell. | `=AVERAGE(OFFSET(B1, COUNTA(B2:B10)-2, 0, 3, 1))` |
| **`INDIRECT`** | **Dynamic Range Sum Selector:** Sum a range whose text address (`"D2:D6"` or `"F2:F6"`) is chosen in dropdown `B2`. | `=SUM(INDIRECT(B2))` |
| **`ROW`** | **Dynamic Auto-Numbered Invoice S.No:** Generate sequential serial numbers (`1, 2, 3...`) that never break when rows are deleted. | `=ROW(A2) - ROW($A$1)` |
| **`COLUMN`** | **Dynamic VLOOKUP Column Indexer:** Automatically increment `col_index_num` as you drag `VLOOKUP` across columns. | `=VLOOKUP($A2, $A$10:$F$20, COLUMN(B1), FALSE)` |
| **`ROUND`** | **GST & Invoice Rounding:** Calculate 18% GST on subtotal and round to 2 decimal places. | `=ROUND(B2 * 0.18, 2)` |

---

### B. Logical (7 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`IF`** | **Tiered Bonus Eligibility:** Award a 10% bonus if Sales exceed target, otherwise 0. | `=IF(C2>B2, C2*0.10, 0)` |
| **`AND`** | **Loan Underwriting Approval:** Approve only if Credit Score `>= 720` AND Debt-to-Income `< 0.35`. | `=IF(AND(B2>=720, C2<0.35), "Approved", "Review")` |
| **`OR`** | **Escalation Alert Trigger:** Flag orders if Status is `"Delayed"` OR Priority is `"VIP"`. | `=IF(OR(B2="Delayed", C2="VIP"), "Escalate", "Normal")` |
| **`NOT`** | **Active Subscriber Filter:** Calculate renewal fee for all users who are NOT `"Cancelled"`. | `=IF(NOT(B2="Cancelled"), C2, 0)` |
| **`IFNA`** | **Graceful HR Directory Lookup:** Look up Employee ID and return `"Contractor"` instead of `#N/A` if missing. | `=IFNA(VLOOKUP(E2, $A$2:$C$6, 2, FALSE), "Contractor")` |
| **`IFERROR`** | **Safe Unit Margin Calculator:** Compute `(Revenue - Cost) / Revenue` without `#DIV/0!` on zero-revenue rows. | `=IFERROR((B2-C2)/B2, 0)` |
| **`SWITCH`** | **Regional Tax Rate Mapper:** Map region codes (`"TN"`, `"KA"`, `"MH"`) to tax rates and multiply by subtotal. | `=C2 * SWITCH(B2, "TN", 0.18, "KA", 0.18, "MH", 0.12, 0.05)` |

---

### C. Text (19 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`TEXT`** | **Executive Summary Sentence:** Embed formatted currency and dates inside a narrative KPI headline. | `="Q4 Revenue closed at " & TEXT(B2, "$#,##0") & " on " & TEXT(C2, "dd-mmm-yyyy")` |
| **`TRIM`** | **CRM Contact Deduplication:** Strip messy spaces and standardize casing before matching contacts. | `=PROPER(TRIM(A2))` |
| **`CLEAN`** | **ERP Log Sanitizer:** Strip non-printable line breaks and extra spaces from imported ERP descriptions. | `=TRIM(CLEAN(A2))` |
| **`LEFT`** | **Department Code Extractor:** Extract the 3-letter prefix from employee badges (`"FIN-1042"`) and map department. | `=IF(LEFT(A2, 3)="FIN", "Finance", "Operations")` |
| **`RIGHT`** | **Fiscal Year Suffix Extractor:** Pull the 4-digit year from the end of contract IDs (`"CTR-BLR-2026"`). | `=VALUE(RIGHT(A2, 4))` |
| **`MID`** | **Product Batch Parser:** Extract the 4-digit plant code from the middle of serial `"PRD-4092-IND"`. | `=MID(A2, 5, 4)` |
| **`UPPER`** | **Standardized Coupon Code Generator:** Combine cleaned customer last name + year in all-caps. | `=UPPER(TRIM(B2)) & "2026"` |
| **`PROPER`** | **Customer Name Formatter:** Normalize all-caps or lowercase CRM entries (`"ANANYA SHARMA"` -> `"Ananya Sharma"`). | `=PROPER(TRIM(A2))` |
| **`LOWER`** | **Corporate Email Generator:** Build `firstname.lastname@corp.com` in lowercase from name columns. | `=LOWER(TRIM(A2) & "." & TRIM(B2) & "@corp.com")` |
| **`REPLACE`** | **PCI-DSS Credit Card Masking:** Mask digits 5–12 of a 16-digit card number with `"XXXX-XXXX"`. | `=REPLACE(A2, 6, 9, "XXXX-XXXX")` |
| **`SUBSTITUTE`** | **URL Slug Generator:** Convert product titles (`"Excel Mastery Pro"`) into lowercase hyphenated URL slugs. | `=LOWER(SUBSTITUTE(TRIM(A2), " ", "-"))` |
| **`REPT`** | **In-Cell Progress Bar:** Visualize completion percentage (`0%–100%`) using repeated block characters. | `=REPT("█", ROUND(B2*10, 0))` |
| **`FIND`** | **Domain Length Calculator:** Locate `"@"` in an email address to measure username character length. | `=FIND("@", A2) - 1` |
| **`SEARCH`** | **Keyword Ticket Classifier:** Detect `"urgent"` (case-insensitive) inside support subject lines. | `=IF(ISNUMBER(SEARCH("urgent", A2)), "High Priority", "Standard")` |
| **`CONCAT`** | **Full Shipping Address Builder:** Combine Street, City, and PIN code into a single formatted string. | `=CONCAT(A2, ", ", B2, " - ", C2)` |
| **`FORMULATEXT`** | **Model Audit Documentation:** Display the live formula used in the Total cell next to it for peer review. | `=FORMULATEXT(F7)` |
| **`TEXTJOIN`** | **Comma-Separated Attendee List:** Join all confirmed attendees while skipping blank rows. | `=TEXTJOIN(", ", TRUE, B2:B8)` |
| **`TEXTSPLIT` / `TEXTTOSPLIT`** | **CSV Payload Parser:** Split `"ORD-901|Chennai|24500"` into separate Order, City, and Amount columns. | `=TEXTSPLIT(A2, "|")` |
| **`TEXTAFTER`** | **Email Domain Extractor:** Extract everything after `"@"` to group leads by company domain. | `=LOWER(TEXTAFTER(A2, "@"))` |
| **`TEXTBEFORE`** | **Username Extractor:** Extract the handle before `"@"` from corporate email addresses. | `=TEXTBEFORE(A2, "@")` |

---

### D. Date & Time (10 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`NOW`** | **SLA Breach Timer:** Compare ticket creation timestamp against current `NOW()` time. | `=IF((NOW()-B2)*24 > 4, "SLA Breached", "On Track")` |
| **`TODAY`** | **Invoice Aging Bucket:** Calculate overdue days from Due Date (`B2`) to `TODAY()`. | `=MAX(0, TODAY() - B2)` |
| **`DATEVALUE`** | **Text-to-Date SLA Calculator:** Convert imported ISO text dates (`"2026-11-01"`) and add 30 payment days. | `=DATEVALUE(A2) + 30` |
| **`TIMEVALUE`** | **Shift Hours Calculator:** Convert text clock-in/clock-out times (`"09:00"`, `"17:30"`) into total hours worked. | `=(TIMEVALUE(B2) - TIMEVALUE(A2)) * 24` |
| **`MONTH`** | **Q1–Q4 Quarter Classifier:** Extract the month number from an order date to assign fiscal quarter. | `="Q" & ROUNDUP(MONTH(A2)/3, 0)` |
| **`DAY`** | **Mid-Month Billing Cycle Check:** Identify invoices issued on or after the 15th of any month. | `=IF(DAY(A2)>=15, "Cycle B", "Cycle A")` |
| **`YEAR`** | **YoY Cohort Filter:** Sum revenue only for transactions occurring in year `2026`. | `=IF(YEAR(A2)=2026, B2, 0)` |
| **`NETWORKDAYS` / `NETWORKINGDAYS`** | **Project Sprint Capacity:** Count business days between Kickoff and Delivery and multiply by 8 hrs/day. | `=NETWORKDAYS(B2, C2) * 8` |
| **`WORKDAY`** | **Logistics Dispatch Date:** Calculate the exact shipping date 5 business days after order confirmation. | `=WORKDAY(B2, 5)` |
| **`EOMONTH`** | **Subscription Billing End-Date:** Calculate the last day of the month 3 months after signup date. | `=EOMONTH(B2, 3)` |

---

### E. Lookups (5 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`VLOOKUP`** | **Dynamic Order Price Calculator:** Look up unit price from a rate card and multiply by ordered quantity. | `=VLOOKUP(B2, $A$10:$D$15, 3, FALSE) * C2` |
| **`HLOOKUP`** | **Quarterly Tier Discount Lookup:** Look up discount % horizontally across Q1–Q4 headers and apply to spend. | `=B5 * (1 - HLOOKUP(A5, $B$1:$E$2, 2, FALSE))` |
| **`XLOOKUP`** | **Reverse-Column ID & Salary Lookup:** Look up an Employee Name (right column) to retrieve their ID (left column) with fallback. | `=XLOOKUP(F2, $C$2:$C$6, $A$2:$A$6, "Not Found")` |
| **`INDEX`** | **Two-Way Matrix Pricing Lookup:** Combine `INDEX` with two `MATCH` functions to intersect Product row and Region column. | `=INDEX($B$2:$E$6, MATCH(H2, $A$2:$A$6, 0), MATCH(I2, $B$1:$E$1, 0))` |
| **`MATCH`** | **Dynamic Column Position Finder:** Find which column header matches `"Revenue"` so `INDEX` never breaks if columns move. | `=INDEX($A$2:$F$6, 2, MATCH("Revenue", $A$1:$F$1, 0))` |

---

### F. Statistical (13 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`MIN`** | **Lowest Vendor Bid Highlight:** Compare unit quote against the lowest bid (`MIN`) to compute variance. | `=B2 - MIN($B$2:$B$6)` |
| **`MAX`** | **% of Peak Performance:** Express each rep's revenue as a percentage of the top performer (`MAX`). | `=B2 / MAX($B$2:$B$6)` |
| **`AVERAGE`** | **Above-Average Performance Flag:** Flag stores beating the regional average sales. | `=IF(B2 > AVERAGE($B$2:$B$6), "Outperformer", "Below Avg")` |
| **`COUNT`** | **Numeric Audit Completion %:** Divide completed numeric scores (`COUNT`) by total rows (`COUNTA`). | `=COUNT(B2:B10) / COUNTA(A2:A10)` |
| **`COUNTA`** | **Active Headcount Counter:** Count all filled employee rows excluding header row. | `=COUNTA(A2:A20)` |
| **`COUNTBLANK`** | **Data Completeness Alert:** Alert the user if any mandatory phone numbers are missing (`COUNTBLANK > 0`). | `=IF(COUNTBLANK(C2:C10)>0, "Missing Data", "Complete")` |
| **`COUNTIF`** | **SLA Compliance Rate:** Compute percentage of tickets marked `"Resolved"` out of total tickets. | `=COUNTIF(C2:C10, "Resolved") / COUNTA(C2:C10)` |
| **`COUNTIFS`** | **High-Value Paid Deal Counter:** Count `"Paid"` orders in `"South"` with revenue `> 5000`. | `=COUNTIFS(B2:B10, "South", G2:G10, "Paid", F2:F10, ">5000")` |
| **`AVERAGEIFS`** | **Departmental Salary Benchmark:** Compute average salary for `"Engineering"` staff with `>= 3` years tenure. | `=AVERAGEIFS(E2:E10, C2:C10, "Engineering", D2:D10, ">=3")` |
| **`MINIFS` / `MINIF`** | **Fastest Delivery by Carrier:** Find the minimum transit days for carrier `"BlueDart"` in `"Metro"` zone. | `=MINIFS(E2:E10, B2:B10, "BlueDart", C2:C10, "Metro")` |
| **`MAXIFS`** | **Peak Regional Deal Size:** Find the highest deal value closed in `"West"` during `"Q4"`. | `=MAXIFS(F2:F10, B2:B10, "West", C2:C10, "Q4")` |
| **`SMALL`** | **Bottom-2 Latency Average:** Average the 1st and 2nd fastest server response times. | `=AVERAGE(SMALL(B2:B6, 1), SMALL(B2:B6, 2))` |
| **`LARGE`** | **Top-3 Sales Leaderboard Sum:** Sum the 1st, 2nd, and 3rd highest deals in the pipeline. | `=LARGE(F2:F10, 1) + LARGE(F2:F10, 2) + LARGE(F2:F10, 3)` |

---

### G. Array (11 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`FILTER`** | **Live Dashboard Search & Filter:** Filter orders matching both `"Paid"` status and revenue `>= 6000`. | `=FILTER(A2:F6, (G2:G6="Paid")*(F2:F6>=6000), "No Matches")` |
| **`HSTACK`** | **Executive Summary Table Builder:** Combine non-adjacent columns (`Order ID` + `Revenue` + `Status`) into one report block. | `=HSTACK(A2:A6, F2:G6)` |
| **`VSTACK`** | **Multi-Region Table Consolidation:** Append North Region rows and South Region rows into one unified ledger. | `=VSTACK(A2:D4, A7:D9)` |
| **`RANDARRAY`** | **Monte Carlo Demand Simulator:** Generate a 5x3 matrix of simulated daily demand between 50 and 200 units. | `=RANDARRAY(5, 3, 50, 200, TRUE)` |
| **`TOCOLS`** | **2D Roster Flattener:** Convert a multi-column shift schedule (`B2:D5`) into a single vertical list for `COUNTA`. | `=COUNTA(TOCOLS(B2:D5, 1))` |
| **`TOROWS`** | **Horizontal Tag Header Generator:** Flatten a 2D category matrix into a single horizontal banner row. | `=TOROWS(A2:B4, 1)` |
| **`ARRAYTOTEXT`** | **Audit Trail Serializer:** Serialize a filtered list of high-value Order IDs into a single summary string. | `=ARRAYTOTEXT(FILTER(A2:A6, F2:F6>=7000))` |
| **`CHOOSE`** | **Dynamic Scenario Model Switcher:** Switch between Base (`1`), Bull (`2`), and Bear (`3`) growth rates in a forecast. | `=B2 * (1 + CHOOSE($E$1, 0.08, 0.18, -0.04))` |
| **`CHOOSECOLS`** | **Client-Facing Export View:** Extract only columns `1` (Order ID), `2` (Region), and `6` (Revenue) from raw data. | `=CHOOSECOLS(A2:G6, 1, 2, 6)` |
| **`CHOOSEROWS`** | **First & Last Record Snapshot:** Extract the 1st row and last row (`-1`) from a sorted performance table. | `=CHOOSEROWS(A2:F6, 1, -1)` |
| **`TRANSPOSE`** | **Cross-Tab Report Orientation:** Rotate a vertical KPI summary table (`A2:B5`) into horizontal columns. | `=TRANSPOSE(A2:B5)` |

---

### H. Information (8 Formulas)
| Formula | Real-World Business Scenario | Combined Scenario Formula |
| :--- | :--- | :--- |
| **`ADDRESS`** | **Dynamic Cell Pointer for `INDIRECT`:** Build a cell address from `MATCH` row & column numbers and fetch its value. | `=INDIRECT(ADDRESS(MATCH("ORD-03", A1:A6, 0), 6))` |
| **`CELL`** | **Dynamic Sheet Audit Header:** Return the exact cell address (`"$F$7"`) of the grand total cell for model checks. | `=CELL("address", F7)` |
| **`INFO`** | **Environment Diagnostic Banner:** Display the active workbook recalculation mode (`"Automatic"`). | `="Recalc Mode: " & INFO("recalc")` |
| **`ISERROR`** | **Data Quality Error Counter:** Check if a calculation cell contains any error before publishing. | `=IF(ISERROR(B2/C2), "Check Inputs", B2/C2)` |
| **`ISNUMBER`** | **Keyword Match Boolean Converter:** Convert `SEARCH("Cloud", C2)` into a clean `TRUE`/`FALSE` flag. | `=ISNUMBER(SEARCH("Cloud", C2))` |
| **`ISNONTEXT`** | **Numeric/Blank Guardrail:** Flag rows where a required text description was accidentally entered as a number. | `=IF(ISNONTEXT(B2), "Invalid Text", "OK")` |
| **`ISNA`** | **Missing SKU Flag:** Detect `#N/A` from `VLOOKUP` to trigger a `"New SKU Needed"` workflow. | `=IF(ISNA(VLOOKUP(E2, A2:B6, 2, FALSE)), "New SKU Needed", "Exists")` |
| **`ISTEXT`** | **Text Input Validation:** Verify that the Region field contains text rather than numeric codes. | `=IF(ISTEXT(B2), UPPER(B2), "Invalid Region")` |