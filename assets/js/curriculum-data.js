// =========================================================================
// 1. COMPLETE 90-FUNCTION CURRICULUM WITH 3-STAGE DIFFICULTY SWITCHER
// =========================================================================

const DS_SALES = [
  [
    "Order ID",
    "Region",
    "Category",
    "Units",
    "Unit Price",
    "Revenue",
    "Status",
    "Notes"
  ],
  [
    "ORD-01",
    "North",
    "Cloud",
    10,
    200,
    2000,
    "Paid",
    "Standard"
  ],
  [
    "ORD-02",
    "South",
    "Cloud",
    25,
    300,
    7500,
    "Paid",
    "Priority"
  ],
  [
    "ORD-03",
    "South",
    "Hardware",
    15,
    400,
    6000,
    "Pending",
    "Follow-up"
  ],
  [
    "ORD-04",
    "West",
    "Cloud",
    30,
    250,
    7500,
    "Paid",
    "VIP"
  ],
  [
    "ORD-05",
    "North",
    "Hardware",
    20,
    150,
    3000,
    "Cancelled",
    "Refund"
  ],
  [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  ]
];

const DS_SALES_FILL = [
  [
    "Order ID",
    "Region",
    "Category",
    "Units",
    "Unit Price",
    "Revenue",
    "Status",
    "Result"
  ],
  [
    "ORD-01",
    "North",
    "Cloud",
    10,
    200,
    2000,
    "Paid",
    ""
  ],
  [
    "ORD-02",
    "South",
    "Cloud",
    25,
    300,
    7500,
    "Paid",
    ""
  ],
  [
    "ORD-03",
    "South",
    "Hardware",
    15,
    400,
    6000,
    "Pending",
    ""
  ],
  [
    "ORD-04",
    "West",
    "Cloud",
    30,
    250,
    7500,
    "Paid",
    ""
  ],
  [
    "ORD-05",
    "North",
    "Hardware",
    20,
    150,
    3000,
    "Cancelled",
    ""
  ],
  [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  ]
];

const DS_TEXT = [
  [
    "Raw Input",
    "First Name",
    "Last Name",
    "Code",
    "Email",
    "Result"
  ],
  [
    "   excel   mastery  ",
    "Ananya",
    "Sharma",
    "INV-2026-88",
    "ananya@corp.com",
    ""
  ],
  [
    "Hello\u0007World",
    "Rohan",
    "Verma",
    "SKU-4091-PRO",
    "rohan@corp.com",
    ""
  ],
  [
    "  clean  code   ",
    "Priya",
    "Nair",
    "PRD-1024-EXP",
    "priya@corp.com",
    ""
  ]
];

const DS_DATES = [
  [
    "Task",
    "Start Date",
    "End Date",
    "Days",
    "Result"
  ],
  [
    "Sprint Kickoff",
    "2026-03-02",
    "2026-03-27",
    10,
    ""
  ],
  [
    "Client Review",
    "2026-04-06",
    "2026-04-30",
    15,
    ""
  ],
  [
    "Security Audit",
    "2026-05-04",
    "2026-05-29",
    20,
    ""
  ]
];

const DS_LOOKUP = [
  [
    "Emp ID",
    "Name",
    "Department",
    "Salary",
    "",
    "Search Name",
    "Result ID"
  ],
  [
    "E-101",
    "Aarav Patel",
    "Engineering",
    95000,
    "",
    "Sneha Menon",
    ""
  ],
  [
    "E-102",
    "Divya Rao",
    "Sales",
    72000,
    "",
    "Aarav Patel",
    ""
  ],
  [
    "E-103",
    "Karthik Iyer",
    "Marketing",
    68000,
    "",
    "Divya Rao",
    ""
  ],
  [
    "E-104",
    "Sneha Menon",
    "Engineering",
    105000,
    "",
    "",
    ""
  ],
  [
    "E-105",
    "Vikram Das",
    "Sales",
    80000,
    "",
    "",
    ""
  ]
];

const ALL_EXERCISES = [
  {
    "id": "SUM",
    "tier": "Basic",
    "category": "Math & Others",
    "params": [
      "number1",
      "[number2]",
      "..."
    ],
    "syntax": "=SUM(number1, [number2], ...)",
    "example": "=SUM(A1:A10)",
    "explanation": "Quarterly P&L Rollup: Adds numeric ranges and subtracts returns to calculate net revenue.",
    "task": "Enter a formula using <code>SUM</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 5
    },
    "solution": "=SUM(D2:D6) - SUM(E2:E6)",
    "expected": 24750,
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Gross Revenue",
        "Returns",
        "Net Total"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        2000,
        150,
        ""
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        7500,
        500,
        ""
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        6000,
        200,
        ""
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        7500,
        300,
        ""
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        3000,
        100,
        ""
      ],
      [
        "Total Net",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Pure, direct single-function usage to sum numbers across a range.",
        "task": "Enter a formula using <code>SUM</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUM(F2:F6)",
        "expected": 26000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, calculate the total <strong>Revenue</strong> across orders <strong>F2:F6</strong>.",
        "expectedOutcome": "26,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Quarterly P&L Rollup: Sum regional gross revenue blocks and subtract returns.",
        "task": "Enter a formula using <code>SUM</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUM(D2:D6) - SUM(E2:E6)",
        "expected": 24750,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Gross Revenue",
            "Returns",
            "Net Total"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            2000,
            150,
            ""
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            7500,
            500,
            ""
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            6000,
            200,
            ""
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            7500,
            300,
            ""
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            3000,
            100,
            ""
          ],
          [
            "Total Net",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, calculate total <strong>Net Revenue</strong> by summing Gross Revenue (<strong>D2:D6</strong>) and subtracting total Returns (<strong>E2:E6</strong>).",
        "expectedOutcome": "24,750"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Rolling Trailing Total: Combine SUM, OFFSET, and COUNTA to dynamically sum the latest 3 recorded months.",
        "task": "Enter a formula using <code>SUM</code> in cell <strong>E2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 4
        },
        "solution": "=SUM(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))",
        "expected": 66000,
        "grid": [
          [
            "Month",
            "Sales Revenue",
            "",
            "Metric",
            "Value"
          ],
          [
            "Jan",
            12000,
            "",
            "Latest 3M Sum",
            ""
          ],
          [
            "Feb",
            15000,
            "",
            "",
            ""
          ],
          [
            "Mar",
            18000,
            "",
            "",
            ""
          ],
          [
            "Apr",
            20000,
            "",
            "",
            ""
          ],
          [
            "May",
            22000,
            "",
            "",
            ""
          ],
          [
            "Jun",
            24000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>E2</strong>, dynamically sum the latest 3 recorded months (Apr–Jun) in <strong>B2:B7</strong> by combining <code>SUM</code> with <code>OFFSET</code> (anchored at <strong>B1</strong>) and <code>COUNTA</code> so the window shifts automatically as months are added.",
        "expectedOutcome": "66,000"
      }
    },
    "problemStatement": "In cell <strong>F7</strong>, calculate total <strong>Net Revenue</strong> by summing Gross Revenue (<strong>D2:D6</strong>) and subtracting total Returns (<strong>E2:E6</strong>).",
    "expectedOutcome": "24,750"
  },
  {
    "id": "ROUND",
    "tier": "Basic",
    "category": "Math & Others",
    "params": [
      "number",
      "num_digits"
    ],
    "syntax": "=ROUND(number, num_digits)",
    "example": "=ROUND(A1, 2)",
    "explanation": "GST & Invoice Rounding: Computes 18% GST tax on subtotals and rounds to 2 decimal places.",
    "task": "Enter a formula using <code>ROUND</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=ROUND(B2 * 0.18, 2)",
    "expected": 224.22,
    "expectedList": [
      224.22,
      160.98,
      379.62
    ],
    "grid": [
      [
        "Invoice",
        "Subtotal",
        "18% GST (Rounded)"
      ],
      [
        "INV-01",
        1245.67,
        ""
      ],
      [
        "INV-02",
        894.32,
        ""
      ],
      [
        "INV-03",
        2108.99,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ROUND.",
        "task": "Enter a formula using <code>ROUND</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=ROUND(B2 * 0.18, 2)",
        "expected": 224.22,
        "expectedList": [
          224.22,
          160.98,
          379.62
        ],
        "grid": [
          [
            "Invoice",
            "Subtotal",
            "18% GST (Rounded)"
          ],
          [
            "INV-01",
            1245.67,
            ""
          ],
          [
            "INV-02",
            894.32,
            ""
          ],
          [
            "INV-03",
            2108.99,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate <strong>18% GST</strong> (<code>0.18</code>) on the Subtotal in <strong>B2</strong> rounded to <strong>2 decimal places</strong>, then drag the fill handle down through <strong>C4</strong>.",
        "expectedOutcome": "224.22 (C2:C4 → 224.22, 160.98, 379.62)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "GST & Invoice Rounding: Computes 18% GST tax on subtotals and rounds to 2 decimal places.",
        "task": "Enter a formula using <code>ROUND</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=ROUND(B2 * 0.18, 2)",
        "expected": 224.22,
        "expectedList": [
          224.22,
          160.98,
          379.62
        ],
        "grid": [
          [
            "Invoice",
            "Subtotal",
            "18% GST (Rounded)"
          ],
          [
            "INV-01",
            1245.67,
            ""
          ],
          [
            "INV-02",
            894.32,
            ""
          ],
          [
            "INV-03",
            2108.99,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate <strong>18% GST</strong> (<code>0.18</code>) on the Subtotal in <strong>B2</strong> rounded to <strong>2 decimal places</strong>, then drag the fill handle down through <strong>C4</strong>.",
        "expectedOutcome": "224.22 (C2:C4 → 224.22, 160.98, 379.62)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ROUND.",
        "task": "Enter a formula using <code>ROUND</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=ROUND(B2 * 0.18, 2)",
        "expected": 224.22,
        "expectedList": [
          224.22,
          160.98,
          379.62
        ],
        "grid": [
          [
            "Invoice",
            "Subtotal",
            "18% GST (Rounded)"
          ],
          [
            "INV-01",
            1245.67,
            ""
          ],
          [
            "INV-02",
            894.32,
            ""
          ],
          [
            "INV-03",
            2108.99,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate <strong>18% GST</strong> (<code>0.18</code>) on the Subtotal in <strong>B2</strong> rounded to <strong>2 decimal places</strong>, then drag the fill handle down through <strong>C4</strong>.",
        "expectedOutcome": "224.22 (C2:C4 → 224.22, 160.98, 379.62)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, calculate <strong>18% GST</strong> (<code>0.18</code>) on the Subtotal in <strong>B2</strong> rounded to <strong>2 decimal places</strong>, then drag the fill handle down through <strong>C4</strong>.",
    "expectedOutcome": "224.22 (C2:C4 → 224.22, 160.98, 379.62)"
  },
  {
    "id": "RAND",
    "tier": "Basic",
    "category": "Math & Others",
    "params": [],
    "syntax": "=RAND()",
    "example": "=RAND()",
    "explanation": "A/B Test Traffic Splitter: Uses evenly distributed random decimals to assign variants 50/50.",
    "task": "Enter a formula using <code>RAND</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "solution": "=IF(RAND()<0.5, \"Group A\", \"Group B\")",
    "expectedType": "string",
    "grid": [
      [
        "Lead ID",
        "Channel",
        "Assigned Variant"
      ],
      [
        "LEAD-101",
        "Search Ads",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of RAND.",
        "task": "Enter a formula using <code>RAND</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=IF(RAND()<0.5, \"Group A\", \"Group B\")",
        "expectedType": "string",
        "grid": [
          [
            "Lead ID",
            "Channel",
            "Assigned Variant"
          ],
          [
            "LEAD-101",
            "Search Ads",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, assign the lead randomly to <code>\"Group A\"</code> or <code>\"Group B\"</code> using a 50/50 split (<code>RAND() &lt; 0.5</code>).",
        "expectedOutcome": "\"Group A\" or \"Group B\""
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "A/B Test Traffic Splitter: Uses evenly distributed random decimals to assign variants 50/50.",
        "task": "Enter a formula using <code>RAND</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=IF(RAND()<0.5, \"Group A\", \"Group B\")",
        "expectedType": "string",
        "grid": [
          [
            "Lead ID",
            "Channel",
            "Assigned Variant"
          ],
          [
            "LEAD-101",
            "Search Ads",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, assign the lead randomly to <code>\"Group A\"</code> or <code>\"Group B\"</code> using a 50/50 split (<code>RAND() &lt; 0.5</code>).",
        "expectedOutcome": "\"Group A\" or \"Group B\""
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using RAND.",
        "task": "Enter a formula using <code>RAND</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=IF(RAND()<0.5, \"Group A\", \"Group B\")",
        "expectedType": "string",
        "grid": [
          [
            "Lead ID",
            "Channel",
            "Assigned Variant"
          ],
          [
            "LEAD-101",
            "Search Ads",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, assign the lead randomly to <code>\"Group A\"</code> or <code>\"Group B\"</code> using a 50/50 split (<code>RAND() &lt; 0.5</code>).",
        "expectedOutcome": "\"Group A\" or \"Group B\""
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, assign the lead randomly to <code>\"Group A\"</code> or <code>\"Group B\"</code> using a 50/50 split (<code>RAND() &lt; 0.5</code>).",
    "expectedOutcome": "\"Group A\" or \"Group B\""
  },
  {
    "id": "RANDBETWEEN",
    "tier": "Basic",
    "category": "Math & Others",
    "params": [
      "bottom",
      "top"
    ],
    "syntax": "=RANDBETWEEN(bottom, top)",
    "example": "=RANDBETWEEN(1, 100)",
    "explanation": "Dynamic 6-Digit OTP Generator: Produces a random security verification code with an auth prefix.",
    "task": "Enter a formula using <code>RANDBETWEEN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "solution": "=\"OTP-\" & RANDBETWEEN(100000, 999999)",
    "expectedType": "string",
    "grid": [
      [
        "User Session",
        "Secure Token"
      ],
      [
        "USR-9021",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of RANDBETWEEN.",
        "task": "Enter a formula using <code>RANDBETWEEN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=\"OTP-\" & RANDBETWEEN(100000, 999999)",
        "expectedType": "string",
        "grid": [
          [
            "User Session",
            "Secure Token"
          ],
          [
            "USR-9021",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, generate a random 6-digit security token between <strong>100000</strong> and <strong>999999</strong> prefixed with <code>\"OTP-\"</code>.",
        "expectedOutcome": "\"OTP-XXXXXX\" (6-digit code)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic 6-Digit OTP Generator: Produces a random security verification code with an auth prefix.",
        "task": "Enter a formula using <code>RANDBETWEEN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=\"OTP-\" & RANDBETWEEN(100000, 999999)",
        "expectedType": "string",
        "grid": [
          [
            "User Session",
            "Secure Token"
          ],
          [
            "USR-9021",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, generate a random 6-digit security token between <strong>100000</strong> and <strong>999999</strong> prefixed with <code>\"OTP-\"</code>.",
        "expectedOutcome": "\"OTP-XXXXXX\" (6-digit code)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using RANDBETWEEN.",
        "task": "Enter a formula using <code>RANDBETWEEN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=\"OTP-\" & RANDBETWEEN(100000, 999999)",
        "expectedType": "string",
        "grid": [
          [
            "User Session",
            "Secure Token"
          ],
          [
            "USR-9021",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, generate a random 6-digit security token between <strong>100000</strong> and <strong>999999</strong> prefixed with <code>\"OTP-\"</code>.",
        "expectedOutcome": "\"OTP-XXXXXX\" (6-digit code)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, generate a random 6-digit security token between <strong>100000</strong> and <strong>999999</strong> prefixed with <code>\"OTP-\"</code>.",
    "expectedOutcome": "\"OTP-XXXXXX\" (6-digit code)"
  },
  {
    "id": "ROW",
    "tier": "Basic",
    "category": "Math & Others",
    "params": [
      "[reference]"
    ],
    "syntax": "=ROW([reference])",
    "example": "=ROW(A1)",
    "explanation": "Dynamic Auto-Numbered Invoice S.No: Generates serial line items (1, 2, 3...) robust against deletions.",
    "task": "Enter a formula using <code>ROW</code> in cell <strong>A2</strong>, drag the fill handle down to <strong>A5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 0
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 0,
      "cMax": 0
    },
    "solution": "=ROW(A2) - ROW($A$1)",
    "expected": 1,
    "expectedList": [
      1,
      2,
      3,
      4
    ],
    "grid": [
      [
        "S.No",
        "Item Code",
        "Description",
        "Price"
      ],
      [
        "",
        "SKU-10",
        "Cloud Server Hosting",
        450
      ],
      [
        "",
        "SKU-20",
        "Database Cluster",
        850
      ],
      [
        "",
        "SKU-30",
        "Load Balancer",
        250
      ],
      [
        "",
        "SKU-40",
        "Security Gateway",
        600
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ROW.",
        "task": "Enter a formula using <code>ROW</code> in cell <strong>A2</strong>, drag the fill handle down to <strong>A5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 0
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 0,
          "cMax": 0
        },
        "solution": "=ROW(A2) - ROW($A$1)",
        "expected": 1,
        "expectedList": [
          1,
          2,
          3,
          4
        ],
        "grid": [
          [
            "S.No",
            "Item Code",
            "Description",
            "Price"
          ],
          [
            "",
            "SKU-10",
            "Cloud Server Hosting",
            450
          ],
          [
            "",
            "SKU-20",
            "Database Cluster",
            850
          ],
          [
            "",
            "SKU-30",
            "Load Balancer",
            250
          ],
          [
            "",
            "SKU-40",
            "Security Gateway",
            600
          ]
        ],
        "problemStatement": "In cell <strong>A2</strong>, generate a dynamic serial number starting at <strong>1</strong> using <code>ROW</code> relative to header row <strong>$A$1</strong>, then drag the fill handle down through <strong>A5</strong>.",
        "expectedOutcome": "1 (A2:A5 → 1, 2, 3, 4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Auto-Numbered Invoice S.No: Generates serial line items (1, 2, 3...) robust against deletions.",
        "task": "Enter a formula using <code>ROW</code> in cell <strong>A2</strong>, drag the fill handle down to <strong>A5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 0
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 0,
          "cMax": 0
        },
        "solution": "=ROW(A2) - ROW($A$1)",
        "expected": 1,
        "expectedList": [
          1,
          2,
          3,
          4
        ],
        "grid": [
          [
            "S.No",
            "Item Code",
            "Description",
            "Price"
          ],
          [
            "",
            "SKU-10",
            "Cloud Server Hosting",
            450
          ],
          [
            "",
            "SKU-20",
            "Database Cluster",
            850
          ],
          [
            "",
            "SKU-30",
            "Load Balancer",
            250
          ],
          [
            "",
            "SKU-40",
            "Security Gateway",
            600
          ]
        ],
        "problemStatement": "In cell <strong>A2</strong>, generate a dynamic serial number starting at <strong>1</strong> using <code>ROW</code> relative to header row <strong>$A$1</strong>, then drag the fill handle down through <strong>A5</strong>.",
        "expectedOutcome": "1 (A2:A5 → 1, 2, 3, 4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ROW.",
        "task": "Enter a formula using <code>ROW</code> in cell <strong>A2</strong>, drag the fill handle down to <strong>A5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 0
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 0,
          "cMax": 0
        },
        "solution": "=ROW(A2) - ROW($A$1)",
        "expected": 1,
        "expectedList": [
          1,
          2,
          3,
          4
        ],
        "grid": [
          [
            "S.No",
            "Item Code",
            "Description",
            "Price"
          ],
          [
            "",
            "SKU-10",
            "Cloud Server Hosting",
            450
          ],
          [
            "",
            "SKU-20",
            "Database Cluster",
            850
          ],
          [
            "",
            "SKU-30",
            "Load Balancer",
            250
          ],
          [
            "",
            "SKU-40",
            "Security Gateway",
            600
          ]
        ],
        "problemStatement": "In cell <strong>A2</strong>, generate a dynamic serial number starting at <strong>1</strong> using <code>ROW</code> relative to header row <strong>$A$1</strong>, then drag the fill handle down through <strong>A5</strong>.",
        "expectedOutcome": "1 (A2:A5 → 1, 2, 3, 4)"
      }
    },
    "problemStatement": "In cell <strong>A2</strong>, generate a dynamic serial number starting at <strong>1</strong> using <code>ROW</code> relative to header row <strong>$A$1</strong>, then drag the fill handle down through <strong>A5</strong>.",
    "expectedOutcome": "1 (A2:A5 → 1, 2, 3, 4)"
  },
  {
    "id": "COLUMN",
    "tier": "Basic",
    "category": "Math & Others",
    "params": [
      "[reference]"
    ],
    "syntax": "=COLUMN([reference])",
    "example": "=COLUMN(A1)",
    "explanation": "Dynamic VLOOKUP Column Indexer: Automatically supplies column index numbers as formulas are copied.",
    "task": "Enter a formula using <code>COLUMN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "solution": "=VLOOKUP($A2, $A$10:$D$14, COLUMN(B1), FALSE)",
    "expected": "Sneha Menon",
    "grid": [
      [
        "Emp ID",
        "Name",
        "Department",
        "Salary"
      ],
      [
        "E-104",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "Emp ID",
        "Name",
        "Department",
        "Salary"
      ],
      [
        "E-101",
        "Aarav Patel",
        "Engineering",
        95000
      ],
      [
        "E-102",
        "Divya Rao",
        "Sales",
        72000
      ],
      [
        "E-103",
        "Karthik Iyer",
        "Marketing",
        68000
      ],
      [
        "E-104",
        "Sneha Menon",
        "Engineering",
        105000
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of COLUMN.",
        "task": "Enter a formula using <code>COLUMN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=VLOOKUP($A2, $A$10:$D$14, COLUMN(B1), FALSE)",
        "expected": "Sneha Menon",
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary"
          ],
          [
            "E-104",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, look up the employee Name for Emp ID in <strong>$A2</strong> from directory <strong>$A$10:$D$14</strong> (exact match), using <code>COLUMN(B1)</code> to supply column index 2 dynamically.",
        "expectedOutcome": "Sneha Menon"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic VLOOKUP Column Indexer: Automatically supplies column index numbers as formulas are copied.",
        "task": "Enter a formula using <code>COLUMN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=VLOOKUP($A2, $A$10:$D$14, COLUMN(B1), FALSE)",
        "expected": "Sneha Menon",
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary"
          ],
          [
            "E-104",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, look up the employee Name for Emp ID in <strong>$A2</strong> from directory <strong>$A$10:$D$14</strong> (exact match), using <code>COLUMN(B1)</code> to supply column index 2 dynamically.",
        "expectedOutcome": "Sneha Menon"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using COLUMN.",
        "task": "Enter a formula using <code>COLUMN</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=VLOOKUP($A2, $A$10:$D$14, COLUMN(B1), FALSE)",
        "expected": "Sneha Menon",
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary"
          ],
          [
            "E-104",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, look up the employee Name for Emp ID in <strong>$A2</strong> from directory <strong>$A$10:$D$14</strong> (exact match), using <code>COLUMN(B1)</code> to supply column index 2 dynamically.",
        "expectedOutcome": "Sneha Menon"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, look up the employee Name for Emp ID in <strong>$A2</strong> from directory <strong>$A$10:$D$14</strong> (exact match), using <code>COLUMN(B1)</code> to supply column index 2 dynamically.",
    "expectedOutcome": "Sneha Menon"
  },
  {
    "id": "IF",
    "tier": "Basic",
    "category": "Logical",
    "params": [
      "logical_test",
      "value_if_true",
      "[value_if_false]"
    ],
    "syntax": "=IF(logical_test, value_if_true, [value_if_false])",
    "example": "=IF(A1>100, \"Bonus\", \"Standard\")",
    "explanation": "Tiered Bonus Eligibility: Awards a 10% commission bonus if Actual Sales exceed Target, else 0.",
    "task": "Enter a formula using <code>IF</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=IF(C2>B2, C2*0.10, 0)",
    "expected": 6500,
    "expectedList": [
      6500,
      0,
      5200,
      0
    ],
    "grid": [
      [
        "Sales Rep",
        "Target Revenue",
        "Actual Sales",
        "Bonus (10%)"
      ],
      [
        "Ananya Sharma",
        50000,
        65000,
        ""
      ],
      [
        "Rohan Verma",
        70000,
        68000,
        ""
      ],
      [
        "Priya Nair",
        45000,
        52000,
        ""
      ],
      [
        "Vikram Das",
        60000,
        60000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Basic conditional check to categorize revenue as High or Standard.",
        "task": "Enter a formula using <code>IF</code> in cell <strong>H2</strong>, drag the fill handle down to <strong>H6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 7
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 7,
          "cMax": 7
        },
        "solution": "=IF(F2>=5000, \"High\", \"Standard\")",
        "expected": "Standard",
        "expectedList": [
          "Standard",
          "High",
          "High",
          "High",
          "Standard"
        ],
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Result"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            ""
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            ""
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            ""
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            ""
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            ""
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>H2</strong>, classify Revenue in <strong>F2</strong> as <code>\"High\"</code> if it is <code>&gt;= 5000</code>, otherwise <code>\"Standard\"</code>, then drag the fill handle down through <strong>H6</strong>.",
        "expectedOutcome": "Standard (H2:H6 → Standard, High, High, High, Standard)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Tiered Bonus Eligibility: Awards a 10% commission if Actual Sales exceed Target.",
        "task": "Enter a formula using <code>IF</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(C2>B2, C2*0.10, 0)",
        "expected": 6500,
        "expectedList": [
          6500,
          0,
          5200,
          0
        ],
        "grid": [
          [
            "Sales Rep",
            "Target Revenue",
            "Actual Sales",
            "Bonus (10%)"
          ],
          [
            "Ananya Sharma",
            50000,
            65000,
            ""
          ],
          [
            "Rohan Verma",
            70000,
            68000,
            ""
          ],
          [
            "Priya Nair",
            45000,
            52000,
            ""
          ],
          [
            "Vikram Das",
            60000,
            60000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, award a <strong>10%</strong> bonus on Actual Sales (<strong>C2</strong>) when Actual Sales strictly exceed Target Revenue (<strong>B2</strong>), otherwise return <strong>0</strong>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "6,500 (D2:D5 → 6,500, 0, 5,200, 0)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Nested Multi-Tier Underwriting: Evaluate Credit Score >= 720 and DTI < 0.35 with combined AND.",
        "task": "Enter a formula using <code>IF</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(AND(B2>=720, C2<0.35), \"Approved\", \"Review\")",
        "expected": "Approved",
        "expectedList": [
          "Approved",
          "Review",
          "Review",
          "Approved"
        ],
        "grid": [
          [
            "Applicant",
            "Credit Score",
            "DTI Ratio",
            "Underwriting Decision"
          ],
          [
            "Kavita Rao",
            745,
            0.28,
            ""
          ],
          [
            "Amit Shah",
            690,
            0.31,
            ""
          ],
          [
            "Sneha Menon",
            780,
            0.42,
            ""
          ],
          [
            "Rahul Jain",
            730,
            0.33,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, evaluate loan approval: return <code>\"Approved\"</code> only when Credit Score (<strong>B2</strong>) is <code>&gt;= 720</code> AND DTI Ratio (<strong>C2</strong>) is <code>&lt; 0.35</code>, otherwise return <code>\"Review\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Approved (D2:D5 → Approved, Review, Review, Approved)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, award a <strong>10%</strong> bonus on Actual Sales (<strong>C2</strong>) when Actual Sales strictly exceed Target Revenue (<strong>B2</strong>), otherwise return <strong>0</strong>, then drag down through <strong>D5</strong>.",
    "expectedOutcome": "6,500 (D2:D5 → 6,500, 0, 5,200, 0)"
  },
  {
    "id": "AND",
    "tier": "Basic",
    "category": "Logical",
    "params": [
      "logical1",
      "[logical2]",
      "..."
    ],
    "syntax": "=AND(logical1, [logical2], ...)",
    "example": "=AND(A1>50, B1=\"Approved\")",
    "explanation": "Loan Underwriting Approval: Approves applicants only when Credit Score >= 720 AND DTI < 0.35.",
    "task": "Enter a formula using <code>AND</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=IF(AND(B2>=720, C2<0.35), \"Approved\", \"Review\")",
    "expected": "Approved",
    "expectedList": [
      "Approved",
      "Review",
      "Review",
      "Approved"
    ],
    "grid": [
      [
        "Applicant",
        "Credit Score",
        "DTI Ratio",
        "Underwriting Decision"
      ],
      [
        "Kavita Rao",
        745,
        0.28,
        ""
      ],
      [
        "Amit Shah",
        690,
        0.31,
        ""
      ],
      [
        "Sneha Menon",
        780,
        0.42,
        ""
      ],
      [
        "Rahul Jain",
        730,
        0.33,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of AND.",
        "task": "Enter a formula using <code>AND</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(AND(B2>=720, C2<0.35), \"Approved\", \"Review\")",
        "expected": "Approved",
        "expectedList": [
          "Approved",
          "Review",
          "Review",
          "Approved"
        ],
        "grid": [
          [
            "Applicant",
            "Credit Score",
            "DTI Ratio",
            "Underwriting Decision"
          ],
          [
            "Kavita Rao",
            745,
            0.28,
            ""
          ],
          [
            "Amit Shah",
            690,
            0.31,
            ""
          ],
          [
            "Sneha Menon",
            780,
            0.42,
            ""
          ],
          [
            "Rahul Jain",
            730,
            0.33,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, evaluate loan underwriting using <code>AND</code> inside <code>IF</code>: output <code>\"Approved\"</code> only when Credit Score (<strong>B2</strong>) is <code>&gt;= 720</code> AND DTI Ratio (<strong>C2</strong>) is <code>&lt; 0.35</code>, otherwise <code>\"Review\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Approved (D2:D5 → Approved, Review, Review, Approved)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Loan Underwriting Approval: Approves applicants only when Credit Score >= 720 AND DTI < 0.35.",
        "task": "Enter a formula using <code>AND</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(AND(B2>=720, C2<0.35), \"Approved\", \"Review\")",
        "expected": "Approved",
        "expectedList": [
          "Approved",
          "Review",
          "Review",
          "Approved"
        ],
        "grid": [
          [
            "Applicant",
            "Credit Score",
            "DTI Ratio",
            "Underwriting Decision"
          ],
          [
            "Kavita Rao",
            745,
            0.28,
            ""
          ],
          [
            "Amit Shah",
            690,
            0.31,
            ""
          ],
          [
            "Sneha Menon",
            780,
            0.42,
            ""
          ],
          [
            "Rahul Jain",
            730,
            0.33,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, evaluate loan underwriting using <code>AND</code> inside <code>IF</code>: output <code>\"Approved\"</code> only when Credit Score (<strong>B2</strong>) is <code>&gt;= 720</code> AND DTI Ratio (<strong>C2</strong>) is <code>&lt; 0.35</code>, otherwise <code>\"Review\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Approved (D2:D5 → Approved, Review, Review, Approved)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using AND.",
        "task": "Enter a formula using <code>AND</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(AND(B2>=720, C2<0.35), \"Approved\", \"Review\")",
        "expected": "Approved",
        "expectedList": [
          "Approved",
          "Review",
          "Review",
          "Approved"
        ],
        "grid": [
          [
            "Applicant",
            "Credit Score",
            "DTI Ratio",
            "Underwriting Decision"
          ],
          [
            "Kavita Rao",
            745,
            0.28,
            ""
          ],
          [
            "Amit Shah",
            690,
            0.31,
            ""
          ],
          [
            "Sneha Menon",
            780,
            0.42,
            ""
          ],
          [
            "Rahul Jain",
            730,
            0.33,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, evaluate loan underwriting using <code>AND</code> inside <code>IF</code>: output <code>\"Approved\"</code> only when Credit Score (<strong>B2</strong>) is <code>&gt;= 720</code> AND DTI Ratio (<strong>C2</strong>) is <code>&lt; 0.35</code>, otherwise <code>\"Review\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Approved (D2:D5 → Approved, Review, Review, Approved)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, evaluate loan underwriting using <code>AND</code> inside <code>IF</code>: output <code>\"Approved\"</code> only when Credit Score (<strong>B2</strong>) is <code>&gt;= 720</code> AND DTI Ratio (<strong>C2</strong>) is <code>&lt; 0.35</code>, otherwise <code>\"Review\"</code>, then drag down through <strong>D5</strong>.",
    "expectedOutcome": "Approved (D2:D5 → Approved, Review, Review, Approved)"
  },
  {
    "id": "OR",
    "tier": "Basic",
    "category": "Logical",
    "params": [
      "logical1",
      "[logical2]",
      "..."
    ],
    "syntax": "=OR(logical1, [logical2], ...)",
    "example": "=OR(A1=\"Delayed\", B1=\"VIP\")",
    "explanation": "Escalation Alert Trigger: Flags customer orders for routing if Status is Delayed OR Tier is VIP.",
    "task": "Enter a formula using <code>OR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=IF(OR(B2=\"Delayed\", C2=\"VIP\"), \"Escalate\", \"Normal\")",
    "expected": "Normal",
    "expectedList": [
      "Normal",
      "Escalate",
      "Escalate",
      "Normal"
    ],
    "grid": [
      [
        "Order ID",
        "Delivery Status",
        "Customer Tier",
        "Routing Priority"
      ],
      [
        "ORD-101",
        "On-Time",
        "Standard",
        ""
      ],
      [
        "ORD-102",
        "Delayed",
        "Standard",
        ""
      ],
      [
        "ORD-103",
        "On-Time",
        "VIP",
        ""
      ],
      [
        "ORD-104",
        "In-Transit",
        "Standard",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of OR.",
        "task": "Enter a formula using <code>OR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(OR(B2=\"Delayed\", C2=\"VIP\"), \"Escalate\", \"Normal\")",
        "expected": "Normal",
        "expectedList": [
          "Normal",
          "Escalate",
          "Escalate",
          "Normal"
        ],
        "grid": [
          [
            "Order ID",
            "Delivery Status",
            "Customer Tier",
            "Routing Priority"
          ],
          [
            "ORD-101",
            "On-Time",
            "Standard",
            ""
          ],
          [
            "ORD-102",
            "Delayed",
            "Standard",
            ""
          ],
          [
            "ORD-103",
            "On-Time",
            "VIP",
            ""
          ],
          [
            "ORD-104",
            "In-Transit",
            "Standard",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, route support orders using <code>OR</code> inside <code>IF</code>: output <code>\"Escalate\"</code> if Delivery Status (<strong>B2</strong>) is <code>\"Delayed\"</code> OR Customer Tier (<strong>C2</strong>) is <code>\"VIP\"</code>, otherwise <code>\"Normal\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Normal (D2:D5 → Normal, Escalate, Escalate, Normal)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Escalation Alert Trigger: Flags customer orders for routing if Status is Delayed OR Tier is VIP.",
        "task": "Enter a formula using <code>OR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(OR(B2=\"Delayed\", C2=\"VIP\"), \"Escalate\", \"Normal\")",
        "expected": "Normal",
        "expectedList": [
          "Normal",
          "Escalate",
          "Escalate",
          "Normal"
        ],
        "grid": [
          [
            "Order ID",
            "Delivery Status",
            "Customer Tier",
            "Routing Priority"
          ],
          [
            "ORD-101",
            "On-Time",
            "Standard",
            ""
          ],
          [
            "ORD-102",
            "Delayed",
            "Standard",
            ""
          ],
          [
            "ORD-103",
            "On-Time",
            "VIP",
            ""
          ],
          [
            "ORD-104",
            "In-Transit",
            "Standard",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, route support orders using <code>OR</code> inside <code>IF</code>: output <code>\"Escalate\"</code> if Delivery Status (<strong>B2</strong>) is <code>\"Delayed\"</code> OR Customer Tier (<strong>C2</strong>) is <code>\"VIP\"</code>, otherwise <code>\"Normal\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Normal (D2:D5 → Normal, Escalate, Escalate, Normal)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using OR.",
        "task": "Enter a formula using <code>OR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(OR(B2=\"Delayed\", C2=\"VIP\"), \"Escalate\", \"Normal\")",
        "expected": "Normal",
        "expectedList": [
          "Normal",
          "Escalate",
          "Escalate",
          "Normal"
        ],
        "grid": [
          [
            "Order ID",
            "Delivery Status",
            "Customer Tier",
            "Routing Priority"
          ],
          [
            "ORD-101",
            "On-Time",
            "Standard",
            ""
          ],
          [
            "ORD-102",
            "Delayed",
            "Standard",
            ""
          ],
          [
            "ORD-103",
            "On-Time",
            "VIP",
            ""
          ],
          [
            "ORD-104",
            "In-Transit",
            "Standard",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, route support orders using <code>OR</code> inside <code>IF</code>: output <code>\"Escalate\"</code> if Delivery Status (<strong>B2</strong>) is <code>\"Delayed\"</code> OR Customer Tier (<strong>C2</strong>) is <code>\"VIP\"</code>, otherwise <code>\"Normal\"</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "Normal (D2:D5 → Normal, Escalate, Escalate, Normal)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, route support orders using <code>OR</code> inside <code>IF</code>: output <code>\"Escalate\"</code> if Delivery Status (<strong>B2</strong>) is <code>\"Delayed\"</code> OR Customer Tier (<strong>C2</strong>) is <code>\"VIP\"</code>, otherwise <code>\"Normal\"</code>, then drag down through <strong>D5</strong>.",
    "expectedOutcome": "Normal (D2:D5 → Normal, Escalate, Escalate, Normal)"
  },
  {
    "id": "NOT",
    "tier": "Basic",
    "category": "Logical",
    "params": [
      "logical"
    ],
    "syntax": "=NOT(logical)",
    "example": "=NOT(A1=\"Cancelled\")",
    "explanation": "Active Subscriber Filter: Calculates renewal fees for all accounts whose status is NOT Cancelled.",
    "task": "Enter a formula using <code>NOT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=IF(NOT(B2=\"Cancelled\"), C2, 0)",
    "expected": 2500,
    "expectedList": [
      2500,
      0,
      3200,
      0
    ],
    "grid": [
      [
        "Account ID",
        "Subscription Status",
        "Monthly Plan Fee",
        "Billed Renewal"
      ],
      [
        "ACC-01",
        "Active",
        2500,
        ""
      ],
      [
        "ACC-02",
        "Cancelled",
        1800,
        ""
      ],
      [
        "ACC-03",
        "Paused",
        3200,
        ""
      ],
      [
        "ACC-04",
        "Cancelled",
        4500,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of NOT.",
        "task": "Enter a formula using <code>NOT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(NOT(B2=\"Cancelled\"), C2, 0)",
        "expected": 2500,
        "expectedList": [
          2500,
          0,
          3200,
          0
        ],
        "grid": [
          [
            "Account ID",
            "Subscription Status",
            "Monthly Plan Fee",
            "Billed Renewal"
          ],
          [
            "ACC-01",
            "Active",
            2500,
            ""
          ],
          [
            "ACC-02",
            "Cancelled",
            1800,
            ""
          ],
          [
            "ACC-03",
            "Paused",
            3200,
            ""
          ],
          [
            "ACC-04",
            "Cancelled",
            4500,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, bill the Monthly Plan Fee (<strong>C2</strong>) only if Subscription Status (<strong>B2</strong>) is NOT <code>\"Cancelled\"</code> (otherwise output <strong>0</strong>), then drag down through <strong>D5</strong>.",
        "expectedOutcome": "2,500 (D2:D5 → 2,500, 0, 3,200, 0)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Active Subscriber Filter: Calculates renewal fees for all accounts whose status is NOT Cancelled.",
        "task": "Enter a formula using <code>NOT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(NOT(B2=\"Cancelled\"), C2, 0)",
        "expected": 2500,
        "expectedList": [
          2500,
          0,
          3200,
          0
        ],
        "grid": [
          [
            "Account ID",
            "Subscription Status",
            "Monthly Plan Fee",
            "Billed Renewal"
          ],
          [
            "ACC-01",
            "Active",
            2500,
            ""
          ],
          [
            "ACC-02",
            "Cancelled",
            1800,
            ""
          ],
          [
            "ACC-03",
            "Paused",
            3200,
            ""
          ],
          [
            "ACC-04",
            "Cancelled",
            4500,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, bill the Monthly Plan Fee (<strong>C2</strong>) only if Subscription Status (<strong>B2</strong>) is NOT <code>\"Cancelled\"</code> (otherwise output <strong>0</strong>), then drag down through <strong>D5</strong>.",
        "expectedOutcome": "2,500 (D2:D5 → 2,500, 0, 3,200, 0)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using NOT.",
        "task": "Enter a formula using <code>NOT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(NOT(B2=\"Cancelled\"), C2, 0)",
        "expected": 2500,
        "expectedList": [
          2500,
          0,
          3200,
          0
        ],
        "grid": [
          [
            "Account ID",
            "Subscription Status",
            "Monthly Plan Fee",
            "Billed Renewal"
          ],
          [
            "ACC-01",
            "Active",
            2500,
            ""
          ],
          [
            "ACC-02",
            "Cancelled",
            1800,
            ""
          ],
          [
            "ACC-03",
            "Paused",
            3200,
            ""
          ],
          [
            "ACC-04",
            "Cancelled",
            4500,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, bill the Monthly Plan Fee (<strong>C2</strong>) only if Subscription Status (<strong>B2</strong>) is NOT <code>\"Cancelled\"</code> (otherwise output <strong>0</strong>), then drag down through <strong>D5</strong>.",
        "expectedOutcome": "2,500 (D2:D5 → 2,500, 0, 3,200, 0)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, bill the Monthly Plan Fee (<strong>C2</strong>) only if Subscription Status (<strong>B2</strong>) is NOT <code>\"Cancelled\"</code> (otherwise output <strong>0</strong>), then drag down through <strong>D5</strong>.",
    "expectedOutcome": "2,500 (D2:D5 → 2,500, 0, 3,200, 0)"
  },
  {
    "id": "TRIM",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text"
    ],
    "syntax": "=TRIM(text)",
    "example": "=TRIM(A1)",
    "explanation": "CRM Contact Deduplication: Strips messy leading/trailing spaces and standardizes name casing.",
    "task": "Enter a formula using <code>TRIM</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=PROPER(TRIM(A2))",
    "expected": "Excel Mastery",
    "expectedList": [
      "Excel Mastery",
      "Hello World",
      "Clean Code"
    ],
    "grid": [
      [
        "Raw CRM Entry",
        "Standardized Name"
      ],
      [
        "   excel   mastery  ",
        ""
      ],
      [
        "  hello   world  ",
        ""
      ],
      [
        "  clean  code   ",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TRIM.",
        "task": "Enter a formula using <code>TRIM</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=PROPER(TRIM(A2))",
        "expected": "Excel Mastery",
        "expectedList": [
          "Excel Mastery",
          "Hello World",
          "Clean Code"
        ],
        "grid": [
          [
            "Raw CRM Entry",
            "Standardized Name"
          ],
          [
            "   excel   mastery  ",
            ""
          ],
          [
            "  hello   world  ",
            ""
          ],
          [
            "  clean  code   ",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, strip extra leading, trailing, and repeated spaces from Raw CRM Entry (<strong>A2</strong>) and format it in Proper Title Case, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Excel Mastery (B2:B4 → Excel Mastery, Hello World, Clean Code)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "CRM Contact Deduplication: Strips messy leading/trailing spaces and standardizes name casing.",
        "task": "Enter a formula using <code>TRIM</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=PROPER(TRIM(A2))",
        "expected": "Excel Mastery",
        "expectedList": [
          "Excel Mastery",
          "Hello World",
          "Clean Code"
        ],
        "grid": [
          [
            "Raw CRM Entry",
            "Standardized Name"
          ],
          [
            "   excel   mastery  ",
            ""
          ],
          [
            "  hello   world  ",
            ""
          ],
          [
            "  clean  code   ",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, strip extra leading, trailing, and repeated spaces from Raw CRM Entry (<strong>A2</strong>) and format it in Proper Title Case, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Excel Mastery (B2:B4 → Excel Mastery, Hello World, Clean Code)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TRIM.",
        "task": "Enter a formula using <code>TRIM</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=PROPER(TRIM(A2))",
        "expected": "Excel Mastery",
        "expectedList": [
          "Excel Mastery",
          "Hello World",
          "Clean Code"
        ],
        "grid": [
          [
            "Raw CRM Entry",
            "Standardized Name"
          ],
          [
            "   excel   mastery  ",
            ""
          ],
          [
            "  hello   world  ",
            ""
          ],
          [
            "  clean  code   ",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, strip extra leading, trailing, and repeated spaces from Raw CRM Entry (<strong>A2</strong>) and format it in Proper Title Case, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Excel Mastery (B2:B4 → Excel Mastery, Hello World, Clean Code)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, strip extra leading, trailing, and repeated spaces from Raw CRM Entry (<strong>A2</strong>) and format it in Proper Title Case, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "Excel Mastery (B2:B4 → Excel Mastery, Hello World, Clean Code)"
  },
  {
    "id": "CLEAN",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text"
    ],
    "syntax": "=CLEAN(text)",
    "example": "=CLEAN(A1)",
    "explanation": "ERP Log Sanitizer: Removes non-printable characters and excess spaces from imported ERP text.",
    "task": "Enter a formula using <code>CLEAN</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=TRIM(CLEAN(A2))",
    "expected": "HelloWorld",
    "expectedList": [
      "HelloWorld",
      "CleanCode",
      "SecureData"
    ],
    "grid": [
      [
        "Imported Raw Log",
        "Sanitized Output"
      ],
      [
        "Hello\u0007World",
        ""
      ],
      [
        "Clean\u0003Code",
        ""
      ],
      [
        "Secure\u0001Data",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CLEAN.",
        "task": "Enter a formula using <code>CLEAN</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=TRIM(CLEAN(A2))",
        "expected": "HelloWorld",
        "expectedList": [
          "HelloWorld",
          "CleanCode",
          "SecureData"
        ],
        "grid": [
          [
            "Imported Raw Log",
            "Sanitized Output"
          ],
          [
            "Hello\u0007World",
            ""
          ],
          [
            "Clean\u0003Code",
            ""
          ],
          [
            "Secure\u0001Data",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, remove non-printable control characters and surrounding whitespace from Imported Raw Log (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "HelloWorld (B2:B4 → HelloWorld, CleanCode, SecureData)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "ERP Log Sanitizer: Removes non-printable characters and excess spaces from imported ERP text.",
        "task": "Enter a formula using <code>CLEAN</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=TRIM(CLEAN(A2))",
        "expected": "HelloWorld",
        "expectedList": [
          "HelloWorld",
          "CleanCode",
          "SecureData"
        ],
        "grid": [
          [
            "Imported Raw Log",
            "Sanitized Output"
          ],
          [
            "Hello\u0007World",
            ""
          ],
          [
            "Clean\u0003Code",
            ""
          ],
          [
            "Secure\u0001Data",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, remove non-printable control characters and surrounding whitespace from Imported Raw Log (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "HelloWorld (B2:B4 → HelloWorld, CleanCode, SecureData)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CLEAN.",
        "task": "Enter a formula using <code>CLEAN</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=TRIM(CLEAN(A2))",
        "expected": "HelloWorld",
        "expectedList": [
          "HelloWorld",
          "CleanCode",
          "SecureData"
        ],
        "grid": [
          [
            "Imported Raw Log",
            "Sanitized Output"
          ],
          [
            "Hello\u0007World",
            ""
          ],
          [
            "Clean\u0003Code",
            ""
          ],
          [
            "Secure\u0001Data",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, remove non-printable control characters and surrounding whitespace from Imported Raw Log (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "HelloWorld (B2:B4 → HelloWorld, CleanCode, SecureData)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, remove non-printable control characters and surrounding whitespace from Imported Raw Log (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
    "expectedOutcome": "HelloWorld (B2:B4 → HelloWorld, CleanCode, SecureData)"
  },
  {
    "id": "LEFT",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text",
      "[num_chars]"
    ],
    "syntax": "=LEFT(text, [num_chars])",
    "example": "=LEFT(A1, 3)",
    "explanation": "Department Code Extractor: Evaluates badge prefixes to classify employee department.",
    "task": "Enter a formula using <code>LEFT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=IF(LEFT(A2, 3)=\"FIN\", \"Finance\", \"Operations\")",
    "expected": "Finance",
    "expectedList": [
      "Finance",
      "Operations",
      "Finance"
    ],
    "grid": [
      [
        "Employee Badge",
        "Department"
      ],
      [
        "FIN-1042",
        ""
      ],
      [
        "OPS-8891",
        ""
      ],
      [
        "FIN-3320",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of LEFT.",
        "task": "Enter a formula using <code>LEFT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(LEFT(A2, 3)=\"FIN\", \"Finance\", \"Operations\")",
        "expected": "Finance",
        "expectedList": [
          "Finance",
          "Operations",
          "Finance"
        ],
        "grid": [
          [
            "Employee Badge",
            "Department"
          ],
          [
            "FIN-1042",
            ""
          ],
          [
            "OPS-8891",
            ""
          ],
          [
            "FIN-3320",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, inspect Employee Badge (<strong>A2</strong>): if its first 3 characters equal <code>\"FIN\"</code>, output <code>\"Finance\"</code>, otherwise <code>\"Operations\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Finance (B2:B4 → Finance, Operations, Finance)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Department Code Extractor: Evaluates badge prefixes to classify employee department.",
        "task": "Enter a formula using <code>LEFT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(LEFT(A2, 3)=\"FIN\", \"Finance\", \"Operations\")",
        "expected": "Finance",
        "expectedList": [
          "Finance",
          "Operations",
          "Finance"
        ],
        "grid": [
          [
            "Employee Badge",
            "Department"
          ],
          [
            "FIN-1042",
            ""
          ],
          [
            "OPS-8891",
            ""
          ],
          [
            "FIN-3320",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, inspect Employee Badge (<strong>A2</strong>): if its first 3 characters equal <code>\"FIN\"</code>, output <code>\"Finance\"</code>, otherwise <code>\"Operations\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Finance (B2:B4 → Finance, Operations, Finance)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using LEFT.",
        "task": "Enter a formula using <code>LEFT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(LEFT(A2, 3)=\"FIN\", \"Finance\", \"Operations\")",
        "expected": "Finance",
        "expectedList": [
          "Finance",
          "Operations",
          "Finance"
        ],
        "grid": [
          [
            "Employee Badge",
            "Department"
          ],
          [
            "FIN-1042",
            ""
          ],
          [
            "OPS-8891",
            ""
          ],
          [
            "FIN-3320",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, inspect Employee Badge (<strong>A2</strong>): if its first 3 characters equal <code>\"FIN\"</code>, output <code>\"Finance\"</code>, otherwise <code>\"Operations\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Finance (B2:B4 → Finance, Operations, Finance)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, inspect Employee Badge (<strong>A2</strong>): if its first 3 characters equal <code>\"FIN\"</code>, output <code>\"Finance\"</code>, otherwise <code>\"Operations\"</code>, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "Finance (B2:B4 → Finance, Operations, Finance)"
  },
  {
    "id": "RIGHT",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text",
      "[num_chars]"
    ],
    "syntax": "=RIGHT(text, [num_chars])",
    "example": "=RIGHT(A1, 4)",
    "explanation": "Fiscal Year Suffix Extractor: Extracts the 4-digit contract expiry year as an audited number.",
    "task": "Enter a formula using <code>RIGHT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=VALUE(RIGHT(A2, 4))",
    "expected": 2026,
    "expectedList": [
      2026,
      2028,
      2025
    ],
    "grid": [
      [
        "Contract ID",
        "Expiry Year (Numeric)"
      ],
      [
        "CTR-BLR-2026",
        ""
      ],
      [
        "CTR-MUM-2028",
        ""
      ],
      [
        "CTR-DEL-2025",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of RIGHT.",
        "task": "Enter a formula using <code>RIGHT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=VALUE(RIGHT(A2, 4))",
        "expected": 2026,
        "expectedList": [
          2026,
          2028,
          2025
        ],
        "grid": [
          [
            "Contract ID",
            "Expiry Year (Numeric)"
          ],
          [
            "CTR-BLR-2026",
            ""
          ],
          [
            "CTR-MUM-2028",
            ""
          ],
          [
            "CTR-DEL-2025",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the 4-digit contract expiry year from the right side of Contract ID (<strong>A2</strong>) as a numeric value, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "2026 (B2:B4 → 2026, 2028, 2025)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Fiscal Year Suffix Extractor: Extracts the 4-digit contract expiry year as an audited number.",
        "task": "Enter a formula using <code>RIGHT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=VALUE(RIGHT(A2, 4))",
        "expected": 2026,
        "expectedList": [
          2026,
          2028,
          2025
        ],
        "grid": [
          [
            "Contract ID",
            "Expiry Year (Numeric)"
          ],
          [
            "CTR-BLR-2026",
            ""
          ],
          [
            "CTR-MUM-2028",
            ""
          ],
          [
            "CTR-DEL-2025",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the 4-digit contract expiry year from the right side of Contract ID (<strong>A2</strong>) as a numeric value, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "2026 (B2:B4 → 2026, 2028, 2025)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using RIGHT.",
        "task": "Enter a formula using <code>RIGHT</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=VALUE(RIGHT(A2, 4))",
        "expected": 2026,
        "expectedList": [
          2026,
          2028,
          2025
        ],
        "grid": [
          [
            "Contract ID",
            "Expiry Year (Numeric)"
          ],
          [
            "CTR-BLR-2026",
            ""
          ],
          [
            "CTR-MUM-2028",
            ""
          ],
          [
            "CTR-DEL-2025",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the 4-digit contract expiry year from the right side of Contract ID (<strong>A2</strong>) as a numeric value, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "2026 (B2:B4 → 2026, 2028, 2025)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, extract the 4-digit contract expiry year from the right side of Contract ID (<strong>A2</strong>) as a numeric value, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "2026 (B2:B4 → 2026, 2028, 2025)"
  },
  {
    "id": "MID",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text",
      "start_num",
      "num_chars"
    ],
    "syntax": "=MID(text, start_num, num_chars)",
    "example": "=MID(A1, 5, 4)",
    "explanation": "Product Batch Parser: Extracts 4-digit manufacturing plant code starting from character position 5.",
    "task": "Enter a formula using <code>MID</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=MID(A2, 5, 4)",
    "expected": "4092",
    "expectedList": [
      "4092",
      "8104",
      "9531"
    ],
    "grid": [
      [
        "Product Serial",
        "Plant Code"
      ],
      [
        "PRD-4092-IND",
        ""
      ],
      [
        "PRD-8104-USA",
        ""
      ],
      [
        "PRD-9531-GER",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MID.",
        "task": "Enter a formula using <code>MID</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=MID(A2, 5, 4)",
        "expected": "4092",
        "expectedList": [
          "4092",
          "8104",
          "9531"
        ],
        "grid": [
          [
            "Product Serial",
            "Plant Code"
          ],
          [
            "PRD-4092-IND",
            ""
          ],
          [
            "PRD-8104-USA",
            ""
          ],
          [
            "PRD-9531-GER",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the 4-character Plant Code starting at character position <strong>5</strong> of Product Serial (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "4092 (B2:B4 → 4092, 8104, 9531)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Product Batch Parser: Extracts 4-digit manufacturing plant code starting from character position 5.",
        "task": "Enter a formula using <code>MID</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=MID(A2, 5, 4)",
        "expected": "4092",
        "expectedList": [
          "4092",
          "8104",
          "9531"
        ],
        "grid": [
          [
            "Product Serial",
            "Plant Code"
          ],
          [
            "PRD-4092-IND",
            ""
          ],
          [
            "PRD-8104-USA",
            ""
          ],
          [
            "PRD-9531-GER",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the 4-character Plant Code starting at character position <strong>5</strong> of Product Serial (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "4092 (B2:B4 → 4092, 8104, 9531)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MID.",
        "task": "Enter a formula using <code>MID</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=MID(A2, 5, 4)",
        "expected": "4092",
        "expectedList": [
          "4092",
          "8104",
          "9531"
        ],
        "grid": [
          [
            "Product Serial",
            "Plant Code"
          ],
          [
            "PRD-4092-IND",
            ""
          ],
          [
            "PRD-8104-USA",
            ""
          ],
          [
            "PRD-9531-GER",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the 4-character Plant Code starting at character position <strong>5</strong> of Product Serial (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "4092 (B2:B4 → 4092, 8104, 9531)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, extract the 4-character Plant Code starting at character position <strong>5</strong> of Product Serial (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
    "expectedOutcome": "4092 (B2:B4 → 4092, 8104, 9531)"
  },
  {
    "id": "UPPER",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text"
    ],
    "syntax": "=UPPER(text)",
    "example": "=UPPER(A1)",
    "explanation": "Standardized Coupon Code Generator: Combines cleaned customer last name with promo year in all-caps.",
    "task": "Enter a formula using <code>UPPER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=UPPER(TRIM(B2)) & \"2026\"",
    "expected": "SHARMA2026",
    "expectedList": [
      "SHARMA2026",
      "VERMA2026",
      "NAIR2026"
    ],
    "grid": [
      [
        "First Name",
        "Last Name",
        "Voucher Code"
      ],
      [
        "Ananya",
        "sharma",
        ""
      ],
      [
        "Rohan",
        "  verma ",
        ""
      ],
      [
        "Priya",
        "nair",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of UPPER.",
        "task": "Enter a formula using <code>UPPER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=UPPER(TRIM(B2)) & \"2026\"",
        "expected": "SHARMA2026",
        "expectedList": [
          "SHARMA2026",
          "VERMA2026",
          "NAIR2026"
        ],
        "grid": [
          [
            "First Name",
            "Last Name",
            "Voucher Code"
          ],
          [
            "Ananya",
            "sharma",
            ""
          ],
          [
            "Rohan",
            "  verma ",
            ""
          ],
          [
            "Priya",
            "nair",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, trim Last Name (<strong>B2</strong>), convert it to uppercase, and append promo year <code>\"2026\"</code> to form the Voucher Code, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "SHARMA2026 (C2:C4 → SHARMA2026, VERMA2026, NAIR2026)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Standardized Coupon Code Generator: Combines cleaned customer last name with promo year in all-caps.",
        "task": "Enter a formula using <code>UPPER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=UPPER(TRIM(B2)) & \"2026\"",
        "expected": "SHARMA2026",
        "expectedList": [
          "SHARMA2026",
          "VERMA2026",
          "NAIR2026"
        ],
        "grid": [
          [
            "First Name",
            "Last Name",
            "Voucher Code"
          ],
          [
            "Ananya",
            "sharma",
            ""
          ],
          [
            "Rohan",
            "  verma ",
            ""
          ],
          [
            "Priya",
            "nair",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, trim Last Name (<strong>B2</strong>), convert it to uppercase, and append promo year <code>\"2026\"</code> to form the Voucher Code, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "SHARMA2026 (C2:C4 → SHARMA2026, VERMA2026, NAIR2026)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using UPPER.",
        "task": "Enter a formula using <code>UPPER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=UPPER(TRIM(B2)) & \"2026\"",
        "expected": "SHARMA2026",
        "expectedList": [
          "SHARMA2026",
          "VERMA2026",
          "NAIR2026"
        ],
        "grid": [
          [
            "First Name",
            "Last Name",
            "Voucher Code"
          ],
          [
            "Ananya",
            "sharma",
            ""
          ],
          [
            "Rohan",
            "  verma ",
            ""
          ],
          [
            "Priya",
            "nair",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, trim Last Name (<strong>B2</strong>), convert it to uppercase, and append promo year <code>\"2026\"</code> to form the Voucher Code, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "SHARMA2026 (C2:C4 → SHARMA2026, VERMA2026, NAIR2026)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, trim Last Name (<strong>B2</strong>), convert it to uppercase, and append promo year <code>\"2026\"</code> to form the Voucher Code, then drag down through <strong>C4</strong>.",
    "expectedOutcome": "SHARMA2026 (C2:C4 → SHARMA2026, VERMA2026, NAIR2026)"
  },
  {
    "id": "LOWER",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text"
    ],
    "syntax": "=LOWER(text)",
    "example": "=LOWER(A1)",
    "explanation": "Corporate Email Generator: Assembles standardized lowercase corporate emails from name components.",
    "task": "Enter a formula using <code>LOWER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=LOWER(TRIM(A2) & \".\" & TRIM(B2) & \"@corp.com\")",
    "expected": "ananya.sharma@corp.com",
    "expectedList": [
      "ananya.sharma@corp.com",
      "rohan.verma@corp.com",
      "priya.nair@corp.com"
    ],
    "grid": [
      [
        "First Name",
        "Last Name",
        "Generated Corporate Email"
      ],
      [
        "Ananya",
        "Sharma",
        ""
      ],
      [
        "Rohan",
        "Verma",
        ""
      ],
      [
        "Priya",
        "Nair",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of LOWER.",
        "task": "Enter a formula using <code>LOWER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=LOWER(TRIM(A2) & \".\" & TRIM(B2) & \"@corp.com\")",
        "expected": "ananya.sharma@corp.com",
        "expectedList": [
          "ananya.sharma@corp.com",
          "rohan.verma@corp.com",
          "priya.nair@corp.com"
        ],
        "grid": [
          [
            "First Name",
            "Last Name",
            "Generated Corporate Email"
          ],
          [
            "Ananya",
            "Sharma",
            ""
          ],
          [
            "Rohan",
            "Verma",
            ""
          ],
          [
            "Priya",
            "Nair",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, generate a lowercase corporate email in the format <code>firstname.lastname@corp.com</code> from trimmed First Name (<strong>A2</strong>) and Last Name (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "ananya.sharma@corp.com (3 emails in C2:C4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Corporate Email Generator: Assembles standardized lowercase corporate emails from name components.",
        "task": "Enter a formula using <code>LOWER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=LOWER(TRIM(A2) & \".\" & TRIM(B2) & \"@corp.com\")",
        "expected": "ananya.sharma@corp.com",
        "expectedList": [
          "ananya.sharma@corp.com",
          "rohan.verma@corp.com",
          "priya.nair@corp.com"
        ],
        "grid": [
          [
            "First Name",
            "Last Name",
            "Generated Corporate Email"
          ],
          [
            "Ananya",
            "Sharma",
            ""
          ],
          [
            "Rohan",
            "Verma",
            ""
          ],
          [
            "Priya",
            "Nair",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, generate a lowercase corporate email in the format <code>firstname.lastname@corp.com</code> from trimmed First Name (<strong>A2</strong>) and Last Name (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "ananya.sharma@corp.com (3 emails in C2:C4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using LOWER.",
        "task": "Enter a formula using <code>LOWER</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=LOWER(TRIM(A2) & \".\" & TRIM(B2) & \"@corp.com\")",
        "expected": "ananya.sharma@corp.com",
        "expectedList": [
          "ananya.sharma@corp.com",
          "rohan.verma@corp.com",
          "priya.nair@corp.com"
        ],
        "grid": [
          [
            "First Name",
            "Last Name",
            "Generated Corporate Email"
          ],
          [
            "Ananya",
            "Sharma",
            ""
          ],
          [
            "Rohan",
            "Verma",
            ""
          ],
          [
            "Priya",
            "Nair",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, generate a lowercase corporate email in the format <code>firstname.lastname@corp.com</code> from trimmed First Name (<strong>A2</strong>) and Last Name (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "ananya.sharma@corp.com (3 emails in C2:C4)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, generate a lowercase corporate email in the format <code>firstname.lastname@corp.com</code> from trimmed First Name (<strong>A2</strong>) and Last Name (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
    "expectedOutcome": "ananya.sharma@corp.com (3 emails in C2:C4)"
  },
  {
    "id": "PROPER",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text"
    ],
    "syntax": "=PROPER(text)",
    "example": "=PROPER(A1)",
    "explanation": "Customer Name Formatter: Normalizes all-caps or all-lowercase CRM entries into proper title case.",
    "task": "Enter a formula using <code>PROPER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=PROPER(TRIM(A2))",
    "expected": "Ananya Sharma",
    "expectedList": [
      "Ananya Sharma",
      "Rohan Verma",
      "Priya Nair"
    ],
    "grid": [
      [
        "Raw CRM Entry",
        "Formatted Customer Name"
      ],
      [
        "ANANYA SHARMA",
        ""
      ],
      [
        "rohan verma",
        ""
      ],
      [
        "  priya   nair  ",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of PROPER.",
        "task": "Enter a formula using <code>PROPER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=PROPER(TRIM(A2))",
        "expected": "Ananya Sharma",
        "expectedList": [
          "Ananya Sharma",
          "Rohan Verma",
          "Priya Nair"
        ],
        "grid": [
          [
            "Raw CRM Entry",
            "Formatted Customer Name"
          ],
          [
            "ANANYA SHARMA",
            ""
          ],
          [
            "rohan verma",
            ""
          ],
          [
            "  priya   nair  ",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, trim excess spaces from Raw CRM Entry (<strong>A2</strong>) and convert it to Proper Title Case, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Ananya Sharma (B2:B4 → Ananya Sharma, Rohan Verma, Priya Nair)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Customer Name Formatter: Normalizes all-caps or all-lowercase CRM entries into proper title case.",
        "task": "Enter a formula using <code>PROPER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=PROPER(TRIM(A2))",
        "expected": "Ananya Sharma",
        "expectedList": [
          "Ananya Sharma",
          "Rohan Verma",
          "Priya Nair"
        ],
        "grid": [
          [
            "Raw CRM Entry",
            "Formatted Customer Name"
          ],
          [
            "ANANYA SHARMA",
            ""
          ],
          [
            "rohan verma",
            ""
          ],
          [
            "  priya   nair  ",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, trim excess spaces from Raw CRM Entry (<strong>A2</strong>) and convert it to Proper Title Case, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Ananya Sharma (B2:B4 → Ananya Sharma, Rohan Verma, Priya Nair)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using PROPER.",
        "task": "Enter a formula using <code>PROPER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=PROPER(TRIM(A2))",
        "expected": "Ananya Sharma",
        "expectedList": [
          "Ananya Sharma",
          "Rohan Verma",
          "Priya Nair"
        ],
        "grid": [
          [
            "Raw CRM Entry",
            "Formatted Customer Name"
          ],
          [
            "ANANYA SHARMA",
            ""
          ],
          [
            "rohan verma",
            ""
          ],
          [
            "  priya   nair  ",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, trim excess spaces from Raw CRM Entry (<strong>A2</strong>) and convert it to Proper Title Case, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Ananya Sharma (B2:B4 → Ananya Sharma, Rohan Verma, Priya Nair)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, trim excess spaces from Raw CRM Entry (<strong>A2</strong>) and convert it to Proper Title Case, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "Ananya Sharma (B2:B4 → Ananya Sharma, Rohan Verma, Priya Nair)"
  },
  {
    "id": "CONCAT",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text1",
      "[text2]",
      "..."
    ],
    "syntax": "=CONCAT(text1, [text2], ...)",
    "example": "=CONCAT(A1, \" \", B1)",
    "explanation": "Full Shipping Address Builder: Combines Street, City, and PIN code into a formatted address string.",
    "task": "Enter a formula using <code>CONCAT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=CONCAT(A2, \", \", B2, \" - \", C2)",
    "expected": "101 Indiranagar, Bengaluru - 560038",
    "expectedList": [
      "101 Indiranagar, Bengaluru - 560038",
      "204 Marine Drive, Mumbai - 400020",
      "502 Connaught Place, New Delhi - 110001"
    ],
    "grid": [
      [
        "Street Address",
        "City",
        "PIN Code",
        "Full Delivery Address"
      ],
      [
        "101 Indiranagar",
        "Bengaluru",
        "560038",
        ""
      ],
      [
        "204 Marine Drive",
        "Mumbai",
        "400020",
        ""
      ],
      [
        "502 Connaught Place",
        "New Delhi",
        "110001",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CONCAT.",
        "task": "Enter a formula using <code>CONCAT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=CONCAT(A2, \", \", B2, \" - \", C2)",
        "expected": "101 Indiranagar, Bengaluru - 560038",
        "expectedList": [
          "101 Indiranagar, Bengaluru - 560038",
          "204 Marine Drive, Mumbai - 400020",
          "502 Connaught Place, New Delhi - 110001"
        ],
        "grid": [
          [
            "Street Address",
            "City",
            "PIN Code",
            "Full Delivery Address"
          ],
          [
            "101 Indiranagar",
            "Bengaluru",
            "560038",
            ""
          ],
          [
            "204 Marine Drive",
            "Mumbai",
            "400020",
            ""
          ],
          [
            "502 Connaught Place",
            "New Delhi",
            "110001",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, combine Street Address (<strong>A2</strong>), City (<strong>B2</strong>), and PIN Code (<strong>C2</strong>) formatted as <code>&lt;Street&gt;, &lt;City&gt; - &lt;PIN&gt;</code>, then drag down through <strong>D4</strong>.",
        "expectedOutcome": "101 Indiranagar, Bengaluru - 560038"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Full Shipping Address Builder: Combines Street, City, and PIN code into a formatted address string.",
        "task": "Enter a formula using <code>CONCAT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=CONCAT(A2, \", \", B2, \" - \", C2)",
        "expected": "101 Indiranagar, Bengaluru - 560038",
        "expectedList": [
          "101 Indiranagar, Bengaluru - 560038",
          "204 Marine Drive, Mumbai - 400020",
          "502 Connaught Place, New Delhi - 110001"
        ],
        "grid": [
          [
            "Street Address",
            "City",
            "PIN Code",
            "Full Delivery Address"
          ],
          [
            "101 Indiranagar",
            "Bengaluru",
            "560038",
            ""
          ],
          [
            "204 Marine Drive",
            "Mumbai",
            "400020",
            ""
          ],
          [
            "502 Connaught Place",
            "New Delhi",
            "110001",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, combine Street Address (<strong>A2</strong>), City (<strong>B2</strong>), and PIN Code (<strong>C2</strong>) formatted as <code>&lt;Street&gt;, &lt;City&gt; - &lt;PIN&gt;</code>, then drag down through <strong>D4</strong>.",
        "expectedOutcome": "101 Indiranagar, Bengaluru - 560038"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CONCAT.",
        "task": "Enter a formula using <code>CONCAT</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=CONCAT(A2, \", \", B2, \" - \", C2)",
        "expected": "101 Indiranagar, Bengaluru - 560038",
        "expectedList": [
          "101 Indiranagar, Bengaluru - 560038",
          "204 Marine Drive, Mumbai - 400020",
          "502 Connaught Place, New Delhi - 110001"
        ],
        "grid": [
          [
            "Street Address",
            "City",
            "PIN Code",
            "Full Delivery Address"
          ],
          [
            "101 Indiranagar",
            "Bengaluru",
            "560038",
            ""
          ],
          [
            "204 Marine Drive",
            "Mumbai",
            "400020",
            ""
          ],
          [
            "502 Connaught Place",
            "New Delhi",
            "110001",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, combine Street Address (<strong>A2</strong>), City (<strong>B2</strong>), and PIN Code (<strong>C2</strong>) formatted as <code>&lt;Street&gt;, &lt;City&gt; - &lt;PIN&gt;</code>, then drag down through <strong>D4</strong>.",
        "expectedOutcome": "101 Indiranagar, Bengaluru - 560038"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, combine Street Address (<strong>A2</strong>), City (<strong>B2</strong>), and PIN Code (<strong>C2</strong>) formatted as <code>&lt;Street&gt;, &lt;City&gt; - &lt;PIN&gt;</code>, then drag down through <strong>D4</strong>.",
    "expectedOutcome": "101 Indiranagar, Bengaluru - 560038"
  },
  {
    "id": "REPT",
    "tier": "Basic",
    "category": "Text",
    "params": [
      "text",
      "number_times"
    ],
    "syntax": "=REPT(text, number_times)",
    "example": "=REPT(\"*\", 5)",
    "explanation": "In-Cell Progress Bar: Visualizes project completion percentage (0%-100%) using repeated block glyphs.",
    "task": "Enter a formula using <code>REPT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=REPT(\"█\", ROUND(B2*10, 0))",
    "expected": "████████",
    "expectedList": [
      "████████",
      "█████",
      "██████████"
    ],
    "grid": [
      [
        "Project Initiative",
        "Completion %",
        "Visual Progress Bar"
      ],
      [
        "Data Warehouse Migration",
        0.8,
        ""
      ],
      [
        "CRM Integration",
        0.5,
        ""
      ],
      [
        "SOC-2 Compliance",
        1,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of REPT.",
        "task": "Enter a formula using <code>REPT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=REPT(\"█\", ROUND(B2*10, 0))",
        "expected": "████████",
        "expectedList": [
          "████████",
          "█████",
          "██████████"
        ],
        "grid": [
          [
            "Project Initiative",
            "Completion %",
            "Visual Progress Bar"
          ],
          [
            "Data Warehouse Migration",
            0.8,
            ""
          ],
          [
            "CRM Integration",
            0.5,
            ""
          ],
          [
            "SOC-2 Compliance",
            1,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, build an in-cell progress bar by repeating the solid block glyph <code>\"█\"</code> scaled to Completion % (<strong>B2</strong>) out of 10 (<code>ROUND(B2*10, 0)</code>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "████████ (C2: 8, C3: 5, C4: 10 blocks)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "In-Cell Progress Bar: Visualizes project completion percentage (0%-100%) using repeated block glyphs.",
        "task": "Enter a formula using <code>REPT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=REPT(\"█\", ROUND(B2*10, 0))",
        "expected": "████████",
        "expectedList": [
          "████████",
          "█████",
          "██████████"
        ],
        "grid": [
          [
            "Project Initiative",
            "Completion %",
            "Visual Progress Bar"
          ],
          [
            "Data Warehouse Migration",
            0.8,
            ""
          ],
          [
            "CRM Integration",
            0.5,
            ""
          ],
          [
            "SOC-2 Compliance",
            1,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, build an in-cell progress bar by repeating the solid block glyph <code>\"█\"</code> scaled to Completion % (<strong>B2</strong>) out of 10 (<code>ROUND(B2*10, 0)</code>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "████████ (C2: 8, C3: 5, C4: 10 blocks)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using REPT.",
        "task": "Enter a formula using <code>REPT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=REPT(\"█\", ROUND(B2*10, 0))",
        "expected": "████████",
        "expectedList": [
          "████████",
          "█████",
          "██████████"
        ],
        "grid": [
          [
            "Project Initiative",
            "Completion %",
            "Visual Progress Bar"
          ],
          [
            "Data Warehouse Migration",
            0.8,
            ""
          ],
          [
            "CRM Integration",
            0.5,
            ""
          ],
          [
            "SOC-2 Compliance",
            1,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, build an in-cell progress bar by repeating the solid block glyph <code>\"█\"</code> scaled to Completion % (<strong>B2</strong>) out of 10 (<code>ROUND(B2*10, 0)</code>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "████████ (C2: 8, C3: 5, C4: 10 blocks)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, build an in-cell progress bar by repeating the solid block glyph <code>\"█\"</code> scaled to Completion % (<strong>B2</strong>) out of 10 (<code>ROUND(B2*10, 0)</code>), then drag down through <strong>C4</strong>.",
    "expectedOutcome": "████████ (C2: 8, C3: 5, C4: 10 blocks)"
  },
  {
    "id": "TODAY",
    "tier": "Basic",
    "category": "Date & Time",
    "params": [],
    "syntax": "=TODAY()",
    "example": "=TODAY()",
    "explanation": "Invoice Aging Bucket: Computes overdue days from Due Date against live today date without negatives.",
    "task": "Enter a formula using <code>TODAY</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "solution": "=MAX(0, TODAY() - B2)",
    "expectedType": "number",
    "grid": [
      [
        "Invoice ID",
        "Due Date",
        "Overdue Days"
      ],
      [
        "INV-801",
        "2026-01-15",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TODAY.",
        "task": "Enter a formula using <code>TODAY</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=MAX(0, TODAY() - B2)",
        "expectedType": "number",
        "grid": [
          [
            "Invoice ID",
            "Due Date",
            "Overdue Days"
          ],
          [
            "INV-801",
            "2026-01-15",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate overdue aging days by subtracting Due Date (<strong>B2</strong>) from <code>TODAY()</code>, bounded at a minimum of <strong>0</strong>.",
        "expectedOutcome": "Numeric count of overdue days (≥ 0)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Invoice Aging Bucket: Computes overdue days from Due Date against live today date without negatives.",
        "task": "Enter a formula using <code>TODAY</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=MAX(0, TODAY() - B2)",
        "expectedType": "number",
        "grid": [
          [
            "Invoice ID",
            "Due Date",
            "Overdue Days"
          ],
          [
            "INV-801",
            "2026-01-15",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate overdue aging days by subtracting Due Date (<strong>B2</strong>) from <code>TODAY()</code>, bounded at a minimum of <strong>0</strong>.",
        "expectedOutcome": "Numeric count of overdue days (≥ 0)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TODAY.",
        "task": "Enter a formula using <code>TODAY</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=MAX(0, TODAY() - B2)",
        "expectedType": "number",
        "grid": [
          [
            "Invoice ID",
            "Due Date",
            "Overdue Days"
          ],
          [
            "INV-801",
            "2026-01-15",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate overdue aging days by subtracting Due Date (<strong>B2</strong>) from <code>TODAY()</code>, bounded at a minimum of <strong>0</strong>.",
        "expectedOutcome": "Numeric count of overdue days (≥ 0)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, calculate overdue aging days by subtracting Due Date (<strong>B2</strong>) from <code>TODAY()</code>, bounded at a minimum of <strong>0</strong>.",
    "expectedOutcome": "Numeric count of overdue days (≥ 0)"
  },
  {
    "id": "NOW",
    "tier": "Basic",
    "category": "Date & Time",
    "params": [],
    "syntax": "=NOW()",
    "example": "=NOW()",
    "explanation": "SLA Breach Timer: Compares ticket creation timestamp against NOW() to flag breach status.",
    "task": "Enter a formula using <code>NOW</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "solution": "=IF((NOW()-B2)*24 > 4, \"SLA Breached\", \"On Track\")",
    "expectedType": "string",
    "grid": [
      [
        "Incident ID",
        "Creation Timestamp",
        "SLA Health Status"
      ],
      [
        "INC-4029",
        "2026-02-01 08:00",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of NOW.",
        "task": "Enter a formula using <code>NOW</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=IF((NOW()-B2)*24 > 4, \"SLA Breached\", \"On Track\")",
        "expectedType": "string",
        "grid": [
          [
            "Incident ID",
            "Creation Timestamp",
            "SLA Health Status"
          ],
          [
            "INC-4029",
            "2026-02-01 08:00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, check if elapsed hours since Creation Timestamp (<strong>B2</strong>) compared to <code>NOW()</code> exceed <strong>4</strong> hours (<code>(NOW()-B2)*24 &gt; 4</code>): output <code>\"SLA Breached\"</code> if exceeded, else <code>\"On Track\"</code>.",
        "expectedOutcome": "\"SLA Breached\" or \"On Track\""
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "SLA Breach Timer: Compares ticket creation timestamp against NOW() to flag breach status.",
        "task": "Enter a formula using <code>NOW</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=IF((NOW()-B2)*24 > 4, \"SLA Breached\", \"On Track\")",
        "expectedType": "string",
        "grid": [
          [
            "Incident ID",
            "Creation Timestamp",
            "SLA Health Status"
          ],
          [
            "INC-4029",
            "2026-02-01 08:00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, check if elapsed hours since Creation Timestamp (<strong>B2</strong>) compared to <code>NOW()</code> exceed <strong>4</strong> hours (<code>(NOW()-B2)*24 &gt; 4</code>): output <code>\"SLA Breached\"</code> if exceeded, else <code>\"On Track\"</code>.",
        "expectedOutcome": "\"SLA Breached\" or \"On Track\""
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using NOW.",
        "task": "Enter a formula using <code>NOW</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=IF((NOW()-B2)*24 > 4, \"SLA Breached\", \"On Track\")",
        "expectedType": "string",
        "grid": [
          [
            "Incident ID",
            "Creation Timestamp",
            "SLA Health Status"
          ],
          [
            "INC-4029",
            "2026-02-01 08:00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, check if elapsed hours since Creation Timestamp (<strong>B2</strong>) compared to <code>NOW()</code> exceed <strong>4</strong> hours (<code>(NOW()-B2)*24 &gt; 4</code>): output <code>\"SLA Breached\"</code> if exceeded, else <code>\"On Track\"</code>.",
        "expectedOutcome": "\"SLA Breached\" or \"On Track\""
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, check if elapsed hours since Creation Timestamp (<strong>B2</strong>) compared to <code>NOW()</code> exceed <strong>4</strong> hours (<code>(NOW()-B2)*24 &gt; 4</code>): output <code>\"SLA Breached\"</code> if exceeded, else <code>\"On Track\"</code>.",
    "expectedOutcome": "\"SLA Breached\" or \"On Track\""
  },
  {
    "id": "DAY",
    "tier": "Basic",
    "category": "Date & Time",
    "params": [
      "serial_number"
    ],
    "syntax": "=DAY(serial_number)",
    "example": "=DAY(A1)",
    "explanation": "Mid-Month Billing Cycle Check: Identifies invoices issued on or after the 15th to assign billing cycle.",
    "task": "Enter a formula using <code>DAY</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=IF(DAY(A2)>=15, \"Cycle B\", \"Cycle A\")",
    "expected": "Cycle A",
    "expectedList": [
      "Cycle A",
      "Cycle B",
      "Cycle B"
    ],
    "grid": [
      [
        "Invoice Date",
        "Billing Cycle"
      ],
      [
        "2026-03-05",
        ""
      ],
      [
        "2026-03-18",
        ""
      ],
      [
        "2026-03-29",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of DAY.",
        "task": "Enter a formula using <code>DAY</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(DAY(A2)>=15, \"Cycle B\", \"Cycle A\")",
        "expected": "Cycle A",
        "expectedList": [
          "Cycle A",
          "Cycle B",
          "Cycle B"
        ],
        "grid": [
          [
            "Invoice Date",
            "Billing Cycle"
          ],
          [
            "2026-03-05",
            ""
          ],
          [
            "2026-03-18",
            ""
          ],
          [
            "2026-03-29",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, assign Invoice Date (<strong>A2</strong>) to <code>\"Cycle B\"</code> if the day of the month is <code>&gt;= 15</code>, otherwise <code>\"Cycle A\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Cycle A (B2:B4 → Cycle A, Cycle B, Cycle B)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Mid-Month Billing Cycle Check: Identifies invoices issued on or after the 15th to assign billing cycle.",
        "task": "Enter a formula using <code>DAY</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(DAY(A2)>=15, \"Cycle B\", \"Cycle A\")",
        "expected": "Cycle A",
        "expectedList": [
          "Cycle A",
          "Cycle B",
          "Cycle B"
        ],
        "grid": [
          [
            "Invoice Date",
            "Billing Cycle"
          ],
          [
            "2026-03-05",
            ""
          ],
          [
            "2026-03-18",
            ""
          ],
          [
            "2026-03-29",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, assign Invoice Date (<strong>A2</strong>) to <code>\"Cycle B\"</code> if the day of the month is <code>&gt;= 15</code>, otherwise <code>\"Cycle A\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Cycle A (B2:B4 → Cycle A, Cycle B, Cycle B)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using DAY.",
        "task": "Enter a formula using <code>DAY</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(DAY(A2)>=15, \"Cycle B\", \"Cycle A\")",
        "expected": "Cycle A",
        "expectedList": [
          "Cycle A",
          "Cycle B",
          "Cycle B"
        ],
        "grid": [
          [
            "Invoice Date",
            "Billing Cycle"
          ],
          [
            "2026-03-05",
            ""
          ],
          [
            "2026-03-18",
            ""
          ],
          [
            "2026-03-29",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, assign Invoice Date (<strong>A2</strong>) to <code>\"Cycle B\"</code> if the day of the month is <code>&gt;= 15</code>, otherwise <code>\"Cycle A\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Cycle A (B2:B4 → Cycle A, Cycle B, Cycle B)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, assign Invoice Date (<strong>A2</strong>) to <code>\"Cycle B\"</code> if the day of the month is <code>&gt;= 15</code>, otherwise <code>\"Cycle A\"</code>, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "Cycle A (B2:B4 → Cycle A, Cycle B, Cycle B)"
  },
  {
    "id": "MONTH",
    "tier": "Basic",
    "category": "Date & Time",
    "params": [
      "serial_number"
    ],
    "syntax": "=MONTH(serial_number)",
    "example": "=MONTH(A1)",
    "explanation": "Q1-Q4 Quarter Classifier: Extracts month number from transaction dates to determine fiscal quarter.",
    "task": "Enter a formula using <code>MONTH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=\"Q\" & ROUNDUP(MONTH(A2)/3, 0)",
    "expected": "Q1",
    "expectedList": [
      "Q1",
      "Q2",
      "Q4"
    ],
    "grid": [
      [
        "Order Date",
        "Fiscal Quarter"
      ],
      [
        "2026-02-14",
        ""
      ],
      [
        "2026-05-20",
        ""
      ],
      [
        "2026-11-10",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MONTH.",
        "task": "Enter a formula using <code>MONTH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=\"Q\" & ROUNDUP(MONTH(A2)/3, 0)",
        "expected": "Q1",
        "expectedList": [
          "Q1",
          "Q2",
          "Q4"
        ],
        "grid": [
          [
            "Order Date",
            "Fiscal Quarter"
          ],
          [
            "2026-02-14",
            ""
          ],
          [
            "2026-05-20",
            ""
          ],
          [
            "2026-11-10",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, map Order Date (<strong>A2</strong>) to its fiscal quarter label (<code>\"Q1\"</code>–<code>\"Q4\"</code>) using its month number, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Q1 (B2:B4 → Q1, Q2, Q4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Q1-Q4 Quarter Classifier: Extracts month number from transaction dates to determine fiscal quarter.",
        "task": "Enter a formula using <code>MONTH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=\"Q\" & ROUNDUP(MONTH(A2)/3, 0)",
        "expected": "Q1",
        "expectedList": [
          "Q1",
          "Q2",
          "Q4"
        ],
        "grid": [
          [
            "Order Date",
            "Fiscal Quarter"
          ],
          [
            "2026-02-14",
            ""
          ],
          [
            "2026-05-20",
            ""
          ],
          [
            "2026-11-10",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, map Order Date (<strong>A2</strong>) to its fiscal quarter label (<code>\"Q1\"</code>–<code>\"Q4\"</code>) using its month number, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Q1 (B2:B4 → Q1, Q2, Q4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MONTH.",
        "task": "Enter a formula using <code>MONTH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=\"Q\" & ROUNDUP(MONTH(A2)/3, 0)",
        "expected": "Q1",
        "expectedList": [
          "Q1",
          "Q2",
          "Q4"
        ],
        "grid": [
          [
            "Order Date",
            "Fiscal Quarter"
          ],
          [
            "2026-02-14",
            ""
          ],
          [
            "2026-05-20",
            ""
          ],
          [
            "2026-11-10",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, map Order Date (<strong>A2</strong>) to its fiscal quarter label (<code>\"Q1\"</code>–<code>\"Q4\"</code>) using its month number, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Q1 (B2:B4 → Q1, Q2, Q4)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, map Order Date (<strong>A2</strong>) to its fiscal quarter label (<code>\"Q1\"</code>–<code>\"Q4\"</code>) using its month number, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "Q1 (B2:B4 → Q1, Q2, Q4)"
  },
  {
    "id": "YEAR",
    "tier": "Basic",
    "category": "Date & Time",
    "params": [
      "serial_number"
    ],
    "syntax": "=YEAR(serial_number)",
    "example": "=YEAR(A1)",
    "explanation": "YoY Cohort Filter: Includes transaction revenue only if the booking occurred in fiscal year 2026.",
    "task": "Enter a formula using <code>YEAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=IF(YEAR(A2)=2026, B2, 0)",
    "expected": 45000,
    "expectedList": [
      45000,
      0,
      82000,
      0
    ],
    "grid": [
      [
        "Transaction Date",
        "Gross Booking",
        "2026 Cohort Revenue"
      ],
      [
        "2026-04-12",
        45000,
        ""
      ],
      [
        "2025-11-20",
        60000,
        ""
      ],
      [
        "2026-08-05",
        82000,
        ""
      ],
      [
        "2024-12-15",
        30000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of YEAR.",
        "task": "Enter a formula using <code>YEAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(YEAR(A2)=2026, B2, 0)",
        "expected": 45000,
        "expectedList": [
          45000,
          0,
          82000,
          0
        ],
        "grid": [
          [
            "Transaction Date",
            "Gross Booking",
            "2026 Cohort Revenue"
          ],
          [
            "2026-04-12",
            45000,
            ""
          ],
          [
            "2025-11-20",
            60000,
            ""
          ],
          [
            "2026-08-05",
            82000,
            ""
          ],
          [
            "2024-12-15",
            30000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, recognize Gross Booking (<strong>B2</strong>) only if the Transaction Date (<strong>A2</strong>) is in year <strong>2026</strong> (otherwise <strong>0</strong>), then drag down through <strong>C5</strong>.",
        "expectedOutcome": "45,000 (C2:C5 → 45,000, 0, 82,000, 0)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "YoY Cohort Filter: Includes transaction revenue only if the booking occurred in fiscal year 2026.",
        "task": "Enter a formula using <code>YEAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(YEAR(A2)=2026, B2, 0)",
        "expected": 45000,
        "expectedList": [
          45000,
          0,
          82000,
          0
        ],
        "grid": [
          [
            "Transaction Date",
            "Gross Booking",
            "2026 Cohort Revenue"
          ],
          [
            "2026-04-12",
            45000,
            ""
          ],
          [
            "2025-11-20",
            60000,
            ""
          ],
          [
            "2026-08-05",
            82000,
            ""
          ],
          [
            "2024-12-15",
            30000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, recognize Gross Booking (<strong>B2</strong>) only if the Transaction Date (<strong>A2</strong>) is in year <strong>2026</strong> (otherwise <strong>0</strong>), then drag down through <strong>C5</strong>.",
        "expectedOutcome": "45,000 (C2:C5 → 45,000, 0, 82,000, 0)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using YEAR.",
        "task": "Enter a formula using <code>YEAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(YEAR(A2)=2026, B2, 0)",
        "expected": 45000,
        "expectedList": [
          45000,
          0,
          82000,
          0
        ],
        "grid": [
          [
            "Transaction Date",
            "Gross Booking",
            "2026 Cohort Revenue"
          ],
          [
            "2026-04-12",
            45000,
            ""
          ],
          [
            "2025-11-20",
            60000,
            ""
          ],
          [
            "2026-08-05",
            82000,
            ""
          ],
          [
            "2024-12-15",
            30000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, recognize Gross Booking (<strong>B2</strong>) only if the Transaction Date (<strong>A2</strong>) is in year <strong>2026</strong> (otherwise <strong>0</strong>), then drag down through <strong>C5</strong>.",
        "expectedOutcome": "45,000 (C2:C5 → 45,000, 0, 82,000, 0)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, recognize Gross Booking (<strong>B2</strong>) only if the Transaction Date (<strong>A2</strong>) is in year <strong>2026</strong> (otherwise <strong>0</strong>), then drag down through <strong>C5</strong>.",
    "expectedOutcome": "45,000 (C2:C5 → 45,000, 0, 82,000, 0)"
  },
  {
    "id": "MIN",
    "tier": "Basic",
    "category": "Statistical",
    "params": [
      "number1",
      "[number2]",
      "..."
    ],
    "syntax": "=MIN(number1, [number2], ...)",
    "example": "=MIN(A1:A10)",
    "explanation": "Lowest Vendor Bid Highlight: Calculates vendor quote variance against the lowest market bid.",
    "task": "Enter a formula using <code>MIN</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 5,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=B2 - MIN($B$2:$B$6)",
    "expected": 250,
    "expectedList": [
      250,
      0,
      400,
      150,
      300
    ],
    "grid": [
      [
        "Vendor Name",
        "Bid Quote ($)",
        "Variance Over Lowest Bid"
      ],
      [
        "Vendor Alpha",
        1450,
        ""
      ],
      [
        "Vendor Beta",
        1200,
        ""
      ],
      [
        "Vendor Gamma",
        1600,
        ""
      ],
      [
        "Vendor Delta",
        1350,
        ""
      ],
      [
        "Vendor Epsilon",
        1500,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MIN.",
        "task": "Enter a formula using <code>MIN</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=B2 - MIN($B$2:$B$6)",
        "expected": 250,
        "expectedList": [
          250,
          0,
          400,
          150,
          300
        ],
        "grid": [
          [
            "Vendor Name",
            "Bid Quote ($)",
            "Variance Over Lowest Bid"
          ],
          [
            "Vendor Alpha",
            1450,
            ""
          ],
          [
            "Vendor Beta",
            1200,
            ""
          ],
          [
            "Vendor Gamma",
            1600,
            ""
          ],
          [
            "Vendor Delta",
            1350,
            ""
          ],
          [
            "Vendor Epsilon",
            1500,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate each vendor bid's variance above the lowest bid in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "250 (C2:C6 → 250, 0, 400, 150, 300)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Lowest Vendor Bid Highlight: Calculates vendor quote variance against the lowest market bid.",
        "task": "Enter a formula using <code>MIN</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=B2 - MIN($B$2:$B$6)",
        "expected": 250,
        "expectedList": [
          250,
          0,
          400,
          150,
          300
        ],
        "grid": [
          [
            "Vendor Name",
            "Bid Quote ($)",
            "Variance Over Lowest Bid"
          ],
          [
            "Vendor Alpha",
            1450,
            ""
          ],
          [
            "Vendor Beta",
            1200,
            ""
          ],
          [
            "Vendor Gamma",
            1600,
            ""
          ],
          [
            "Vendor Delta",
            1350,
            ""
          ],
          [
            "Vendor Epsilon",
            1500,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate each vendor bid's variance above the lowest bid in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "250 (C2:C6 → 250, 0, 400, 150, 300)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MIN.",
        "task": "Enter a formula using <code>MIN</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=B2 - MIN($B$2:$B$6)",
        "expected": 250,
        "expectedList": [
          250,
          0,
          400,
          150,
          300
        ],
        "grid": [
          [
            "Vendor Name",
            "Bid Quote ($)",
            "Variance Over Lowest Bid"
          ],
          [
            "Vendor Alpha",
            1450,
            ""
          ],
          [
            "Vendor Beta",
            1200,
            ""
          ],
          [
            "Vendor Gamma",
            1600,
            ""
          ],
          [
            "Vendor Delta",
            1350,
            ""
          ],
          [
            "Vendor Epsilon",
            1500,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate each vendor bid's variance above the lowest bid in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "250 (C2:C6 → 250, 0, 400, 150, 300)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, calculate each vendor bid's variance above the lowest bid in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
    "expectedOutcome": "250 (C2:C6 → 250, 0, 400, 150, 300)"
  },
  {
    "id": "MAX",
    "tier": "Basic",
    "category": "Statistical",
    "params": [
      "number1",
      "[number2]",
      "..."
    ],
    "syntax": "=MAX(number1, [number2], ...)",
    "example": "=MAX(A1:A10)",
    "explanation": "% of Peak Performance: Expresses each sales rep revenue as a percentage of the team top performer.",
    "task": "Enter a formula using <code>MAX</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 5,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=B2 / MAX($B$2:$B$6)",
    "expected": 0.8,
    "expectedList": [
      0.8,
      1,
      0.6,
      0.9,
      0.75
    ],
    "grid": [
      [
        "Sales Rep",
        "Quarterly Revenue",
        "Ratio of Peak Performer"
      ],
      [
        "Ananya Sharma",
        80000,
        ""
      ],
      [
        "Rohan Verma",
        100000,
        ""
      ],
      [
        "Priya Nair",
        60000,
        ""
      ],
      [
        "Vikram Das",
        90000,
        ""
      ],
      [
        "Kavita Rao",
        75000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MAX.",
        "task": "Enter a formula using <code>MAX</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=B2 / MAX($B$2:$B$6)",
        "expected": 0.8,
        "expectedList": [
          0.8,
          1,
          0.6,
          0.9,
          0.75
        ],
        "grid": [
          [
            "Sales Rep",
            "Quarterly Revenue",
            "Ratio of Peak Performer"
          ],
          [
            "Ananya Sharma",
            80000,
            ""
          ],
          [
            "Rohan Verma",
            100000,
            ""
          ],
          [
            "Priya Nair",
            60000,
            ""
          ],
          [
            "Vikram Das",
            90000,
            ""
          ],
          [
            "Kavita Rao",
            75000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, express each rep's Quarterly Revenue (<strong>B2</strong>) as a ratio of the team's peak revenue in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "0.8 (C2:C6 → 0.8, 1, 0.6, 0.9, 0.75)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "% of Peak Performance: Expresses each sales rep revenue as a percentage of the team top performer.",
        "task": "Enter a formula using <code>MAX</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=B2 / MAX($B$2:$B$6)",
        "expected": 0.8,
        "expectedList": [
          0.8,
          1,
          0.6,
          0.9,
          0.75
        ],
        "grid": [
          [
            "Sales Rep",
            "Quarterly Revenue",
            "Ratio of Peak Performer"
          ],
          [
            "Ananya Sharma",
            80000,
            ""
          ],
          [
            "Rohan Verma",
            100000,
            ""
          ],
          [
            "Priya Nair",
            60000,
            ""
          ],
          [
            "Vikram Das",
            90000,
            ""
          ],
          [
            "Kavita Rao",
            75000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, express each rep's Quarterly Revenue (<strong>B2</strong>) as a ratio of the team's peak revenue in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "0.8 (C2:C6 → 0.8, 1, 0.6, 0.9, 0.75)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MAX.",
        "task": "Enter a formula using <code>MAX</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=B2 / MAX($B$2:$B$6)",
        "expected": 0.8,
        "expectedList": [
          0.8,
          1,
          0.6,
          0.9,
          0.75
        ],
        "grid": [
          [
            "Sales Rep",
            "Quarterly Revenue",
            "Ratio of Peak Performer"
          ],
          [
            "Ananya Sharma",
            80000,
            ""
          ],
          [
            "Rohan Verma",
            100000,
            ""
          ],
          [
            "Priya Nair",
            60000,
            ""
          ],
          [
            "Vikram Das",
            90000,
            ""
          ],
          [
            "Kavita Rao",
            75000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, express each rep's Quarterly Revenue (<strong>B2</strong>) as a ratio of the team's peak revenue in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "0.8 (C2:C6 → 0.8, 1, 0.6, 0.9, 0.75)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, express each rep's Quarterly Revenue (<strong>B2</strong>) as a ratio of the team's peak revenue in <strong>$B$2:$B$6</strong>, then drag down through <strong>C6</strong>.",
    "expectedOutcome": "0.8 (C2:C6 → 0.8, 1, 0.6, 0.9, 0.75)"
  },
  {
    "id": "AVERAGE",
    "tier": "Basic",
    "category": "Statistical",
    "params": [
      "number1",
      "[number2]",
      "..."
    ],
    "syntax": "=AVERAGE(number1, [number2], ...)",
    "example": "=AVERAGE(A1:A10)",
    "explanation": "Above-Average Performance Flag: Identifies retail store outlets beating regional average sales.",
    "task": "Enter a formula using <code>AVERAGE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 5,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=IF(B2 > AVERAGE($B$2:$B$6), \"Outperformer\", \"Below Avg\")",
    "expected": "Below Avg",
    "expectedList": [
      "Below Avg",
      "Outperformer",
      "Outperformer",
      "Below Avg",
      "Outperformer"
    ],
    "grid": [
      [
        "Store Outlet",
        "Monthly Sales",
        "Benchmark Status"
      ],
      [
        "Outlet North-1",
        45000,
        ""
      ],
      [
        "Outlet South-1",
        75000,
        ""
      ],
      [
        "Outlet West-1",
        68000,
        ""
      ],
      [
        "Outlet Central-1",
        42000,
        ""
      ],
      [
        "Outlet East-1",
        65000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of AVERAGE.",
        "task": "Enter a formula using <code>AVERAGE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(B2 > AVERAGE($B$2:$B$6), \"Outperformer\", \"Below Avg\")",
        "expected": "Below Avg",
        "expectedList": [
          "Below Avg",
          "Outperformer",
          "Outperformer",
          "Below Avg",
          "Outperformer"
        ],
        "grid": [
          [
            "Store Outlet",
            "Monthly Sales",
            "Benchmark Status"
          ],
          [
            "Outlet North-1",
            45000,
            ""
          ],
          [
            "Outlet South-1",
            75000,
            ""
          ],
          [
            "Outlet West-1",
            68000,
            ""
          ],
          [
            "Outlet Central-1",
            42000,
            ""
          ],
          [
            "Outlet East-1",
            65000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, flag each store in <strong>B2</strong> as <code>\"Outperformer\"</code> if Monthly Sales strictly exceed the regional average of <strong>$B$2:$B$6</strong>, otherwise <code>\"Below Avg\"</code>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "Below Avg (C2:C6 → Below Avg, Outperformer, Outperformer, Below Avg, Outperformer)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Above-Average Performance Flag: Identifies retail store outlets beating regional average sales.",
        "task": "Enter a formula using <code>AVERAGE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(B2 > AVERAGE($B$2:$B$6), \"Outperformer\", \"Below Avg\")",
        "expected": "Below Avg",
        "expectedList": [
          "Below Avg",
          "Outperformer",
          "Outperformer",
          "Below Avg",
          "Outperformer"
        ],
        "grid": [
          [
            "Store Outlet",
            "Monthly Sales",
            "Benchmark Status"
          ],
          [
            "Outlet North-1",
            45000,
            ""
          ],
          [
            "Outlet South-1",
            75000,
            ""
          ],
          [
            "Outlet West-1",
            68000,
            ""
          ],
          [
            "Outlet Central-1",
            42000,
            ""
          ],
          [
            "Outlet East-1",
            65000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, flag each store in <strong>B2</strong> as <code>\"Outperformer\"</code> if Monthly Sales strictly exceed the regional average of <strong>$B$2:$B$6</strong>, otherwise <code>\"Below Avg\"</code>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "Below Avg (C2:C6 → Below Avg, Outperformer, Outperformer, Below Avg, Outperformer)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using AVERAGE.",
        "task": "Enter a formula using <code>AVERAGE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(B2 > AVERAGE($B$2:$B$6), \"Outperformer\", \"Below Avg\")",
        "expected": "Below Avg",
        "expectedList": [
          "Below Avg",
          "Outperformer",
          "Outperformer",
          "Below Avg",
          "Outperformer"
        ],
        "grid": [
          [
            "Store Outlet",
            "Monthly Sales",
            "Benchmark Status"
          ],
          [
            "Outlet North-1",
            45000,
            ""
          ],
          [
            "Outlet South-1",
            75000,
            ""
          ],
          [
            "Outlet West-1",
            68000,
            ""
          ],
          [
            "Outlet Central-1",
            42000,
            ""
          ],
          [
            "Outlet East-1",
            65000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, flag each store in <strong>B2</strong> as <code>\"Outperformer\"</code> if Monthly Sales strictly exceed the regional average of <strong>$B$2:$B$6</strong>, otherwise <code>\"Below Avg\"</code>, then drag down through <strong>C6</strong>.",
        "expectedOutcome": "Below Avg (C2:C6 → Below Avg, Outperformer, Outperformer, Below Avg, Outperformer)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, flag each store in <strong>B2</strong> as <code>\"Outperformer\"</code> if Monthly Sales strictly exceed the regional average of <strong>$B$2:$B$6</strong>, otherwise <code>\"Below Avg\"</code>, then drag down through <strong>C6</strong>.",
    "expectedOutcome": "Below Avg (C2:C6 → Below Avg, Outperformer, Outperformer, Below Avg, Outperformer)"
  },
  {
    "id": "COUNT",
    "tier": "Basic",
    "category": "Statistical",
    "params": [
      "value1",
      "[value2]",
      "..."
    ],
    "syntax": "=COUNT(value1, [value2], ...)",
    "example": "=COUNT(A1:A10)",
    "explanation": "Numeric Audit Completion %: Computes inspection progress dividing completed numeric scores by total rows.",
    "task": "Enter a formula using <code>COUNT</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 7,
      "col": 1
    },
    "solution": "=COUNT(B2:B6) / COUNTA(A2:A6)",
    "expected": 0.8,
    "grid": [
      [
        "Audit Checkpoint",
        "Score (0-100)"
      ],
      [
        "Fire Safety Inspection",
        95
      ],
      [
        "Data Security Controls",
        88
      ],
      [
        "Electrical Grounding",
        "Pending"
      ],
      [
        "Emergency Exits",
        100
      ],
      [
        "First Aid Readiness",
        92
      ],
      [
        "",
        ""
      ],
      [
        "Audit Completion %",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of COUNT.",
        "task": "Enter a formula using <code>COUNT</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=COUNT(B2:B6) / COUNTA(A2:A6)",
        "expected": 0.8,
        "grid": [
          [
            "Audit Checkpoint",
            "Score (0-100)"
          ],
          [
            "Fire Safety Inspection",
            95
          ],
          [
            "Data Security Controls",
            88
          ],
          [
            "Electrical Grounding",
            "Pending"
          ],
          [
            "Emergency Exits",
            100
          ],
          [
            "First Aid Readiness",
            92
          ],
          [
            "",
            ""
          ],
          [
            "Audit Completion %",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, calculate the numeric audit completion rate by dividing the count of numeric scores in <strong>B2:B6</strong> by the count of all non-empty checkpoints in <strong>A2:A6</strong>.",
        "expectedOutcome": "0.8 (80%)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Numeric Audit Completion %: Computes inspection progress dividing completed numeric scores by total rows.",
        "task": "Enter a formula using <code>COUNT</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=COUNT(B2:B6) / COUNTA(A2:A6)",
        "expected": 0.8,
        "grid": [
          [
            "Audit Checkpoint",
            "Score (0-100)"
          ],
          [
            "Fire Safety Inspection",
            95
          ],
          [
            "Data Security Controls",
            88
          ],
          [
            "Electrical Grounding",
            "Pending"
          ],
          [
            "Emergency Exits",
            100
          ],
          [
            "First Aid Readiness",
            92
          ],
          [
            "",
            ""
          ],
          [
            "Audit Completion %",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, calculate the numeric audit completion rate by dividing the count of numeric scores in <strong>B2:B6</strong> by the count of all non-empty checkpoints in <strong>A2:A6</strong>.",
        "expectedOutcome": "0.8 (80%)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using COUNT.",
        "task": "Enter a formula using <code>COUNT</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=COUNT(B2:B6) / COUNTA(A2:A6)",
        "expected": 0.8,
        "grid": [
          [
            "Audit Checkpoint",
            "Score (0-100)"
          ],
          [
            "Fire Safety Inspection",
            95
          ],
          [
            "Data Security Controls",
            88
          ],
          [
            "Electrical Grounding",
            "Pending"
          ],
          [
            "Emergency Exits",
            100
          ],
          [
            "First Aid Readiness",
            92
          ],
          [
            "",
            ""
          ],
          [
            "Audit Completion %",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, calculate the numeric audit completion rate by dividing the count of numeric scores in <strong>B2:B6</strong> by the count of all non-empty checkpoints in <strong>A2:A6</strong>.",
        "expectedOutcome": "0.8 (80%)"
      }
    },
    "problemStatement": "In cell <strong>B8</strong>, calculate the numeric audit completion rate by dividing the count of numeric scores in <strong>B2:B6</strong> by the count of all non-empty checkpoints in <strong>A2:A6</strong>.",
    "expectedOutcome": "0.8 (80%)"
  },
  {
    "id": "COUNTA",
    "tier": "Basic",
    "category": "Statistical",
    "params": [
      "value1",
      "[value2]",
      "..."
    ],
    "syntax": "=COUNTA(value1, [value2], ...)",
    "example": "=COUNTA(A1:A10)",
    "explanation": "Active Headcount Counter: Counts all non-empty registered personnel rows in the roster.",
    "task": "Enter a formula using <code>COUNTA</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 7,
      "col": 1
    },
    "solution": "=COUNTA(A2:A6)",
    "expected": 5,
    "grid": [
      [
        "Registered Staff",
        "Department"
      ],
      [
        "Aarav Patel",
        "Engineering"
      ],
      [
        "Divya Rao",
        "Sales"
      ],
      [
        "Karthik Iyer",
        "Marketing"
      ],
      [
        "Sneha Menon",
        "Engineering"
      ],
      [
        "Vikram Das",
        "Sales"
      ],
      [
        "",
        ""
      ],
      [
        "Total Active Staff",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of COUNTA.",
        "task": "Enter a formula using <code>COUNTA</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=COUNTA(A2:A6)",
        "expected": 5,
        "grid": [
          [
            "Registered Staff",
            "Department"
          ],
          [
            "Aarav Patel",
            "Engineering"
          ],
          [
            "Divya Rao",
            "Sales"
          ],
          [
            "Karthik Iyer",
            "Marketing"
          ],
          [
            "Sneha Menon",
            "Engineering"
          ],
          [
            "Vikram Das",
            "Sales"
          ],
          [
            "",
            ""
          ],
          [
            "Total Active Staff",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, count all non-empty registered staff entries in <strong>A2:A6</strong>.",
        "expectedOutcome": "5"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Active Headcount Counter: Counts all non-empty registered personnel rows in the roster.",
        "task": "Enter a formula using <code>COUNTA</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=COUNTA(A2:A6)",
        "expected": 5,
        "grid": [
          [
            "Registered Staff",
            "Department"
          ],
          [
            "Aarav Patel",
            "Engineering"
          ],
          [
            "Divya Rao",
            "Sales"
          ],
          [
            "Karthik Iyer",
            "Marketing"
          ],
          [
            "Sneha Menon",
            "Engineering"
          ],
          [
            "Vikram Das",
            "Sales"
          ],
          [
            "",
            ""
          ],
          [
            "Total Active Staff",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, count all non-empty registered staff entries in <strong>A2:A6</strong>.",
        "expectedOutcome": "5"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using COUNTA.",
        "task": "Enter a formula using <code>COUNTA</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=COUNTA(A2:A6)",
        "expected": 5,
        "grid": [
          [
            "Registered Staff",
            "Department"
          ],
          [
            "Aarav Patel",
            "Engineering"
          ],
          [
            "Divya Rao",
            "Sales"
          ],
          [
            "Karthik Iyer",
            "Marketing"
          ],
          [
            "Sneha Menon",
            "Engineering"
          ],
          [
            "Vikram Das",
            "Sales"
          ],
          [
            "",
            ""
          ],
          [
            "Total Active Staff",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, count all non-empty registered staff entries in <strong>A2:A6</strong>.",
        "expectedOutcome": "5"
      }
    },
    "problemStatement": "In cell <strong>B8</strong>, count all non-empty registered staff entries in <strong>A2:A6</strong>.",
    "expectedOutcome": "5"
  },
  {
    "id": "COUNTBLANK",
    "tier": "Basic",
    "category": "Statistical",
    "params": [
      "range"
    ],
    "syntax": "=COUNTBLANK(range)",
    "example": "=COUNTBLANK(A1:A10)",
    "explanation": "Data Completeness Alert: Alerts when mandatory onboarding phone numbers or details are missing.",
    "task": "Enter a formula using <code>COUNTBLANK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=IF(COUNTBLANK(C2:C6)>0, \"Missing Data\", \"Complete\")",
    "expected": "Missing Data",
    "grid": [
      [
        "Customer ID",
        "Client Name",
        "Phone Number",
        "Data Integrity Status"
      ],
      [
        "CUST-01",
        "Ananya Sharma",
        "+91 98765 43210",
        ""
      ],
      [
        "CUST-02",
        "Rohan Verma",
        "",
        ""
      ],
      [
        "CUST-03",
        "Priya Nair",
        "+91 91234 56789",
        ""
      ],
      [
        "CUST-04",
        "Vikram Das",
        "+91 99887 76655",
        ""
      ],
      [
        "CUST-05",
        "Kavita Rao",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of COUNTBLANK.",
        "task": "Enter a formula using <code>COUNTBLANK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=IF(COUNTBLANK(C2:C6)>0, \"Missing Data\", \"Complete\")",
        "expected": "Missing Data",
        "grid": [
          [
            "Customer ID",
            "Client Name",
            "Phone Number",
            "Data Integrity Status"
          ],
          [
            "CUST-01",
            "Ananya Sharma",
            "+91 98765 43210",
            ""
          ],
          [
            "CUST-02",
            "Rohan Verma",
            "",
            ""
          ],
          [
            "CUST-03",
            "Priya Nair",
            "+91 91234 56789",
            ""
          ],
          [
            "CUST-04",
            "Vikram Das",
            "+91 99887 76655",
            ""
          ],
          [
            "CUST-05",
            "Kavita Rao",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, audit onboarding completeness: output <code>\"Missing Data\"</code> if any Phone Number in <strong>C2:C6</strong> is blank, otherwise <code>\"Complete\"</code>.",
        "expectedOutcome": "Missing Data"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Data Completeness Alert: Alerts when mandatory onboarding phone numbers or details are missing.",
        "task": "Enter a formula using <code>COUNTBLANK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=IF(COUNTBLANK(C2:C6)>0, \"Missing Data\", \"Complete\")",
        "expected": "Missing Data",
        "grid": [
          [
            "Customer ID",
            "Client Name",
            "Phone Number",
            "Data Integrity Status"
          ],
          [
            "CUST-01",
            "Ananya Sharma",
            "+91 98765 43210",
            ""
          ],
          [
            "CUST-02",
            "Rohan Verma",
            "",
            ""
          ],
          [
            "CUST-03",
            "Priya Nair",
            "+91 91234 56789",
            ""
          ],
          [
            "CUST-04",
            "Vikram Das",
            "+91 99887 76655",
            ""
          ],
          [
            "CUST-05",
            "Kavita Rao",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, audit onboarding completeness: output <code>\"Missing Data\"</code> if any Phone Number in <strong>C2:C6</strong> is blank, otherwise <code>\"Complete\"</code>.",
        "expectedOutcome": "Missing Data"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using COUNTBLANK.",
        "task": "Enter a formula using <code>COUNTBLANK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=IF(COUNTBLANK(C2:C6)>0, \"Missing Data\", \"Complete\")",
        "expected": "Missing Data",
        "grid": [
          [
            "Customer ID",
            "Client Name",
            "Phone Number",
            "Data Integrity Status"
          ],
          [
            "CUST-01",
            "Ananya Sharma",
            "+91 98765 43210",
            ""
          ],
          [
            "CUST-02",
            "Rohan Verma",
            "",
            ""
          ],
          [
            "CUST-03",
            "Priya Nair",
            "+91 91234 56789",
            ""
          ],
          [
            "CUST-04",
            "Vikram Das",
            "+91 99887 76655",
            ""
          ],
          [
            "CUST-05",
            "Kavita Rao",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, audit onboarding completeness: output <code>\"Missing Data\"</code> if any Phone Number in <strong>C2:C6</strong> is blank, otherwise <code>\"Complete\"</code>.",
        "expectedOutcome": "Missing Data"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, audit onboarding completeness: output <code>\"Missing Data\"</code> if any Phone Number in <strong>C2:C6</strong> is blank, otherwise <code>\"Complete\"</code>.",
    "expectedOutcome": "Missing Data"
  },
  {
    "id": "ISNUMBER",
    "tier": "Basic",
    "category": "Information",
    "params": [
      "value"
    ],
    "syntax": "=ISNUMBER(value)",
    "example": "=ISNUMBER(A1)",
    "explanation": "Keyword Match Boolean Converter: Converts SEARCH findings into a reliable TRUE/FALSE classification flag.",
    "task": "Enter a formula using <code>ISNUMBER</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D6</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 5,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=ISNUMBER(SEARCH(\"Cloud\", C2))",
    "expected": true,
    "expectedList": [
      true,
      true,
      false,
      true,
      false
    ],
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Is Cloud Service?"
      ],
      [
        "ORD-01",
        "North",
        "Cloud Infrastructure",
        ""
      ],
      [
        "ORD-02",
        "South",
        "Managed Cloud Security",
        ""
      ],
      [
        "ORD-03",
        "South",
        "Hardware Server Rack",
        ""
      ],
      [
        "ORD-04",
        "West",
        "Cloud Storage Backup",
        ""
      ],
      [
        "ORD-05",
        "North",
        "Networking Switch Hardware",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ISNUMBER.",
        "task": "Enter a formula using <code>ISNUMBER</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=ISNUMBER(SEARCH(\"Cloud\", C2))",
        "expected": true,
        "expectedList": [
          true,
          true,
          false,
          true,
          false
        ],
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Is Cloud Service?"
          ],
          [
            "ORD-01",
            "North",
            "Cloud Infrastructure",
            ""
          ],
          [
            "ORD-02",
            "South",
            "Managed Cloud Security",
            ""
          ],
          [
            "ORD-03",
            "South",
            "Hardware Server Rack",
            ""
          ],
          [
            "ORD-04",
            "West",
            "Cloud Storage Backup",
            ""
          ],
          [
            "ORD-05",
            "North",
            "Networking Switch Hardware",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, return <code>TRUE</code> if Category (<strong>C2</strong>) contains the keyword <code>\"Cloud\"</code> (case-insensitive) and <code>FALSE</code> otherwise, then drag down through <strong>D6</strong>.",
        "expectedOutcome": "TRUE (D2:D6 → TRUE, TRUE, FALSE, TRUE, FALSE)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Keyword Match Boolean Converter: Converts SEARCH findings into a reliable TRUE/FALSE classification flag.",
        "task": "Enter a formula using <code>ISNUMBER</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=ISNUMBER(SEARCH(\"Cloud\", C2))",
        "expected": true,
        "expectedList": [
          true,
          true,
          false,
          true,
          false
        ],
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Is Cloud Service?"
          ],
          [
            "ORD-01",
            "North",
            "Cloud Infrastructure",
            ""
          ],
          [
            "ORD-02",
            "South",
            "Managed Cloud Security",
            ""
          ],
          [
            "ORD-03",
            "South",
            "Hardware Server Rack",
            ""
          ],
          [
            "ORD-04",
            "West",
            "Cloud Storage Backup",
            ""
          ],
          [
            "ORD-05",
            "North",
            "Networking Switch Hardware",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, return <code>TRUE</code> if Category (<strong>C2</strong>) contains the keyword <code>\"Cloud\"</code> (case-insensitive) and <code>FALSE</code> otherwise, then drag down through <strong>D6</strong>.",
        "expectedOutcome": "TRUE (D2:D6 → TRUE, TRUE, FALSE, TRUE, FALSE)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ISNUMBER.",
        "task": "Enter a formula using <code>ISNUMBER</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D6</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 5,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=ISNUMBER(SEARCH(\"Cloud\", C2))",
        "expected": true,
        "expectedList": [
          true,
          true,
          false,
          true,
          false
        ],
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Is Cloud Service?"
          ],
          [
            "ORD-01",
            "North",
            "Cloud Infrastructure",
            ""
          ],
          [
            "ORD-02",
            "South",
            "Managed Cloud Security",
            ""
          ],
          [
            "ORD-03",
            "South",
            "Hardware Server Rack",
            ""
          ],
          [
            "ORD-04",
            "West",
            "Cloud Storage Backup",
            ""
          ],
          [
            "ORD-05",
            "North",
            "Networking Switch Hardware",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, return <code>TRUE</code> if Category (<strong>C2</strong>) contains the keyword <code>\"Cloud\"</code> (case-insensitive) and <code>FALSE</code> otherwise, then drag down through <strong>D6</strong>.",
        "expectedOutcome": "TRUE (D2:D6 → TRUE, TRUE, FALSE, TRUE, FALSE)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, return <code>TRUE</code> if Category (<strong>C2</strong>) contains the keyword <code>\"Cloud\"</code> (case-insensitive) and <code>FALSE</code> otherwise, then drag down through <strong>D6</strong>.",
    "expectedOutcome": "TRUE (D2:D6 → TRUE, TRUE, FALSE, TRUE, FALSE)"
  },
  {
    "id": "ISTEXT",
    "tier": "Basic",
    "category": "Information",
    "params": [
      "value"
    ],
    "syntax": "=ISTEXT(value)",
    "example": "=ISTEXT(A1)",
    "explanation": "Text Input Validation: Verifies that country entries contain valid alphabetical text, else flags invalid.",
    "task": "Enter a formula using <code>ISTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=IF(ISTEXT(B2), UPPER(B2), \"Invalid Region\")",
    "expected": "INDIA",
    "expectedList": [
      "INDIA",
      "SINGAPORE",
      "Invalid Region",
      "GERMANY"
    ],
    "grid": [
      [
        "Client Code",
        "Country Entry",
        "Validation Result"
      ],
      [
        "CL-10",
        "India",
        ""
      ],
      [
        "CL-20",
        "Singapore",
        ""
      ],
      [
        "CL-30",
        4092,
        ""
      ],
      [
        "CL-40",
        "Germany",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ISTEXT.",
        "task": "Enter a formula using <code>ISTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(ISTEXT(B2), UPPER(B2), \"Invalid Region\")",
        "expected": "INDIA",
        "expectedList": [
          "INDIA",
          "SINGAPORE",
          "Invalid Region",
          "GERMANY"
        ],
        "grid": [
          [
            "Client Code",
            "Country Entry",
            "Validation Result"
          ],
          [
            "CL-10",
            "India",
            ""
          ],
          [
            "CL-20",
            "Singapore",
            ""
          ],
          [
            "CL-30",
            4092,
            ""
          ],
          [
            "CL-40",
            "Germany",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, validate Country Entry (<strong>B2</strong>): if it is valid text, return it in uppercase; otherwise return <code>\"Invalid Region\"</code>, then drag down through <strong>C5</strong>.",
        "expectedOutcome": "INDIA (C2:C5 → INDIA, SINGAPORE, Invalid Region, GERMANY)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Text Input Validation: Verifies that country entries contain valid alphabetical text, else flags invalid.",
        "task": "Enter a formula using <code>ISTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(ISTEXT(B2), UPPER(B2), \"Invalid Region\")",
        "expected": "INDIA",
        "expectedList": [
          "INDIA",
          "SINGAPORE",
          "Invalid Region",
          "GERMANY"
        ],
        "grid": [
          [
            "Client Code",
            "Country Entry",
            "Validation Result"
          ],
          [
            "CL-10",
            "India",
            ""
          ],
          [
            "CL-20",
            "Singapore",
            ""
          ],
          [
            "CL-30",
            4092,
            ""
          ],
          [
            "CL-40",
            "Germany",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, validate Country Entry (<strong>B2</strong>): if it is valid text, return it in uppercase; otherwise return <code>\"Invalid Region\"</code>, then drag down through <strong>C5</strong>.",
        "expectedOutcome": "INDIA (C2:C5 → INDIA, SINGAPORE, Invalid Region, GERMANY)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ISTEXT.",
        "task": "Enter a formula using <code>ISTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(ISTEXT(B2), UPPER(B2), \"Invalid Region\")",
        "expected": "INDIA",
        "expectedList": [
          "INDIA",
          "SINGAPORE",
          "Invalid Region",
          "GERMANY"
        ],
        "grid": [
          [
            "Client Code",
            "Country Entry",
            "Validation Result"
          ],
          [
            "CL-10",
            "India",
            ""
          ],
          [
            "CL-20",
            "Singapore",
            ""
          ],
          [
            "CL-30",
            4092,
            ""
          ],
          [
            "CL-40",
            "Germany",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, validate Country Entry (<strong>B2</strong>): if it is valid text, return it in uppercase; otherwise return <code>\"Invalid Region\"</code>, then drag down through <strong>C5</strong>.",
        "expectedOutcome": "INDIA (C2:C5 → INDIA, SINGAPORE, Invalid Region, GERMANY)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, validate Country Entry (<strong>B2</strong>): if it is valid text, return it in uppercase; otherwise return <code>\"Invalid Region\"</code>, then drag down through <strong>C5</strong>.",
    "expectedOutcome": "INDIA (C2:C5 → INDIA, SINGAPORE, Invalid Region, GERMANY)"
  },
  {
    "id": "ISNONTEXT",
    "tier": "Basic",
    "category": "Information",
    "params": [
      "value"
    ],
    "syntax": "=ISNONTEXT(value)",
    "example": "=ISNONTEXT(A1)",
    "explanation": "Numeric/Blank Guardrail: Flags entries where required text descriptions were erroneously filled with numbers.",
    "task": "Enter a formula using <code>ISNONTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=IF(ISNONTEXT(B2), \"Invalid Text\", \"OK\")",
    "expected": "OK",
    "expectedList": [
      "OK",
      "Invalid Text",
      "OK",
      "Invalid Text"
    ],
    "grid": [
      [
        "Ticket ID",
        "Customer Notes",
        "Text Audit Status"
      ],
      [
        "TCK-01",
        "Urgent replacement requested",
        ""
      ],
      [
        "TCK-02",
        984021,
        ""
      ],
      [
        "TCK-03",
        "Customer verified via phone",
        ""
      ],
      [
        "TCK-04",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ISNONTEXT.",
        "task": "Enter a formula using <code>ISNONTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(ISNONTEXT(B2), \"Invalid Text\", \"OK\")",
        "expected": "OK",
        "expectedList": [
          "OK",
          "Invalid Text",
          "OK",
          "Invalid Text"
        ],
        "grid": [
          [
            "Ticket ID",
            "Customer Notes",
            "Text Audit Status"
          ],
          [
            "TCK-01",
            "Urgent replacement requested",
            ""
          ],
          [
            "TCK-02",
            984021,
            ""
          ],
          [
            "TCK-03",
            "Customer verified via phone",
            ""
          ],
          [
            "TCK-04",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, guard against non-text notes: if Customer Notes (<strong>B2</strong>) is non-text (numeric or blank), return <code>\"Invalid Text\"</code>, otherwise <code>\"OK\"</code>, then drag down through <strong>C5</strong>.",
        "expectedOutcome": "OK (C2:C5 → OK, Invalid Text, OK, Invalid Text)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Numeric/Blank Guardrail: Flags entries where required text descriptions were erroneously filled with numbers.",
        "task": "Enter a formula using <code>ISNONTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(ISNONTEXT(B2), \"Invalid Text\", \"OK\")",
        "expected": "OK",
        "expectedList": [
          "OK",
          "Invalid Text",
          "OK",
          "Invalid Text"
        ],
        "grid": [
          [
            "Ticket ID",
            "Customer Notes",
            "Text Audit Status"
          ],
          [
            "TCK-01",
            "Urgent replacement requested",
            ""
          ],
          [
            "TCK-02",
            984021,
            ""
          ],
          [
            "TCK-03",
            "Customer verified via phone",
            ""
          ],
          [
            "TCK-04",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, guard against non-text notes: if Customer Notes (<strong>B2</strong>) is non-text (numeric or blank), return <code>\"Invalid Text\"</code>, otherwise <code>\"OK\"</code>, then drag down through <strong>C5</strong>.",
        "expectedOutcome": "OK (C2:C5 → OK, Invalid Text, OK, Invalid Text)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ISNONTEXT.",
        "task": "Enter a formula using <code>ISNONTEXT</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=IF(ISNONTEXT(B2), \"Invalid Text\", \"OK\")",
        "expected": "OK",
        "expectedList": [
          "OK",
          "Invalid Text",
          "OK",
          "Invalid Text"
        ],
        "grid": [
          [
            "Ticket ID",
            "Customer Notes",
            "Text Audit Status"
          ],
          [
            "TCK-01",
            "Urgent replacement requested",
            ""
          ],
          [
            "TCK-02",
            984021,
            ""
          ],
          [
            "TCK-03",
            "Customer verified via phone",
            ""
          ],
          [
            "TCK-04",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, guard against non-text notes: if Customer Notes (<strong>B2</strong>) is non-text (numeric or blank), return <code>\"Invalid Text\"</code>, otherwise <code>\"OK\"</code>, then drag down through <strong>C5</strong>.",
        "expectedOutcome": "OK (C2:C5 → OK, Invalid Text, OK, Invalid Text)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, guard against non-text notes: if Customer Notes (<strong>B2</strong>) is non-text (numeric or blank), return <code>\"Invalid Text\"</code>, otherwise <code>\"OK\"</code>, then drag down through <strong>C5</strong>.",
    "expectedOutcome": "OK (C2:C5 → OK, Invalid Text, OK, Invalid Text)"
  },
  {
    "id": "ISNA",
    "tier": "Basic",
    "category": "Information",
    "params": [
      "value"
    ],
    "syntax": "=ISNA(value)",
    "example": "=ISNA(A1)",
    "explanation": "Missing SKU Flag: Detects lookup #N/A errors to trigger automated replenishment workflows.",
    "task": "Enter a formula using <code>ISNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 5
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 5,
      "cMax": 5
    },
    "solution": "=IF(ISNA(VLOOKUP(E2, $A$2:$B$6, 2, FALSE)), \"New SKU Needed\", \"Exists\")",
    "expected": "Exists",
    "expectedList": [
      "Exists",
      "New SKU Needed",
      "Exists"
    ],
    "grid": [
      [
        "Catalog SKU",
        "Description",
        "",
        "",
        "Audit SKU",
        "Inventory Status"
      ],
      [
        "SKU-100",
        "Standard Keyboard",
        "",
        "",
        "SKU-100",
        ""
      ],
      [
        "SKU-200",
        "Optical Mouse",
        "",
        "",
        "SKU-999",
        ""
      ],
      [
        "SKU-300",
        "USB-C Cable",
        "",
        "",
        "SKU-200",
        ""
      ],
      [
        "SKU-400",
        "HDMI Adapter",
        "",
        "",
        "",
        ""
      ],
      [
        "SKU-500",
        "Power Strip",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ISNA.",
        "task": "Enter a formula using <code>ISNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 5
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 5,
          "cMax": 5
        },
        "solution": "=IF(ISNA(VLOOKUP(E2, $A$2:$B$6, 2, FALSE)), \"New SKU Needed\", \"Exists\")",
        "expected": "Exists",
        "expectedList": [
          "Exists",
          "New SKU Needed",
          "Exists"
        ],
        "grid": [
          [
            "Catalog SKU",
            "Description",
            "",
            "",
            "Audit SKU",
            "Inventory Status"
          ],
          [
            "SKU-100",
            "Standard Keyboard",
            "",
            "",
            "SKU-100",
            ""
          ],
          [
            "SKU-200",
            "Optical Mouse",
            "",
            "",
            "SKU-999",
            ""
          ],
          [
            "SKU-300",
            "USB-C Cable",
            "",
            "",
            "SKU-200",
            ""
          ],
          [
            "SKU-400",
            "HDMI Adapter",
            "",
            "",
            "",
            ""
          ],
          [
            "SKU-500",
            "Power Strip",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F2</strong>, check if Audit SKU (<strong>E2</strong>) is missing (<code>#N/A</code>) from catalog <strong>$A$2:$B$6</strong> (exact match): output <code>\"New SKU Needed\"</code> if missing, else <code>\"Exists\"</code>, then drag down through <strong>F4</strong>.",
        "expectedOutcome": "Exists (F2:F4 → Exists, New SKU Needed, Exists)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Missing SKU Flag: Detects lookup #N/A errors to trigger automated replenishment workflows.",
        "task": "Enter a formula using <code>ISNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 5
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 5,
          "cMax": 5
        },
        "solution": "=IF(ISNA(VLOOKUP(E2, $A$2:$B$6, 2, FALSE)), \"New SKU Needed\", \"Exists\")",
        "expected": "Exists",
        "expectedList": [
          "Exists",
          "New SKU Needed",
          "Exists"
        ],
        "grid": [
          [
            "Catalog SKU",
            "Description",
            "",
            "",
            "Audit SKU",
            "Inventory Status"
          ],
          [
            "SKU-100",
            "Standard Keyboard",
            "",
            "",
            "SKU-100",
            ""
          ],
          [
            "SKU-200",
            "Optical Mouse",
            "",
            "",
            "SKU-999",
            ""
          ],
          [
            "SKU-300",
            "USB-C Cable",
            "",
            "",
            "SKU-200",
            ""
          ],
          [
            "SKU-400",
            "HDMI Adapter",
            "",
            "",
            "",
            ""
          ],
          [
            "SKU-500",
            "Power Strip",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F2</strong>, check if Audit SKU (<strong>E2</strong>) is missing (<code>#N/A</code>) from catalog <strong>$A$2:$B$6</strong> (exact match): output <code>\"New SKU Needed\"</code> if missing, else <code>\"Exists\"</code>, then drag down through <strong>F4</strong>.",
        "expectedOutcome": "Exists (F2:F4 → Exists, New SKU Needed, Exists)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ISNA.",
        "task": "Enter a formula using <code>ISNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 5
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 5,
          "cMax": 5
        },
        "solution": "=IF(ISNA(VLOOKUP(E2, $A$2:$B$6, 2, FALSE)), \"New SKU Needed\", \"Exists\")",
        "expected": "Exists",
        "expectedList": [
          "Exists",
          "New SKU Needed",
          "Exists"
        ],
        "grid": [
          [
            "Catalog SKU",
            "Description",
            "",
            "",
            "Audit SKU",
            "Inventory Status"
          ],
          [
            "SKU-100",
            "Standard Keyboard",
            "",
            "",
            "SKU-100",
            ""
          ],
          [
            "SKU-200",
            "Optical Mouse",
            "",
            "",
            "SKU-999",
            ""
          ],
          [
            "SKU-300",
            "USB-C Cable",
            "",
            "",
            "SKU-200",
            ""
          ],
          [
            "SKU-400",
            "HDMI Adapter",
            "",
            "",
            "",
            ""
          ],
          [
            "SKU-500",
            "Power Strip",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F2</strong>, check if Audit SKU (<strong>E2</strong>) is missing (<code>#N/A</code>) from catalog <strong>$A$2:$B$6</strong> (exact match): output <code>\"New SKU Needed\"</code> if missing, else <code>\"Exists\"</code>, then drag down through <strong>F4</strong>.",
        "expectedOutcome": "Exists (F2:F4 → Exists, New SKU Needed, Exists)"
      }
    },
    "problemStatement": "In cell <strong>F2</strong>, check if Audit SKU (<strong>E2</strong>) is missing (<code>#N/A</code>) from catalog <strong>$A$2:$B$6</strong> (exact match): output <code>\"New SKU Needed\"</code> if missing, else <code>\"Exists\"</code>, then drag down through <strong>F4</strong>.",
    "expectedOutcome": "Exists (F2:F4 → Exists, New SKU Needed, Exists)"
  },
  {
    "id": "ISERROR",
    "tier": "Basic",
    "category": "Information",
    "params": [
      "value"
    ],
    "syntax": "=ISERROR(value)",
    "example": "=ISERROR(A1)",
    "explanation": "Data Quality Error Counter: Evaluates formula calculations and safeguards against error publication.",
    "task": "Enter a formula using <code>ISERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=IF(ISERROR(B2/C2), \"Check Inputs\", B2/C2)",
    "expected": 200,
    "expectedList": [
      200,
      "Check Inputs",
      250,
      "Check Inputs"
    ],
    "grid": [
      [
        "Order Code",
        "Gross Revenue",
        "Units Delivered",
        "Calculated Unit Rate"
      ],
      [
        "ORD-801",
        2000,
        10,
        ""
      ],
      [
        "ORD-802",
        4500,
        0,
        ""
      ],
      [
        "ORD-803",
        7500,
        30,
        ""
      ],
      [
        "ORD-804",
        3000,
        "N/A",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ISERROR.",
        "task": "Enter a formula using <code>ISERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(ISERROR(B2/C2), \"Check Inputs\", B2/C2)",
        "expected": 200,
        "expectedList": [
          200,
          "Check Inputs",
          250,
          "Check Inputs"
        ],
        "grid": [
          [
            "Order Code",
            "Gross Revenue",
            "Units Delivered",
            "Calculated Unit Rate"
          ],
          [
            "ORD-801",
            2000,
            10,
            ""
          ],
          [
            "ORD-802",
            4500,
            0,
            ""
          ],
          [
            "ORD-803",
            7500,
            30,
            ""
          ],
          [
            "ORD-804",
            3000,
            "N/A",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, calculate unit rate <strong>B2 / C2</strong>; if an error occurs (such as division by zero or text), return <code>\"Check Inputs\"</code>, otherwise return the quotient, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "200 (D2:D5 → 200, Check Inputs, 250, Check Inputs)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Data Quality Error Counter: Evaluates formula calculations and safeguards against error publication.",
        "task": "Enter a formula using <code>ISERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(ISERROR(B2/C2), \"Check Inputs\", B2/C2)",
        "expected": 200,
        "expectedList": [
          200,
          "Check Inputs",
          250,
          "Check Inputs"
        ],
        "grid": [
          [
            "Order Code",
            "Gross Revenue",
            "Units Delivered",
            "Calculated Unit Rate"
          ],
          [
            "ORD-801",
            2000,
            10,
            ""
          ],
          [
            "ORD-802",
            4500,
            0,
            ""
          ],
          [
            "ORD-803",
            7500,
            30,
            ""
          ],
          [
            "ORD-804",
            3000,
            "N/A",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, calculate unit rate <strong>B2 / C2</strong>; if an error occurs (such as division by zero or text), return <code>\"Check Inputs\"</code>, otherwise return the quotient, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "200 (D2:D5 → 200, Check Inputs, 250, Check Inputs)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ISERROR.",
        "task": "Enter a formula using <code>ISERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IF(ISERROR(B2/C2), \"Check Inputs\", B2/C2)",
        "expected": 200,
        "expectedList": [
          200,
          "Check Inputs",
          250,
          "Check Inputs"
        ],
        "grid": [
          [
            "Order Code",
            "Gross Revenue",
            "Units Delivered",
            "Calculated Unit Rate"
          ],
          [
            "ORD-801",
            2000,
            10,
            ""
          ],
          [
            "ORD-802",
            4500,
            0,
            ""
          ],
          [
            "ORD-803",
            7500,
            30,
            ""
          ],
          [
            "ORD-804",
            3000,
            "N/A",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, calculate unit rate <strong>B2 / C2</strong>; if an error occurs (such as division by zero or text), return <code>\"Check Inputs\"</code>, otherwise return the quotient, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "200 (D2:D5 → 200, Check Inputs, 250, Check Inputs)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, calculate unit rate <strong>B2 / C2</strong>; if an error occurs (such as division by zero or text), return <code>\"Check Inputs\"</code>, otherwise return the quotient, then drag down through <strong>D5</strong>.",
    "expectedOutcome": "200 (D2:D5 → 200, Check Inputs, 250, Check Inputs)"
  },
  {
    "id": "SUMIF",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "range",
      "criteria",
      "[sum_range]"
    ],
    "syntax": "=SUMIF(range, criteria, [sum_range])",
    "example": "=SUMIF(A1:A10, \"Cloud\", B1:B10)",
    "explanation": "Category Expense Audit: Sums all ledger transactions tagged with a specific operational category.",
    "task": "Enter a formula using <code>SUMIF</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 5
    },
    "solution": "=SUMIF(C2:C6, \"Cloud\", F2:F6)",
    "expected": 17000,
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Category Expense Audit: Sum all revenue tagged \"Cloud\" across the ledger.",
        "task": "Enter a formula using <code>SUMIF</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMIF(C2:C6, \"Cloud\", F2:F6)",
        "expected": 17000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, sum total Revenue (<strong>F2:F6</strong>) for all orders where Category (<strong>C2:C6</strong>) equals <code>\"Cloud\"</code>.",
        "expectedOutcome": "17,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Variance Comparison: Calculate regional difference by subtracting North sum from South sum.",
        "task": "Enter a formula using <code>SUMIF</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMIF(B2:B6, \"South\", F2:F6) - SUMIF(B2:B6, \"North\", F2:F6)",
        "expected": 8500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, calculate the revenue difference between the <code>\"South\"</code> region and the <code>\"North\"</code> region across Region (<strong>B2:B6</strong>) and Revenue (<strong>F2:F6</strong>).",
        "expectedOutcome": "8,500"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Dynamic Wildcard Audit: Sum revenue for items matching cleaned search text with wildcards.",
        "task": "Enter a formula using <code>SUMIF</code> in cell <strong>D8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 3
        },
        "solution": "=SUMIF(C2:C6, \"*\"&TRIM(D2)&\"*\", F2:F6)",
        "expected": 17000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Search Keyword",
            "",
            "Revenue"
          ],
          [
            "ORD-01",
            "North",
            "Cloud Storage",
            "  Cloud  ",
            "",
            2000
          ],
          [
            "ORD-02",
            "South",
            "Cloud Security",
            "",
            "",
            7500
          ],
          [
            "ORD-03",
            "South",
            "Hardware Server",
            "",
            "",
            6000
          ],
          [
            "ORD-04",
            "West",
            "Cloud Compute",
            "",
            "",
            7500
          ],
          [
            "ORD-05",
            "North",
            "Hardware Rack",
            "",
            "",
            3000
          ],
          [
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Filtered Sum",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D8</strong>, sum Revenue (<strong>F2:F6</strong>) for all rows whose Category (<strong>C2:C6</strong>) contains the trimmed search keyword in <strong>D2</strong> (using wildcard matching).",
        "expectedOutcome": "17,000"
      }
    },
    "problemStatement": "In cell <strong>F7</strong>, calculate the revenue difference between the <code>\"South\"</code> region and the <code>\"North\"</code> region across Region (<strong>B2:B6</strong>) and Revenue (<strong>F2:F6</strong>).",
    "expectedOutcome": "8,500"
  },
  {
    "id": "SUMIFS",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "sum_range",
      "criteria_range1",
      "criteria1",
      "..."
    ],
    "syntax": "=SUMIFS(sum_range, criteria_range1, criteria1, ...)",
    "example": "=SUMIFS(A1:A10, B1:B10, \"South\", C1:C10, \"Paid\")",
    "explanation": "Multi-Criteria Sales Commission: Sums revenue for high-volume paid transactions matching several conditions.",
    "task": "Enter a formula using <code>SUMIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 5
    },
    "solution": "=SUMIFS(F2:F6, B2:B6, \"South\", G2:G6, \"Paid\", D2:D6, \">=20\")",
    "expected": 7500,
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Multi-criteria summing matching both Region and Category.",
        "task": "Enter a formula using <code>SUMIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMIFS(F2:F6, B2:B6, \"South\", C2:C6, \"Cloud\")",
        "expected": 7500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, sum Revenue (<strong>F2:F6</strong>) where Region (<strong>B2:B6</strong>) is <code>\"South\"</code> AND Category (<strong>C2:C6</strong>) is <code>\"Cloud\"</code>.",
        "expectedOutcome": "7,500"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Threshold Sum: Sum revenue for South region exceeding minimum unit threshold.",
        "task": "Enter a formula using <code>SUMIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMIFS(F2:F6, B2:B6, \"South\", D2:D6, \">=20\")",
        "expected": 7500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, sum Revenue (<strong>F2:F6</strong>) where Region (<strong>B2:B6</strong>) is <code>\"South\"</code> AND Units (<strong>D2:D6</strong>) are <code>&gt;= 20</code>.",
        "expectedOutcome": "7,500"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-Condition Commission Audit: Match Region, Paid status, and high-volume unit quota.",
        "task": "Enter a formula using <code>SUMIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMIFS(F2:F6, B2:B6, \"South\", G2:G6, \"Paid\", D2:D6, \">=20\")",
        "expected": 7500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, sum commission-eligible Revenue (<strong>F2:F6</strong>) where Region (<strong>B2:B6</strong>) is <code>\"South\"</code>, Status (<strong>G2:G6</strong>) is <code>\"Paid\"</code>, AND Units (<strong>D2:D6</strong>) are <code>&gt;= 20</code>.",
        "expectedOutcome": "7,500"
      }
    },
    "problemStatement": "In cell <strong>F7</strong>, sum Revenue (<strong>F2:F6</strong>) where Region (<strong>B2:B6</strong>) is <code>\"South\"</code> AND Units (<strong>D2:D6</strong>) are <code>&gt;= 20</code>.",
    "expectedOutcome": "7,500"
  },
  {
    "id": "NUMBERVALUE",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "text",
      "[decimal_separator]",
      "[group_separator]"
    ],
    "syntax": "=NUMBERVALUE(text, [decimal_separator], [group_separator])",
    "example": "=NUMBERVALUE(A1, \",\", \".\")",
    "explanation": "European Bank Statement Cleanup: Parses European formatted currency text and applies tax calculations.",
    "task": "Enter a formula using <code>NUMBERVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=NUMBERVALUE(B2, \",\", \".\") * 1.18",
    "expected": 1711.94,
    "expectedList": [
      1711.94,
      2950.59,
      4484
    ],
    "grid": [
      [
        "Invoice ID",
        "Raw European Amount",
        "Total with 18% GST"
      ],
      [
        "EUR-101",
        "1.450,80",
        ""
      ],
      [
        "EUR-102",
        "2.500,50",
        ""
      ],
      [
        "EUR-103",
        "3.800,00",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of NUMBERVALUE.",
        "task": "Enter a formula using <code>NUMBERVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=NUMBERVALUE(B2, \",\", \".\") * 1.18",
        "expected": 1711.94,
        "expectedList": [
          1711.94,
          2950.59,
          4484
        ],
        "grid": [
          [
            "Invoice ID",
            "Raw European Amount",
            "Total with 18% GST"
          ],
          [
            "EUR-101",
            "1.450,80",
            ""
          ],
          [
            "EUR-102",
            "2.500,50",
            ""
          ],
          [
            "EUR-103",
            "3.800,00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, parse the European text amount in <strong>B2</strong> (decimal separator <code>\",\"</code>, group separator <code>\".\"</code>) into a real number and multiply by <strong>1.18</strong> (18% GST), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "1,711.94 (C2:C4 → 1711.94, 2950.59, 4484)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "European Bank Statement Cleanup: Parses European formatted currency text and applies tax calculations.",
        "task": "Enter a formula using <code>NUMBERVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=NUMBERVALUE(B2, \",\", \".\") * 1.18",
        "expected": 1711.94,
        "expectedList": [
          1711.94,
          2950.59,
          4484
        ],
        "grid": [
          [
            "Invoice ID",
            "Raw European Amount",
            "Total with 18% GST"
          ],
          [
            "EUR-101",
            "1.450,80",
            ""
          ],
          [
            "EUR-102",
            "2.500,50",
            ""
          ],
          [
            "EUR-103",
            "3.800,00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, parse the European text amount in <strong>B2</strong> (decimal separator <code>\",\"</code>, group separator <code>\".\"</code>) into a real number and multiply by <strong>1.18</strong> (18% GST), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "1,711.94 (C2:C4 → 1711.94, 2950.59, 4484)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using NUMBERVALUE.",
        "task": "Enter a formula using <code>NUMBERVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=NUMBERVALUE(B2, \",\", \".\") * 1.18",
        "expected": 1711.94,
        "expectedList": [
          1711.94,
          2950.59,
          4484
        ],
        "grid": [
          [
            "Invoice ID",
            "Raw European Amount",
            "Total with 18% GST"
          ],
          [
            "EUR-101",
            "1.450,80",
            ""
          ],
          [
            "EUR-102",
            "2.500,50",
            ""
          ],
          [
            "EUR-103",
            "3.800,00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, parse the European text amount in <strong>B2</strong> (decimal separator <code>\",\"</code>, group separator <code>\".\"</code>) into a real number and multiply by <strong>1.18</strong> (18% GST), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "1,711.94 (C2:C4 → 1711.94, 2950.59, 4484)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, parse the European text amount in <strong>B2</strong> (decimal separator <code>\",\"</code>, group separator <code>\".\"</code>) into a real number and multiply by <strong>1.18</strong> (18% GST), then drag down through <strong>C4</strong>.",
    "expectedOutcome": "1,711.94 (C2:C4 → 1711.94, 2950.59, 4484)"
  },
  {
    "id": "CHAR",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "number"
    ],
    "syntax": "=CHAR(number)",
    "example": "=CHAR(10)",
    "explanation": "Multi-Line Mailing Label Builder: Inserts ASCII control characters like line break CHAR(10) between address parts.",
    "task": "Enter a formula using <code>CHAR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D3</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 2,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=A2 & CHAR(10) & B2 & CHAR(10) & C2",
    "expected": "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
    "expectedList": [
      "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
      "Rohan Verma\n18 Marine Lines\nMumbai 400020"
    ],
    "grid": [
      [
        "Customer Name",
        "Street Address",
        "City & PIN",
        "Shipping Label"
      ],
      [
        "Ananya Sharma",
        "42 MG Road, Indiranagar",
        "Bengaluru 560038",
        ""
      ],
      [
        "Rohan Verma",
        "18 Marine Lines",
        "Mumbai 400020",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CHAR.",
        "task": "Enter a formula using <code>CHAR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D3</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 2,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=A2 & CHAR(10) & B2 & CHAR(10) & C2",
        "expected": "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
        "expectedList": [
          "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
          "Rohan Verma\n18 Marine Lines\nMumbai 400020"
        ],
        "grid": [
          [
            "Customer Name",
            "Street Address",
            "City & PIN",
            "Shipping Label"
          ],
          [
            "Ananya Sharma",
            "42 MG Road, Indiranagar",
            "Bengaluru 560038",
            ""
          ],
          [
            "Rohan Verma",
            "18 Marine Lines",
            "Mumbai 400020",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, build a multi-line shipping label combining Name (<strong>A2</strong>), Street Address (<strong>B2</strong>), and City &amp; PIN (<strong>C2</strong>) separated by line breaks (<code>CHAR(10)</code>), then drag down through <strong>D3</strong>.",
        "expectedOutcome": "3-line label for Ananya Sharma (D2:D3)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Multi-Line Mailing Label Builder: Inserts ASCII control characters like line break CHAR(10) between address parts.",
        "task": "Enter a formula using <code>CHAR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D3</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 2,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=A2 & CHAR(10) & B2 & CHAR(10) & C2",
        "expected": "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
        "expectedList": [
          "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
          "Rohan Verma\n18 Marine Lines\nMumbai 400020"
        ],
        "grid": [
          [
            "Customer Name",
            "Street Address",
            "City & PIN",
            "Shipping Label"
          ],
          [
            "Ananya Sharma",
            "42 MG Road, Indiranagar",
            "Bengaluru 560038",
            ""
          ],
          [
            "Rohan Verma",
            "18 Marine Lines",
            "Mumbai 400020",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, build a multi-line shipping label combining Name (<strong>A2</strong>), Street Address (<strong>B2</strong>), and City &amp; PIN (<strong>C2</strong>) separated by line breaks (<code>CHAR(10)</code>), then drag down through <strong>D3</strong>.",
        "expectedOutcome": "3-line label for Ananya Sharma (D2:D3)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CHAR.",
        "task": "Enter a formula using <code>CHAR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D3</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 2,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=A2 & CHAR(10) & B2 & CHAR(10) & C2",
        "expected": "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
        "expectedList": [
          "Ananya Sharma\n42 MG Road, Indiranagar\nBengaluru 560038",
          "Rohan Verma\n18 Marine Lines\nMumbai 400020"
        ],
        "grid": [
          [
            "Customer Name",
            "Street Address",
            "City & PIN",
            "Shipping Label"
          ],
          [
            "Ananya Sharma",
            "42 MG Road, Indiranagar",
            "Bengaluru 560038",
            ""
          ],
          [
            "Rohan Verma",
            "18 Marine Lines",
            "Mumbai 400020",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, build a multi-line shipping label combining Name (<strong>A2</strong>), Street Address (<strong>B2</strong>), and City &amp; PIN (<strong>C2</strong>) separated by line breaks (<code>CHAR(10)</code>), then drag down through <strong>D3</strong>.",
        "expectedOutcome": "3-line label for Ananya Sharma (D2:D3)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, build a multi-line shipping label combining Name (<strong>A2</strong>), Street Address (<strong>B2</strong>), and City &amp; PIN (<strong>C2</strong>) separated by line breaks (<code>CHAR(10)</code>), then drag down through <strong>D3</strong>.",
    "expectedOutcome": "3-line label for Ananya Sharma (D2:D3)"
  },
  {
    "id": "UNICODE",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "text"
    ],
    "syntax": "=UNICODE(text)",
    "example": "=UNICODE(A1)",
    "explanation": "Data Encoding Validator: Verifies the exact starting Unicode code point of imported SKU data.",
    "task": "Enter a formula using <code>UNICODE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=UNICODE(LEFT(A2, 1))",
    "expected": 83,
    "expectedList": [
      83,
      73,
      79
    ],
    "grid": [
      [
        "Product SKU",
        "Encoding Code"
      ],
      [
        "SKU-4091",
        ""
      ],
      [
        "INV-2026",
        ""
      ],
      [
        "ORD-0099",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of UNICODE.",
        "task": "Enter a formula using <code>UNICODE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=UNICODE(LEFT(A2, 1))",
        "expected": 83,
        "expectedList": [
          83,
          73,
          79
        ],
        "grid": [
          [
            "Product SKU",
            "Encoding Code"
          ],
          [
            "SKU-4091",
            ""
          ],
          [
            "INV-2026",
            ""
          ],
          [
            "ORD-0099",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, return the Unicode code point of the first character of Product SKU (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "83 (B2:B4 → 83, 73, 79)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Data Encoding Validator: Verifies the exact starting Unicode code point of imported SKU data.",
        "task": "Enter a formula using <code>UNICODE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=UNICODE(LEFT(A2, 1))",
        "expected": 83,
        "expectedList": [
          83,
          73,
          79
        ],
        "grid": [
          [
            "Product SKU",
            "Encoding Code"
          ],
          [
            "SKU-4091",
            ""
          ],
          [
            "INV-2026",
            ""
          ],
          [
            "ORD-0099",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, return the Unicode code point of the first character of Product SKU (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "83 (B2:B4 → 83, 73, 79)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using UNICODE.",
        "task": "Enter a formula using <code>UNICODE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=UNICODE(LEFT(A2, 1))",
        "expected": 83,
        "expectedList": [
          83,
          73,
          79
        ],
        "grid": [
          [
            "Product SKU",
            "Encoding Code"
          ],
          [
            "SKU-4091",
            ""
          ],
          [
            "INV-2026",
            ""
          ],
          [
            "ORD-0099",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, return the Unicode code point of the first character of Product SKU (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "83 (B2:B4 → 83, 73, 79)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, return the Unicode code point of the first character of Product SKU (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
    "expectedOutcome": "83 (B2:B4 → 83, 73, 79)"
  },
  {
    "id": "UNICHAR",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "number"
    ],
    "syntax": "=UNICHAR(number)",
    "example": "=UNICHAR(9733)",
    "explanation": "KPI Status Star Rating: Generates graphical Unicode rating stars (★) based on customer review scores.",
    "task": "Enter a formula using <code>UNICHAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=REPT(UNICHAR(9733), B2)",
    "expected": "★★★★★",
    "expectedList": [
      "★★★★★",
      "★★★★",
      "★★★"
    ],
    "grid": [
      [
        "Support Rep",
        "CSAT Rating (1-5)",
        "Star Rating"
      ],
      [
        "Priya Nair",
        5,
        ""
      ],
      [
        "Vikram Das",
        4,
        ""
      ],
      [
        "Karthik Iyer",
        3,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of UNICHAR.",
        "task": "Enter a formula using <code>UNICHAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=REPT(UNICHAR(9733), B2)",
        "expected": "★★★★★",
        "expectedList": [
          "★★★★★",
          "★★★★",
          "★★★"
        ],
        "grid": [
          [
            "Support Rep",
            "CSAT Rating (1-5)",
            "Star Rating"
          ],
          [
            "Priya Nair",
            5,
            ""
          ],
          [
            "Vikram Das",
            4,
            ""
          ],
          [
            "Karthik Iyer",
            3,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, render a star rating by repeating Unicode star <code>9733</code> (★) according to the CSAT Rating in <strong>B2</strong>, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "★★★★★ (C2:C4 → 5, 4, 3 stars)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "KPI Status Star Rating: Generates graphical Unicode rating stars (★) based on customer review scores.",
        "task": "Enter a formula using <code>UNICHAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=REPT(UNICHAR(9733), B2)",
        "expected": "★★★★★",
        "expectedList": [
          "★★★★★",
          "★★★★",
          "★★★"
        ],
        "grid": [
          [
            "Support Rep",
            "CSAT Rating (1-5)",
            "Star Rating"
          ],
          [
            "Priya Nair",
            5,
            ""
          ],
          [
            "Vikram Das",
            4,
            ""
          ],
          [
            "Karthik Iyer",
            3,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, render a star rating by repeating Unicode star <code>9733</code> (★) according to the CSAT Rating in <strong>B2</strong>, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "★★★★★ (C2:C4 → 5, 4, 3 stars)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using UNICHAR.",
        "task": "Enter a formula using <code>UNICHAR</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=REPT(UNICHAR(9733), B2)",
        "expected": "★★★★★",
        "expectedList": [
          "★★★★★",
          "★★★★",
          "★★★"
        ],
        "grid": [
          [
            "Support Rep",
            "CSAT Rating (1-5)",
            "Star Rating"
          ],
          [
            "Priya Nair",
            5,
            ""
          ],
          [
            "Vikram Das",
            4,
            ""
          ],
          [
            "Karthik Iyer",
            3,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, render a star rating by repeating Unicode star <code>9733</code> (★) according to the CSAT Rating in <strong>B2</strong>, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "★★★★★ (C2:C4 → 5, 4, 3 stars)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, render a star rating by repeating Unicode star <code>9733</code> (★) according to the CSAT Rating in <strong>B2</strong>, then drag down through <strong>C4</strong>.",
    "expectedOutcome": "★★★★★ (C2:C4 → 5, 4, 3 stars)"
  },
  {
    "id": "HYPERLINK",
    "tier": "Mid",
    "category": "Math & Others",
    "params": [
      "link_location",
      "[friendly_name]"
    ],
    "syntax": "=HYPERLINK(link_location, [friendly_name])",
    "example": "=HYPERLINK(\"https://corp.com\", \"Open Portal\")",
    "explanation": "Dynamic Support Ticket Launcher: Constructs clickable ticket management links from base URL and ticket ID.",
    "task": "Enter a formula using <code>HYPERLINK</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C3</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 2,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=HYPERLINK(\"https://helpdesk.io/\" & A2, \"Open \" & A2)",
    "expected": "Open TCK-1042",
    "expectedList": [
      "Open TCK-1042",
      "Open TCK-2089"
    ],
    "grid": [
      [
        "Ticket ID",
        "Severity",
        "Direct Link"
      ],
      [
        "TCK-1042",
        "P1 - Critical",
        ""
      ],
      [
        "TCK-2089",
        "P2 - Moderate",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of HYPERLINK.",
        "task": "Enter a formula using <code>HYPERLINK</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C3</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 2,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=HYPERLINK(\"https://helpdesk.io/\" & A2, \"Open \" & A2)",
        "expected": "Open TCK-1042",
        "expectedList": [
          "Open TCK-1042",
          "Open TCK-2089"
        ],
        "grid": [
          [
            "Ticket ID",
            "Severity",
            "Direct Link"
          ],
          [
            "TCK-1042",
            "P1 - Critical",
            ""
          ],
          [
            "TCK-2089",
            "P2 - Moderate",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, create a clickable hyperlink to <code>\"https://helpdesk.io/\" &amp; A2</code> with friendly label <code>\"Open \" &amp; A2</code>, then drag down through <strong>C3</strong>.",
        "expectedOutcome": "Open TCK-1042 (C2:C3 → Open TCK-1042, Open TCK-2089)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Support Ticket Launcher: Constructs clickable ticket management links from base URL and ticket ID.",
        "task": "Enter a formula using <code>HYPERLINK</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C3</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 2,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=HYPERLINK(\"https://helpdesk.io/\" & A2, \"Open \" & A2)",
        "expected": "Open TCK-1042",
        "expectedList": [
          "Open TCK-1042",
          "Open TCK-2089"
        ],
        "grid": [
          [
            "Ticket ID",
            "Severity",
            "Direct Link"
          ],
          [
            "TCK-1042",
            "P1 - Critical",
            ""
          ],
          [
            "TCK-2089",
            "P2 - Moderate",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, create a clickable hyperlink to <code>\"https://helpdesk.io/\" &amp; A2</code> with friendly label <code>\"Open \" &amp; A2</code>, then drag down through <strong>C3</strong>.",
        "expectedOutcome": "Open TCK-1042 (C2:C3 → Open TCK-1042, Open TCK-2089)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using HYPERLINK.",
        "task": "Enter a formula using <code>HYPERLINK</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C3</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 2,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=HYPERLINK(\"https://helpdesk.io/\" & A2, \"Open \" & A2)",
        "expected": "Open TCK-1042",
        "expectedList": [
          "Open TCK-1042",
          "Open TCK-2089"
        ],
        "grid": [
          [
            "Ticket ID",
            "Severity",
            "Direct Link"
          ],
          [
            "TCK-1042",
            "P1 - Critical",
            ""
          ],
          [
            "TCK-2089",
            "P2 - Moderate",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, create a clickable hyperlink to <code>\"https://helpdesk.io/\" &amp; A2</code> with friendly label <code>\"Open \" &amp; A2</code>, then drag down through <strong>C3</strong>.",
        "expectedOutcome": "Open TCK-1042 (C2:C3 → Open TCK-1042, Open TCK-2089)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, create a clickable hyperlink to <code>\"https://helpdesk.io/\" &amp; A2</code> with friendly label <code>\"Open \" &amp; A2</code>, then drag down through <strong>C3</strong>.",
    "expectedOutcome": "Open TCK-1042 (C2:C3 → Open TCK-1042, Open TCK-2089)"
  },
  {
    "id": "IFERROR",
    "tier": "Mid",
    "category": "Logical",
    "params": [
      "value",
      "value_if_error"
    ],
    "syntax": "=IFERROR(value, value_if_error)",
    "example": "=IFERROR(A1/B1, 0)",
    "explanation": "Safe Unit Margin Calculator: Safeguards gross margin computations against division by zero.",
    "task": "Enter a formula using <code>IFERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=IFERROR((B2-C2)/B2, 0)",
    "expected": 0.36,
    "expectedList": [
      0.36,
      0,
      0.4,
      0
    ],
    "grid": [
      [
        "Product Line",
        "Revenue",
        "Cost",
        "Net Margin %"
      ],
      [
        "Cloud Subscriptions",
        50000,
        32000,
        ""
      ],
      [
        "Beta Testing Tier",
        0,
        4500,
        ""
      ],
      [
        "Consulting Hours",
        80000,
        48000,
        ""
      ],
      [
        "Trial Accounts",
        0,
        1200,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of IFERROR.",
        "task": "Enter a formula using <code>IFERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IFERROR((B2-C2)/B2, 0)",
        "expected": 0.36,
        "expectedList": [
          0.36,
          0,
          0.4,
          0
        ],
        "grid": [
          [
            "Product Line",
            "Revenue",
            "Cost",
            "Net Margin %"
          ],
          [
            "Cloud Subscriptions",
            50000,
            32000,
            ""
          ],
          [
            "Beta Testing Tier",
            0,
            4500,
            ""
          ],
          [
            "Consulting Hours",
            80000,
            48000,
            ""
          ],
          [
            "Trial Accounts",
            0,
            1200,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, compute Net Margin <code>(B2 - C2) / B2</code> while replacing any <code>#DIV/0!</code> errors on zero-revenue rows with <strong>0</strong>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "0.36 (D2:D5 → 0.36, 0, 0.4, 0)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Safe Unit Margin Calculator: Safeguards gross margin computations against division by zero.",
        "task": "Enter a formula using <code>IFERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IFERROR((B2-C2)/B2, 0)",
        "expected": 0.36,
        "expectedList": [
          0.36,
          0,
          0.4,
          0
        ],
        "grid": [
          [
            "Product Line",
            "Revenue",
            "Cost",
            "Net Margin %"
          ],
          [
            "Cloud Subscriptions",
            50000,
            32000,
            ""
          ],
          [
            "Beta Testing Tier",
            0,
            4500,
            ""
          ],
          [
            "Consulting Hours",
            80000,
            48000,
            ""
          ],
          [
            "Trial Accounts",
            0,
            1200,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, compute Net Margin <code>(B2 - C2) / B2</code> while replacing any <code>#DIV/0!</code> errors on zero-revenue rows with <strong>0</strong>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "0.36 (D2:D5 → 0.36, 0, 0.4, 0)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using IFERROR.",
        "task": "Enter a formula using <code>IFERROR</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IFERROR((B2-C2)/B2, 0)",
        "expected": 0.36,
        "expectedList": [
          0.36,
          0,
          0.4,
          0
        ],
        "grid": [
          [
            "Product Line",
            "Revenue",
            "Cost",
            "Net Margin %"
          ],
          [
            "Cloud Subscriptions",
            50000,
            32000,
            ""
          ],
          [
            "Beta Testing Tier",
            0,
            4500,
            ""
          ],
          [
            "Consulting Hours",
            80000,
            48000,
            ""
          ],
          [
            "Trial Accounts",
            0,
            1200,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, compute Net Margin <code>(B2 - C2) / B2</code> while replacing any <code>#DIV/0!</code> errors on zero-revenue rows with <strong>0</strong>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "0.36 (D2:D5 → 0.36, 0, 0.4, 0)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, compute Net Margin <code>(B2 - C2) / B2</code> while replacing any <code>#DIV/0!</code> errors on zero-revenue rows with <strong>0</strong>, then drag down through <strong>D5</strong>.",
    "expectedOutcome": "0.36 (D2:D5 → 0.36, 0, 0.4, 0)"
  },
  {
    "id": "IFNA",
    "tier": "Mid",
    "category": "Logical",
    "params": [
      "value",
      "value_if_na"
    ],
    "syntax": "=IFNA(value, value_if_na)",
    "example": "=IFNA(VLOOKUP(A1, B:C, 2, FALSE), \"Not Found\")",
    "explanation": "Graceful HR Directory Lookup: Traps lookup #N/A results to output friendly default roles.",
    "task": "Enter a formula using <code>IFNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 5
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 5,
      "cMax": 5
    },
    "solution": "=IFNA(VLOOKUP(E2, $A$2:$C$6, 2, FALSE), \"Contractor\")",
    "expected": "Divya Rao",
    "expectedList": [
      "Divya Rao",
      "Contractor",
      "Aarav Patel"
    ],
    "grid": [
      [
        "Staff ID",
        "Official Name",
        "Role",
        "",
        "Lookup ID",
        "Resolved Name"
      ],
      [
        "EMP-01",
        "Aarav Patel",
        "Lead Architect",
        "",
        "EMP-02",
        ""
      ],
      [
        "EMP-02",
        "Divya Rao",
        "Product Manager",
        "",
        "CON-99",
        ""
      ],
      [
        "EMP-03",
        "Karthik Iyer",
        "DevOps Lead",
        "",
        "EMP-01",
        ""
      ],
      [
        "EMP-04",
        "Sneha Menon",
        "Staff Engineer",
        "",
        "",
        ""
      ],
      [
        "EMP-05",
        "Vikram Das",
        "Account Executive",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of IFNA.",
        "task": "Enter a formula using <code>IFNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 5
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 5,
          "cMax": 5
        },
        "solution": "=IFNA(VLOOKUP(E2, $A$2:$C$6, 2, FALSE), \"Contractor\")",
        "expected": "Divya Rao",
        "expectedList": [
          "Divya Rao",
          "Contractor",
          "Aarav Patel"
        ],
        "grid": [
          [
            "Staff ID",
            "Official Name",
            "Role",
            "",
            "Lookup ID",
            "Resolved Name"
          ],
          [
            "EMP-01",
            "Aarav Patel",
            "Lead Architect",
            "",
            "EMP-02",
            ""
          ],
          [
            "EMP-02",
            "Divya Rao",
            "Product Manager",
            "",
            "CON-99",
            ""
          ],
          [
            "EMP-03",
            "Karthik Iyer",
            "DevOps Lead",
            "",
            "EMP-01",
            ""
          ],
          [
            "EMP-04",
            "Sneha Menon",
            "Staff Engineer",
            "",
            "",
            ""
          ],
          [
            "EMP-05",
            "Vikram Das",
            "Account Executive",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F2</strong>, look up Lookup ID (<strong>E2</strong>) in directory <strong>$A$2:$C$6</strong> to return Official Name (column 2, exact match); if not found (<code>#N/A</code>), return <code>\"Contractor\"</code>, then drag down through <strong>F4</strong>.",
        "expectedOutcome": "Divya Rao (F2:F4 → Divya Rao, Contractor, Aarav Patel)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Graceful HR Directory Lookup: Traps lookup #N/A results to output friendly default roles.",
        "task": "Enter a formula using <code>IFNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 5
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 5,
          "cMax": 5
        },
        "solution": "=IFNA(VLOOKUP(E2, $A$2:$C$6, 2, FALSE), \"Contractor\")",
        "expected": "Divya Rao",
        "expectedList": [
          "Divya Rao",
          "Contractor",
          "Aarav Patel"
        ],
        "grid": [
          [
            "Staff ID",
            "Official Name",
            "Role",
            "",
            "Lookup ID",
            "Resolved Name"
          ],
          [
            "EMP-01",
            "Aarav Patel",
            "Lead Architect",
            "",
            "EMP-02",
            ""
          ],
          [
            "EMP-02",
            "Divya Rao",
            "Product Manager",
            "",
            "CON-99",
            ""
          ],
          [
            "EMP-03",
            "Karthik Iyer",
            "DevOps Lead",
            "",
            "EMP-01",
            ""
          ],
          [
            "EMP-04",
            "Sneha Menon",
            "Staff Engineer",
            "",
            "",
            ""
          ],
          [
            "EMP-05",
            "Vikram Das",
            "Account Executive",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F2</strong>, look up Lookup ID (<strong>E2</strong>) in directory <strong>$A$2:$C$6</strong> to return Official Name (column 2, exact match); if not found (<code>#N/A</code>), return <code>\"Contractor\"</code>, then drag down through <strong>F4</strong>.",
        "expectedOutcome": "Divya Rao (F2:F4 → Divya Rao, Contractor, Aarav Patel)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using IFNA.",
        "task": "Enter a formula using <code>IFNA</code> in cell <strong>F2</strong>, drag the fill handle down to <strong>F4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 5
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 5,
          "cMax": 5
        },
        "solution": "=IFNA(VLOOKUP(E2, $A$2:$C$6, 2, FALSE), \"Contractor\")",
        "expected": "Divya Rao",
        "expectedList": [
          "Divya Rao",
          "Contractor",
          "Aarav Patel"
        ],
        "grid": [
          [
            "Staff ID",
            "Official Name",
            "Role",
            "",
            "Lookup ID",
            "Resolved Name"
          ],
          [
            "EMP-01",
            "Aarav Patel",
            "Lead Architect",
            "",
            "EMP-02",
            ""
          ],
          [
            "EMP-02",
            "Divya Rao",
            "Product Manager",
            "",
            "CON-99",
            ""
          ],
          [
            "EMP-03",
            "Karthik Iyer",
            "DevOps Lead",
            "",
            "EMP-01",
            ""
          ],
          [
            "EMP-04",
            "Sneha Menon",
            "Staff Engineer",
            "",
            "",
            ""
          ],
          [
            "EMP-05",
            "Vikram Das",
            "Account Executive",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F2</strong>, look up Lookup ID (<strong>E2</strong>) in directory <strong>$A$2:$C$6</strong> to return Official Name (column 2, exact match); if not found (<code>#N/A</code>), return <code>\"Contractor\"</code>, then drag down through <strong>F4</strong>.",
        "expectedOutcome": "Divya Rao (F2:F4 → Divya Rao, Contractor, Aarav Patel)"
      }
    },
    "problemStatement": "In cell <strong>F2</strong>, look up Lookup ID (<strong>E2</strong>) in directory <strong>$A$2:$C$6</strong> to return Official Name (column 2, exact match); if not found (<code>#N/A</code>), return <code>\"Contractor\"</code>, then drag down through <strong>F4</strong>.",
    "expectedOutcome": "Divya Rao (F2:F4 → Divya Rao, Contractor, Aarav Patel)"
  },
  {
    "id": "SWITCH",
    "tier": "Mid",
    "category": "Logical",
    "params": [
      "expression",
      "val1",
      "result1",
      "[val2]",
      "[result2]",
      "[default]"
    ],
    "syntax": "=SWITCH(expression, val1, result1, [val2], [result2], ..., [default])",
    "example": "=SWITCH(A1, \"North\", 1, \"South\", 2, 0)",
    "explanation": "Regional Tax Rate Mapper: Matches state codes to specific tax brackets and calculates tax totals.",
    "task": "Enter a formula using <code>SWITCH</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 4,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=C2 * SWITCH(B2, \"TN\", 0.18, \"KA\", 0.18, \"MH\", 0.12, 0.05)",
    "expected": 1800,
    "expectedList": [
      1800,
      3600,
      1800,
      400
    ],
    "grid": [
      [
        "Invoice ID",
        "State Code",
        "Subtotal",
        "Calculated Tax"
      ],
      [
        "INV-801",
        "TN",
        10000,
        ""
      ],
      [
        "INV-802",
        "KA",
        20000,
        ""
      ],
      [
        "INV-803",
        "MH",
        15000,
        ""
      ],
      [
        "INV-804",
        "DL",
        8000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of SWITCH.",
        "task": "Enter a formula using <code>SWITCH</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=C2 * SWITCH(B2, \"TN\", 0.18, \"KA\", 0.18, \"MH\", 0.12, 0.05)",
        "expected": 1800,
        "expectedList": [
          1800,
          3600,
          1800,
          400
        ],
        "grid": [
          [
            "Invoice ID",
            "State Code",
            "Subtotal",
            "Calculated Tax"
          ],
          [
            "INV-801",
            "TN",
            10000,
            ""
          ],
          [
            "INV-802",
            "KA",
            20000,
            ""
          ],
          [
            "INV-803",
            "MH",
            15000,
            ""
          ],
          [
            "INV-804",
            "DL",
            8000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, multiply Subtotal (<strong>C2</strong>) by the regional tax rate mapped from State Code (<strong>B2</strong>): <code>\"TN\"</code> → <code>0.18</code>, <code>\"KA\"</code> → <code>0.18</code>, <code>\"MH\"</code> → <code>0.12</code>, default → <code>0.05</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "1,800 (D2:D5 → 1,800, 3,600, 1,800, 400)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Regional Tax Rate Mapper: Matches state codes to specific tax brackets and calculates tax totals.",
        "task": "Enter a formula using <code>SWITCH</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=C2 * SWITCH(B2, \"TN\", 0.18, \"KA\", 0.18, \"MH\", 0.12, 0.05)",
        "expected": 1800,
        "expectedList": [
          1800,
          3600,
          1800,
          400
        ],
        "grid": [
          [
            "Invoice ID",
            "State Code",
            "Subtotal",
            "Calculated Tax"
          ],
          [
            "INV-801",
            "TN",
            10000,
            ""
          ],
          [
            "INV-802",
            "KA",
            20000,
            ""
          ],
          [
            "INV-803",
            "MH",
            15000,
            ""
          ],
          [
            "INV-804",
            "DL",
            8000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, multiply Subtotal (<strong>C2</strong>) by the regional tax rate mapped from State Code (<strong>B2</strong>): <code>\"TN\"</code> → <code>0.18</code>, <code>\"KA\"</code> → <code>0.18</code>, <code>\"MH\"</code> → <code>0.12</code>, default → <code>0.05</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "1,800 (D2:D5 → 1,800, 3,600, 1,800, 400)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using SWITCH.",
        "task": "Enter a formula using <code>SWITCH</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=C2 * SWITCH(B2, \"TN\", 0.18, \"KA\", 0.18, \"MH\", 0.12, 0.05)",
        "expected": 1800,
        "expectedList": [
          1800,
          3600,
          1800,
          400
        ],
        "grid": [
          [
            "Invoice ID",
            "State Code",
            "Subtotal",
            "Calculated Tax"
          ],
          [
            "INV-801",
            "TN",
            10000,
            ""
          ],
          [
            "INV-802",
            "KA",
            20000,
            ""
          ],
          [
            "INV-803",
            "MH",
            15000,
            ""
          ],
          [
            "INV-804",
            "DL",
            8000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, multiply Subtotal (<strong>C2</strong>) by the regional tax rate mapped from State Code (<strong>B2</strong>): <code>\"TN\"</code> → <code>0.18</code>, <code>\"KA\"</code> → <code>0.18</code>, <code>\"MH\"</code> → <code>0.12</code>, default → <code>0.05</code>, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "1,800 (D2:D5 → 1,800, 3,600, 1,800, 400)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, multiply Subtotal (<strong>C2</strong>) by the regional tax rate mapped from State Code (<strong>B2</strong>): <code>\"TN\"</code> → <code>0.18</code>, <code>\"KA\"</code> → <code>0.18</code>, <code>\"MH\"</code> → <code>0.12</code>, default → <code>0.05</code>, then drag down through <strong>D5</strong>.",
    "expectedOutcome": "1,800 (D2:D5 → 1,800, 3,600, 1,800, 400)"
  },
  {
    "id": "TEXT",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "value",
      "format_text"
    ],
    "syntax": "=TEXT(value, format_text)",
    "example": "=TEXT(A1, \"$#,##0\")",
    "explanation": "Executive Summary Sentence: Embeds formatted currency numbers into narrative business KPI statements.",
    "task": "Enter a formula using <code>TEXT</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "solution": "=\"Q4 Revenue closed at \" & TEXT(A2, \"$#,##0\") & \" with 99.8% SLA.\"",
    "expected": "Q4 Revenue closed at $2,450,000 with 99.8% SLA.",
    "grid": [
      [
        "Quarter Closed Revenue",
        "Target Milestone",
        "Executive Narrative Headline"
      ],
      [
        2450000,
        2000000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TEXT.",
        "task": "Enter a formula using <code>TEXT</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=\"Q4 Revenue closed at \" & TEXT(A2, \"$#,##0\") & \" with 99.8% SLA.\"",
        "expected": "Q4 Revenue closed at $2,450,000 with 99.8% SLA.",
        "grid": [
          [
            "Quarter Closed Revenue",
            "Target Milestone",
            "Executive Narrative Headline"
          ],
          [
            2450000,
            2000000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, format Quarter Closed Revenue (<strong>A2</strong>) with <code>\"$#,##0\"</code> inside the exact headline: <code>\"Q4 Revenue closed at &lt;A2&gt; with 99.8% SLA.\"</code>.",
        "expectedOutcome": "Q4 Revenue closed at $2,450,000 with 99.8% SLA."
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Executive Summary Sentence: Embeds formatted currency numbers into narrative business KPI statements.",
        "task": "Enter a formula using <code>TEXT</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=\"Q4 Revenue closed at \" & TEXT(A2, \"$#,##0\") & \" with 99.8% SLA.\"",
        "expected": "Q4 Revenue closed at $2,450,000 with 99.8% SLA.",
        "grid": [
          [
            "Quarter Closed Revenue",
            "Target Milestone",
            "Executive Narrative Headline"
          ],
          [
            2450000,
            2000000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, format Quarter Closed Revenue (<strong>A2</strong>) with <code>\"$#,##0\"</code> inside the exact headline: <code>\"Q4 Revenue closed at &lt;A2&gt; with 99.8% SLA.\"</code>.",
        "expectedOutcome": "Q4 Revenue closed at $2,450,000 with 99.8% SLA."
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TEXT.",
        "task": "Enter a formula using <code>TEXT</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=\"Q4 Revenue closed at \" & TEXT(A2, \"$#,##0\") & \" with 99.8% SLA.\"",
        "expected": "Q4 Revenue closed at $2,450,000 with 99.8% SLA.",
        "grid": [
          [
            "Quarter Closed Revenue",
            "Target Milestone",
            "Executive Narrative Headline"
          ],
          [
            2450000,
            2000000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, format Quarter Closed Revenue (<strong>A2</strong>) with <code>\"$#,##0\"</code> inside the exact headline: <code>\"Q4 Revenue closed at &lt;A2&gt; with 99.8% SLA.\"</code>.",
        "expectedOutcome": "Q4 Revenue closed at $2,450,000 with 99.8% SLA."
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, format Quarter Closed Revenue (<strong>A2</strong>) with <code>\"$#,##0\"</code> inside the exact headline: <code>\"Q4 Revenue closed at &lt;A2&gt; with 99.8% SLA.\"</code>.",
    "expectedOutcome": "Q4 Revenue closed at $2,450,000 with 99.8% SLA."
  },
  {
    "id": "FIND",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "find_text",
      "within_text",
      "[start_num]"
    ],
    "syntax": "=FIND(find_text, within_text, [start_num])",
    "example": "=FIND(\"@\", A1)",
    "explanation": "Domain Length Calculator: Locates the @ delimiter in email addresses to measure user handle length.",
    "task": "Enter a formula using <code>FIND</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=FIND(\"@\", A2) - 1",
    "expected": 6,
    "expectedList": [
      6,
      5,
      5
    ],
    "grid": [
      [
        "Corporate Email Address",
        "Username Character Length"
      ],
      [
        "ananya@corp.com",
        ""
      ],
      [
        "rohan@corp.com",
        ""
      ],
      [
        "priya@corp.com",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of FIND.",
        "task": "Enter a formula using <code>FIND</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=FIND(\"@\", A2) - 1",
        "expected": 6,
        "expectedList": [
          6,
          5,
          5
        ],
        "grid": [
          [
            "Corporate Email Address",
            "Username Character Length"
          ],
          [
            "ananya@corp.com",
            ""
          ],
          [
            "rohan@corp.com",
            ""
          ],
          [
            "priya@corp.com",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, calculate the character length of the username before <code>\"@\"</code> in Corporate Email Address (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "6 (B2:B4 → 6, 5, 5)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Domain Length Calculator: Locates the @ delimiter in email addresses to measure user handle length.",
        "task": "Enter a formula using <code>FIND</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=FIND(\"@\", A2) - 1",
        "expected": 6,
        "expectedList": [
          6,
          5,
          5
        ],
        "grid": [
          [
            "Corporate Email Address",
            "Username Character Length"
          ],
          [
            "ananya@corp.com",
            ""
          ],
          [
            "rohan@corp.com",
            ""
          ],
          [
            "priya@corp.com",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, calculate the character length of the username before <code>\"@\"</code> in Corporate Email Address (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "6 (B2:B4 → 6, 5, 5)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using FIND.",
        "task": "Enter a formula using <code>FIND</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=FIND(\"@\", A2) - 1",
        "expected": 6,
        "expectedList": [
          6,
          5,
          5
        ],
        "grid": [
          [
            "Corporate Email Address",
            "Username Character Length"
          ],
          [
            "ananya@corp.com",
            ""
          ],
          [
            "rohan@corp.com",
            ""
          ],
          [
            "priya@corp.com",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, calculate the character length of the username before <code>\"@\"</code> in Corporate Email Address (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "6 (B2:B4 → 6, 5, 5)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, calculate the character length of the username before <code>\"@\"</code> in Corporate Email Address (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
    "expectedOutcome": "6 (B2:B4 → 6, 5, 5)"
  },
  {
    "id": "SEARCH",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "find_text",
      "within_text",
      "[start_num]"
    ],
    "syntax": "=SEARCH(find_text, within_text, [start_num])",
    "example": "=SEARCH(\"urgent\", A1)",
    "explanation": "Keyword Ticket Classifier: Detects urgency terms case-insensitively to assign support ticket tier.",
    "task": "Enter a formula using <code>SEARCH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=IF(ISNUMBER(SEARCH(\"urgent\", A2)), \"High Priority\", \"Standard\")",
    "expected": "High Priority",
    "expectedList": [
      "High Priority",
      "Standard",
      "High Priority"
    ],
    "grid": [
      [
        "Support Ticket Subject",
        "Triage Status"
      ],
      [
        "URGENT: Production database outage",
        ""
      ],
      [
        "Routine license renewal question",
        ""
      ],
      [
        "System alert: Urgent CPU threshold",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of SEARCH.",
        "task": "Enter a formula using <code>SEARCH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(ISNUMBER(SEARCH(\"urgent\", A2)), \"High Priority\", \"Standard\")",
        "expected": "High Priority",
        "expectedList": [
          "High Priority",
          "Standard",
          "High Priority"
        ],
        "grid": [
          [
            "Support Ticket Subject",
            "Triage Status"
          ],
          [
            "URGENT: Production database outage",
            ""
          ],
          [
            "Routine license renewal question",
            ""
          ],
          [
            "System alert: Urgent CPU threshold",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, classify Support Ticket Subject (<strong>A2</strong>) as <code>\"High Priority\"</code> if it contains <code>\"urgent\"</code> (case-insensitive), otherwise <code>\"Standard\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "High Priority (B2:B4 → High Priority, Standard, High Priority)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Keyword Ticket Classifier: Detects urgency terms case-insensitively to assign support ticket tier.",
        "task": "Enter a formula using <code>SEARCH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(ISNUMBER(SEARCH(\"urgent\", A2)), \"High Priority\", \"Standard\")",
        "expected": "High Priority",
        "expectedList": [
          "High Priority",
          "Standard",
          "High Priority"
        ],
        "grid": [
          [
            "Support Ticket Subject",
            "Triage Status"
          ],
          [
            "URGENT: Production database outage",
            ""
          ],
          [
            "Routine license renewal question",
            ""
          ],
          [
            "System alert: Urgent CPU threshold",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, classify Support Ticket Subject (<strong>A2</strong>) as <code>\"High Priority\"</code> if it contains <code>\"urgent\"</code> (case-insensitive), otherwise <code>\"Standard\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "High Priority (B2:B4 → High Priority, Standard, High Priority)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using SEARCH.",
        "task": "Enter a formula using <code>SEARCH</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=IF(ISNUMBER(SEARCH(\"urgent\", A2)), \"High Priority\", \"Standard\")",
        "expected": "High Priority",
        "expectedList": [
          "High Priority",
          "Standard",
          "High Priority"
        ],
        "grid": [
          [
            "Support Ticket Subject",
            "Triage Status"
          ],
          [
            "URGENT: Production database outage",
            ""
          ],
          [
            "Routine license renewal question",
            ""
          ],
          [
            "System alert: Urgent CPU threshold",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, classify Support Ticket Subject (<strong>A2</strong>) as <code>\"High Priority\"</code> if it contains <code>\"urgent\"</code> (case-insensitive), otherwise <code>\"Standard\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "High Priority (B2:B4 → High Priority, Standard, High Priority)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, classify Support Ticket Subject (<strong>A2</strong>) as <code>\"High Priority\"</code> if it contains <code>\"urgent\"</code> (case-insensitive), otherwise <code>\"Standard\"</code>, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "High Priority (B2:B4 → High Priority, Standard, High Priority)"
  },
  {
    "id": "REPLACE",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "old_text",
      "start_num",
      "num_chars",
      "new_text"
    ],
    "syntax": "=REPLACE(old_text, start_num, num_chars, new_text)",
    "example": "=REPLACE(A1, 1, 3, \"ORD\")",
    "explanation": "PCI-DSS Credit Card Masking: Masks confidential payment digits 5 through 13 with XXXX-XXXX.",
    "task": "Enter a formula using <code>REPLACE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=REPLACE(A2, 6, 9, \"XXXX-XXXX\")",
    "expected": "4111-XXXX-XXXX-1234",
    "expectedList": [
      "4111-XXXX-XXXX-1234",
      "5500-XXXX-XXXX-9081",
      "3782-XXXX-XXXX-4567"
    ],
    "grid": [
      [
        "Unmasked Card Number",
        "PCI Compliant Masked Card"
      ],
      [
        "4111-0021-9988-1234",
        ""
      ],
      [
        "5500-4412-8700-9081",
        ""
      ],
      [
        "3782-9901-2244-4567",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of REPLACE.",
        "task": "Enter a formula using <code>REPLACE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=REPLACE(A2, 6, 9, \"XXXX-XXXX\")",
        "expected": "4111-XXXX-XXXX-1234",
        "expectedList": [
          "4111-XXXX-XXXX-1234",
          "5500-XXXX-XXXX-9081",
          "3782-XXXX-XXXX-4567"
        ],
        "grid": [
          [
            "Unmasked Card Number",
            "PCI Compliant Masked Card"
          ],
          [
            "4111-0021-9988-1234",
            ""
          ],
          [
            "5500-4412-8700-9081",
            ""
          ],
          [
            "3782-9901-2244-4567",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, mask the middle 9 characters starting at position <strong>6</strong> of Unmasked Card Number (<strong>A2</strong>) with <code>\"XXXX-XXXX\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "4111-XXXX-XXXX-1234 (masked cards in B2:B4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "PCI-DSS Credit Card Masking: Masks confidential payment digits 5 through 13 with XXXX-XXXX.",
        "task": "Enter a formula using <code>REPLACE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=REPLACE(A2, 6, 9, \"XXXX-XXXX\")",
        "expected": "4111-XXXX-XXXX-1234",
        "expectedList": [
          "4111-XXXX-XXXX-1234",
          "5500-XXXX-XXXX-9081",
          "3782-XXXX-XXXX-4567"
        ],
        "grid": [
          [
            "Unmasked Card Number",
            "PCI Compliant Masked Card"
          ],
          [
            "4111-0021-9988-1234",
            ""
          ],
          [
            "5500-4412-8700-9081",
            ""
          ],
          [
            "3782-9901-2244-4567",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, mask the middle 9 characters starting at position <strong>6</strong> of Unmasked Card Number (<strong>A2</strong>) with <code>\"XXXX-XXXX\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "4111-XXXX-XXXX-1234 (masked cards in B2:B4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using REPLACE.",
        "task": "Enter a formula using <code>REPLACE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=REPLACE(A2, 6, 9, \"XXXX-XXXX\")",
        "expected": "4111-XXXX-XXXX-1234",
        "expectedList": [
          "4111-XXXX-XXXX-1234",
          "5500-XXXX-XXXX-9081",
          "3782-XXXX-XXXX-4567"
        ],
        "grid": [
          [
            "Unmasked Card Number",
            "PCI Compliant Masked Card"
          ],
          [
            "4111-0021-9988-1234",
            ""
          ],
          [
            "5500-4412-8700-9081",
            ""
          ],
          [
            "3782-9901-2244-4567",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, mask the middle 9 characters starting at position <strong>6</strong> of Unmasked Card Number (<strong>A2</strong>) with <code>\"XXXX-XXXX\"</code>, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "4111-XXXX-XXXX-1234 (masked cards in B2:B4)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, mask the middle 9 characters starting at position <strong>6</strong> of Unmasked Card Number (<strong>A2</strong>) with <code>\"XXXX-XXXX\"</code>, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "4111-XXXX-XXXX-1234 (masked cards in B2:B4)"
  },
  {
    "id": "SUBSTITUTE",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "text",
      "old_text",
      "new_text",
      "[instance_num]"
    ],
    "syntax": "=SUBSTITUTE(text, old_text, new_text, [instance_num])",
    "example": "=SUBSTITUTE(A1, \" \", \"-\")",
    "explanation": "URL Slug Generator: Replaces spaces with hyphens in product titles and lowercases for web URLs.",
    "task": "Enter a formula using <code>SUBSTITUTE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=LOWER(SUBSTITUTE(TRIM(A2), \" \", \"-\"))",
    "expected": "excel-mastery-pro",
    "expectedList": [
      "excel-mastery-pro",
      "cloud-security-suite",
      "database-cluster-v2"
    ],
    "grid": [
      [
        "Product Catalog Title",
        "SEO URL Slug"
      ],
      [
        "Excel Mastery Pro",
        ""
      ],
      [
        "Cloud Security Suite",
        ""
      ],
      [
        "Database Cluster V2",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of SUBSTITUTE.",
        "task": "Enter a formula using <code>SUBSTITUTE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=LOWER(SUBSTITUTE(TRIM(A2), \" \", \"-\"))",
        "expected": "excel-mastery-pro",
        "expectedList": [
          "excel-mastery-pro",
          "cloud-security-suite",
          "database-cluster-v2"
        ],
        "grid": [
          [
            "Product Catalog Title",
            "SEO URL Slug"
          ],
          [
            "Excel Mastery Pro",
            ""
          ],
          [
            "Cloud Security Suite",
            ""
          ],
          [
            "Database Cluster V2",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, trim Product Catalog Title (<strong>A2</strong>), replace spaces with hyphens (<code>\"-\"</code>), and convert the result to lowercase to generate an SEO URL slug, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "excel-mastery-pro (B2:B4 slugs)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "URL Slug Generator: Replaces spaces with hyphens in product titles and lowercases for web URLs.",
        "task": "Enter a formula using <code>SUBSTITUTE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=LOWER(SUBSTITUTE(TRIM(A2), \" \", \"-\"))",
        "expected": "excel-mastery-pro",
        "expectedList": [
          "excel-mastery-pro",
          "cloud-security-suite",
          "database-cluster-v2"
        ],
        "grid": [
          [
            "Product Catalog Title",
            "SEO URL Slug"
          ],
          [
            "Excel Mastery Pro",
            ""
          ],
          [
            "Cloud Security Suite",
            ""
          ],
          [
            "Database Cluster V2",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, trim Product Catalog Title (<strong>A2</strong>), replace spaces with hyphens (<code>\"-\"</code>), and convert the result to lowercase to generate an SEO URL slug, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "excel-mastery-pro (B2:B4 slugs)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using SUBSTITUTE.",
        "task": "Enter a formula using <code>SUBSTITUTE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=LOWER(SUBSTITUTE(TRIM(A2), \" \", \"-\"))",
        "expected": "excel-mastery-pro",
        "expectedList": [
          "excel-mastery-pro",
          "cloud-security-suite",
          "database-cluster-v2"
        ],
        "grid": [
          [
            "Product Catalog Title",
            "SEO URL Slug"
          ],
          [
            "Excel Mastery Pro",
            ""
          ],
          [
            "Cloud Security Suite",
            ""
          ],
          [
            "Database Cluster V2",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, trim Product Catalog Title (<strong>A2</strong>), replace spaces with hyphens (<code>\"-\"</code>), and convert the result to lowercase to generate an SEO URL slug, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "excel-mastery-pro (B2:B4 slugs)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, trim Product Catalog Title (<strong>A2</strong>), replace spaces with hyphens (<code>\"-\"</code>), and convert the result to lowercase to generate an SEO URL slug, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "excel-mastery-pro (B2:B4 slugs)"
  },
  {
    "id": "FORMULATEXT",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "reference"
    ],
    "syntax": "=FORMULATEXT(reference)",
    "example": "=FORMULATEXT(A1)",
    "explanation": "Model Audit Documentation: Displays the live calculation formula used in totals for model governance.",
    "task": "Enter a formula using <code>FORMULATEXT</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 3
    },
    "solution": "=FORMULATEXT(C7)",
    "expected": "=SUM(C2:C6)",
    "grid": [
      [
        "Line Item",
        "Quantity",
        "Amount",
        "Governance Audit Note"
      ],
      [
        "Software Licenses",
        10,
        5000,
        ""
      ],
      [
        "Cloud Servers",
        5,
        7500,
        ""
      ],
      [
        "Support Retainer",
        1,
        3000,
        ""
      ],
      [
        "Security Audit",
        1,
        4500,
        ""
      ],
      [
        "Backup Storage",
        12,
        1200,
        ""
      ],
      [
        "Grand Total",
        "",
        "=SUM(C2:C6)",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of FORMULATEXT.",
        "task": "Enter a formula using <code>FORMULATEXT</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=FORMULATEXT(C7)",
        "expected": "=SUM(C2:C6)",
        "grid": [
          [
            "Line Item",
            "Quantity",
            "Amount",
            "Governance Audit Note"
          ],
          [
            "Software Licenses",
            10,
            5000,
            ""
          ],
          [
            "Cloud Servers",
            5,
            7500,
            ""
          ],
          [
            "Support Retainer",
            1,
            3000,
            ""
          ],
          [
            "Security Audit",
            1,
            4500,
            ""
          ],
          [
            "Backup Storage",
            12,
            1200,
            ""
          ],
          [
            "Grand Total",
            "",
            "=SUM(C2:C6)",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, display the exact formula text stored inside Grand Total cell <strong>C7</strong> for audit documentation.",
        "expectedOutcome": "=SUM(C2:C6)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Model Audit Documentation: Displays the live calculation formula used in totals for model governance.",
        "task": "Enter a formula using <code>FORMULATEXT</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=FORMULATEXT(C7)",
        "expected": "=SUM(C2:C6)",
        "grid": [
          [
            "Line Item",
            "Quantity",
            "Amount",
            "Governance Audit Note"
          ],
          [
            "Software Licenses",
            10,
            5000,
            ""
          ],
          [
            "Cloud Servers",
            5,
            7500,
            ""
          ],
          [
            "Support Retainer",
            1,
            3000,
            ""
          ],
          [
            "Security Audit",
            1,
            4500,
            ""
          ],
          [
            "Backup Storage",
            12,
            1200,
            ""
          ],
          [
            "Grand Total",
            "",
            "=SUM(C2:C6)",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, display the exact formula text stored inside Grand Total cell <strong>C7</strong> for audit documentation.",
        "expectedOutcome": "=SUM(C2:C6)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using FORMULATEXT.",
        "task": "Enter a formula using <code>FORMULATEXT</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=FORMULATEXT(C7)",
        "expected": "=SUM(C2:C6)",
        "grid": [
          [
            "Line Item",
            "Quantity",
            "Amount",
            "Governance Audit Note"
          ],
          [
            "Software Licenses",
            10,
            5000,
            ""
          ],
          [
            "Cloud Servers",
            5,
            7500,
            ""
          ],
          [
            "Support Retainer",
            1,
            3000,
            ""
          ],
          [
            "Security Audit",
            1,
            4500,
            ""
          ],
          [
            "Backup Storage",
            12,
            1200,
            ""
          ],
          [
            "Grand Total",
            "",
            "=SUM(C2:C6)",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, display the exact formula text stored inside Grand Total cell <strong>C7</strong> for audit documentation.",
        "expectedOutcome": "=SUM(C2:C6)"
      }
    },
    "problemStatement": "In cell <strong>D7</strong>, display the exact formula text stored inside Grand Total cell <strong>C7</strong> for audit documentation.",
    "expectedOutcome": "=SUM(C2:C6)"
  },
  {
    "id": "TEXTJOIN",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "delimiter",
      "ignore_empty",
      "text1",
      "[text2]",
      "..."
    ],
    "syntax": "=TEXTJOIN(delimiter, ignore_empty, text1, [text2], ...)",
    "example": "=TEXTJOIN(\", \", TRUE, A1:A5)",
    "explanation": "Comma-Separated Attendee List: Aggregates participant names while automatically skipping empty blanks.",
    "task": "Enter a formula using <code>TEXTJOIN</code> in cell <strong>B9</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 8,
      "col": 1
    },
    "solution": "=TEXTJOIN(\", \", TRUE, B2:B7)",
    "expected": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das",
    "grid": [
      [
        "Seat Number",
        "Confirmed Attendee"
      ],
      [
        "Seat 1",
        "Ananya Sharma"
      ],
      [
        "Seat 2",
        "Rohan Verma"
      ],
      [
        "Seat 3",
        ""
      ],
      [
        "Seat 4",
        "Priya Nair"
      ],
      [
        "Seat 5",
        ""
      ],
      [
        "Seat 6",
        "Vikram Das"
      ],
      [
        "",
        ""
      ],
      [
        "Summary Roster",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TEXTJOIN.",
        "task": "Enter a formula using <code>TEXTJOIN</code> in cell <strong>B9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 1
        },
        "solution": "=TEXTJOIN(\", \", TRUE, B2:B7)",
        "expected": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das",
        "grid": [
          [
            "Seat Number",
            "Confirmed Attendee"
          ],
          [
            "Seat 1",
            "Ananya Sharma"
          ],
          [
            "Seat 2",
            "Rohan Verma"
          ],
          [
            "Seat 3",
            ""
          ],
          [
            "Seat 4",
            "Priya Nair"
          ],
          [
            "Seat 5",
            ""
          ],
          [
            "Seat 6",
            "Vikram Das"
          ],
          [
            "",
            ""
          ],
          [
            "Summary Roster",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B9</strong>, join all non-empty attendee names in <strong>B2:B7</strong> separated by <code>\", \"</code> while ignoring blank seats.",
        "expectedOutcome": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Comma-Separated Attendee List: Aggregates participant names while automatically skipping empty blanks.",
        "task": "Enter a formula using <code>TEXTJOIN</code> in cell <strong>B9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 1
        },
        "solution": "=TEXTJOIN(\", \", TRUE, B2:B7)",
        "expected": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das",
        "grid": [
          [
            "Seat Number",
            "Confirmed Attendee"
          ],
          [
            "Seat 1",
            "Ananya Sharma"
          ],
          [
            "Seat 2",
            "Rohan Verma"
          ],
          [
            "Seat 3",
            ""
          ],
          [
            "Seat 4",
            "Priya Nair"
          ],
          [
            "Seat 5",
            ""
          ],
          [
            "Seat 6",
            "Vikram Das"
          ],
          [
            "",
            ""
          ],
          [
            "Summary Roster",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B9</strong>, join all non-empty attendee names in <strong>B2:B7</strong> separated by <code>\", \"</code> while ignoring blank seats.",
        "expectedOutcome": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TEXTJOIN.",
        "task": "Enter a formula using <code>TEXTJOIN</code> in cell <strong>B9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 1
        },
        "solution": "=TEXTJOIN(\", \", TRUE, B2:B7)",
        "expected": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das",
        "grid": [
          [
            "Seat Number",
            "Confirmed Attendee"
          ],
          [
            "Seat 1",
            "Ananya Sharma"
          ],
          [
            "Seat 2",
            "Rohan Verma"
          ],
          [
            "Seat 3",
            ""
          ],
          [
            "Seat 4",
            "Priya Nair"
          ],
          [
            "Seat 5",
            ""
          ],
          [
            "Seat 6",
            "Vikram Das"
          ],
          [
            "",
            ""
          ],
          [
            "Summary Roster",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B9</strong>, join all non-empty attendee names in <strong>B2:B7</strong> separated by <code>\", \"</code> while ignoring blank seats.",
        "expectedOutcome": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das"
      }
    },
    "problemStatement": "In cell <strong>B9</strong>, join all non-empty attendee names in <strong>B2:B7</strong> separated by <code>\", \"</code> while ignoring blank seats.",
    "expectedOutcome": "Ananya Sharma, Rohan Verma, Priya Nair, Vikram Das"
  },
  {
    "id": "TEXTBEFORE",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "text",
      "delimiter",
      "[instance_num]",
      "[match_mode]",
      "[match_end]",
      "[if_not_found]"
    ],
    "syntax": "=TEXTBEFORE(text, delimiter, [instance_num], ...)",
    "example": "=TEXTBEFORE(A1, \"@\")",
    "explanation": "Username Extractor: Isolates the username account handle preceding the @ sign in corporate emails.",
    "task": "Enter a formula using <code>TEXTBEFORE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=TEXTBEFORE(A2, \"@\")",
    "expected": "ananya.sharma",
    "expectedList": [
      "ananya.sharma",
      "rohan.verma",
      "priya.nair"
    ],
    "grid": [
      [
        "Corporate Email",
        "Account Handle"
      ],
      [
        "ananya.sharma@corp.com",
        ""
      ],
      [
        "rohan.verma@corp.com",
        ""
      ],
      [
        "priya.nair@corp.com",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TEXTBEFORE.",
        "task": "Enter a formula using <code>TEXTBEFORE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=TEXTBEFORE(A2, \"@\")",
        "expected": "ananya.sharma",
        "expectedList": [
          "ananya.sharma",
          "rohan.verma",
          "priya.nair"
        ],
        "grid": [
          [
            "Corporate Email",
            "Account Handle"
          ],
          [
            "ananya.sharma@corp.com",
            ""
          ],
          [
            "rohan.verma@corp.com",
            ""
          ],
          [
            "priya.nair@corp.com",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the account handle before <code>\"@\"</code> in Corporate Email (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "ananya.sharma (B2:B4 → ananya.sharma, rohan.verma, priya.nair)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Username Extractor: Isolates the username account handle preceding the @ sign in corporate emails.",
        "task": "Enter a formula using <code>TEXTBEFORE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=TEXTBEFORE(A2, \"@\")",
        "expected": "ananya.sharma",
        "expectedList": [
          "ananya.sharma",
          "rohan.verma",
          "priya.nair"
        ],
        "grid": [
          [
            "Corporate Email",
            "Account Handle"
          ],
          [
            "ananya.sharma@corp.com",
            ""
          ],
          [
            "rohan.verma@corp.com",
            ""
          ],
          [
            "priya.nair@corp.com",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the account handle before <code>\"@\"</code> in Corporate Email (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "ananya.sharma (B2:B4 → ananya.sharma, rohan.verma, priya.nair)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TEXTBEFORE.",
        "task": "Enter a formula using <code>TEXTBEFORE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=TEXTBEFORE(A2, \"@\")",
        "expected": "ananya.sharma",
        "expectedList": [
          "ananya.sharma",
          "rohan.verma",
          "priya.nair"
        ],
        "grid": [
          [
            "Corporate Email",
            "Account Handle"
          ],
          [
            "ananya.sharma@corp.com",
            ""
          ],
          [
            "rohan.verma@corp.com",
            ""
          ],
          [
            "priya.nair@corp.com",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the account handle before <code>\"@\"</code> in Corporate Email (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
        "expectedOutcome": "ananya.sharma (B2:B4 → ananya.sharma, rohan.verma, priya.nair)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, extract the account handle before <code>\"@\"</code> in Corporate Email (<strong>A2</strong>), then drag down through <strong>B4</strong>.",
    "expectedOutcome": "ananya.sharma (B2:B4 → ananya.sharma, rohan.verma, priya.nair)"
  },
  {
    "id": "TEXTAFTER",
    "tier": "Mid",
    "category": "Text",
    "params": [
      "text",
      "delimiter",
      "[instance_num]",
      "[match_mode]",
      "[match_end]",
      "[if_not_found]"
    ],
    "syntax": "=TEXTAFTER(text, delimiter, [instance_num], ...)",
    "example": "=TEXTAFTER(A1, \"@\")",
    "explanation": "Email Domain Extractor: Extracts the company host domain following the @ sign in corporate emails.",
    "task": "Enter a formula using <code>TEXTAFTER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=LOWER(TEXTAFTER(A2, \"@\"))",
    "expected": "corp.com",
    "expectedList": [
      "corp.com",
      "partner.org",
      "client.net"
    ],
    "grid": [
      [
        "Contact Email",
        "Company Host Domain"
      ],
      [
        "ananya@corp.com",
        ""
      ],
      [
        "rohan@partner.org",
        ""
      ],
      [
        "priya@client.net",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TEXTAFTER.",
        "task": "Enter a formula using <code>TEXTAFTER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=LOWER(TEXTAFTER(A2, \"@\"))",
        "expected": "corp.com",
        "expectedList": [
          "corp.com",
          "partner.org",
          "client.net"
        ],
        "grid": [
          [
            "Contact Email",
            "Company Host Domain"
          ],
          [
            "ananya@corp.com",
            ""
          ],
          [
            "rohan@partner.org",
            ""
          ],
          [
            "priya@client.net",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the host domain after <code>\"@\"</code> in Contact Email (<strong>A2</strong>) and convert it to lowercase, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "corp.com (B2:B4 → corp.com, partner.org, client.net)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Email Domain Extractor: Extracts the company host domain following the @ sign in corporate emails.",
        "task": "Enter a formula using <code>TEXTAFTER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=LOWER(TEXTAFTER(A2, \"@\"))",
        "expected": "corp.com",
        "expectedList": [
          "corp.com",
          "partner.org",
          "client.net"
        ],
        "grid": [
          [
            "Contact Email",
            "Company Host Domain"
          ],
          [
            "ananya@corp.com",
            ""
          ],
          [
            "rohan@partner.org",
            ""
          ],
          [
            "priya@client.net",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the host domain after <code>\"@\"</code> in Contact Email (<strong>A2</strong>) and convert it to lowercase, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "corp.com (B2:B4 → corp.com, partner.org, client.net)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TEXTAFTER.",
        "task": "Enter a formula using <code>TEXTAFTER</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=LOWER(TEXTAFTER(A2, \"@\"))",
        "expected": "corp.com",
        "expectedList": [
          "corp.com",
          "partner.org",
          "client.net"
        ],
        "grid": [
          [
            "Contact Email",
            "Company Host Domain"
          ],
          [
            "ananya@corp.com",
            ""
          ],
          [
            "rohan@partner.org",
            ""
          ],
          [
            "priya@client.net",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, extract the host domain after <code>\"@\"</code> in Contact Email (<strong>A2</strong>) and convert it to lowercase, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "corp.com (B2:B4 → corp.com, partner.org, client.net)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, extract the host domain after <code>\"@\"</code> in Contact Email (<strong>A2</strong>) and convert it to lowercase, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "corp.com (B2:B4 → corp.com, partner.org, client.net)"
  },
  {
    "id": "DATEVALUE",
    "tier": "Mid",
    "category": "Date & Time",
    "params": [
      "date_text"
    ],
    "syntax": "=DATEVALUE(date_text)",
    "example": "=DATEVALUE(\"2026-11-01\")",
    "explanation": "Text-to-Date SLA Calculator: Converts text-formatted dates into numeric Excel serial dates and adds payment terms.",
    "task": "Enter a formula using <code>DATEVALUE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 1,
      "cMax": 1
    },
    "solution": "=DATEVALUE(A2) + 30",
    "expectedType": "number",
    "grid": [
      [
        "Imported Text Date",
        "Maturity Serial Date (+30 Days)"
      ],
      [
        "2026-03-01",
        ""
      ],
      [
        "2026-04-15",
        ""
      ],
      [
        "2026-05-10",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of DATEVALUE.",
        "task": "Enter a formula using <code>DATEVALUE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=DATEVALUE(A2) + 30",
        "expectedType": "number",
        "grid": [
          [
            "Imported Text Date",
            "Maturity Serial Date (+30 Days)"
          ],
          [
            "2026-03-01",
            ""
          ],
          [
            "2026-04-15",
            ""
          ],
          [
            "2026-05-10",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, convert Imported Text Date (<strong>A2</strong>) into an Excel serial date and add <strong>30</strong> days for payment maturity, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Excel serial date (+30 days across B2:B4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Text-to-Date SLA Calculator: Converts text-formatted dates into numeric Excel serial dates and adds payment terms.",
        "task": "Enter a formula using <code>DATEVALUE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=DATEVALUE(A2) + 30",
        "expectedType": "number",
        "grid": [
          [
            "Imported Text Date",
            "Maturity Serial Date (+30 Days)"
          ],
          [
            "2026-03-01",
            ""
          ],
          [
            "2026-04-15",
            ""
          ],
          [
            "2026-05-10",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, convert Imported Text Date (<strong>A2</strong>) into an Excel serial date and add <strong>30</strong> days for payment maturity, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Excel serial date (+30 days across B2:B4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using DATEVALUE.",
        "task": "Enter a formula using <code>DATEVALUE</code> in cell <strong>B2</strong>, drag the fill handle down to <strong>B4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 1,
          "cMax": 1
        },
        "solution": "=DATEVALUE(A2) + 30",
        "expectedType": "number",
        "grid": [
          [
            "Imported Text Date",
            "Maturity Serial Date (+30 Days)"
          ],
          [
            "2026-03-01",
            ""
          ],
          [
            "2026-04-15",
            ""
          ],
          [
            "2026-05-10",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, convert Imported Text Date (<strong>A2</strong>) into an Excel serial date and add <strong>30</strong> days for payment maturity, then drag down through <strong>B4</strong>.",
        "expectedOutcome": "Excel serial date (+30 days across B2:B4)"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, convert Imported Text Date (<strong>A2</strong>) into an Excel serial date and add <strong>30</strong> days for payment maturity, then drag down through <strong>B4</strong>.",
    "expectedOutcome": "Excel serial date (+30 days across B2:B4)"
  },
  {
    "id": "TIMEVALUE",
    "tier": "Mid",
    "category": "Date & Time",
    "params": [
      "time_text"
    ],
    "syntax": "=TIMEVALUE(time_text)",
    "example": "=TIMEVALUE(\"09:30 AM\")",
    "explanation": "Shift Hours Calculator: Computes total billable shift hours between text clock-in and clock-out times.",
    "task": "Enter a formula using <code>TIMEVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=(TIMEVALUE(B2) - TIMEVALUE(A2)) * 24",
    "expected": 8.5,
    "expectedList": [
      8.5,
      8,
      9
    ],
    "grid": [
      [
        "Clock-In",
        "Clock-Out",
        "Total Worked Hours"
      ],
      [
        "09:00",
        "17:30",
        ""
      ],
      [
        "08:30",
        "16:30",
        ""
      ],
      [
        "10:00",
        "19:00",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TIMEVALUE.",
        "task": "Enter a formula using <code>TIMEVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=(TIMEVALUE(B2) - TIMEVALUE(A2)) * 24",
        "expected": 8.5,
        "expectedList": [
          8.5,
          8,
          9
        ],
        "grid": [
          [
            "Clock-In",
            "Clock-Out",
            "Total Worked Hours"
          ],
          [
            "09:00",
            "17:30",
            ""
          ],
          [
            "08:30",
            "16:30",
            ""
          ],
          [
            "10:00",
            "19:00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, convert Clock-In (<strong>A2</strong>) and Clock-Out (<strong>B2</strong>) text strings into Excel times, compute their difference, and multiply by <strong>24</strong> for total worked hours, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "8.5 (C2:C4 → 8.5, 8, 9)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Shift Hours Calculator: Computes total billable shift hours between text clock-in and clock-out times.",
        "task": "Enter a formula using <code>TIMEVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=(TIMEVALUE(B2) - TIMEVALUE(A2)) * 24",
        "expected": 8.5,
        "expectedList": [
          8.5,
          8,
          9
        ],
        "grid": [
          [
            "Clock-In",
            "Clock-Out",
            "Total Worked Hours"
          ],
          [
            "09:00",
            "17:30",
            ""
          ],
          [
            "08:30",
            "16:30",
            ""
          ],
          [
            "10:00",
            "19:00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, convert Clock-In (<strong>A2</strong>) and Clock-Out (<strong>B2</strong>) text strings into Excel times, compute their difference, and multiply by <strong>24</strong> for total worked hours, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "8.5 (C2:C4 → 8.5, 8, 9)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TIMEVALUE.",
        "task": "Enter a formula using <code>TIMEVALUE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=(TIMEVALUE(B2) - TIMEVALUE(A2)) * 24",
        "expected": 8.5,
        "expectedList": [
          8.5,
          8,
          9
        ],
        "grid": [
          [
            "Clock-In",
            "Clock-Out",
            "Total Worked Hours"
          ],
          [
            "09:00",
            "17:30",
            ""
          ],
          [
            "08:30",
            "16:30",
            ""
          ],
          [
            "10:00",
            "19:00",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, convert Clock-In (<strong>A2</strong>) and Clock-Out (<strong>B2</strong>) text strings into Excel times, compute their difference, and multiply by <strong>24</strong> for total worked hours, then drag down through <strong>C4</strong>.",
        "expectedOutcome": "8.5 (C2:C4 → 8.5, 8, 9)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, convert Clock-In (<strong>A2</strong>) and Clock-Out (<strong>B2</strong>) text strings into Excel times, compute their difference, and multiply by <strong>24</strong> for total worked hours, then drag down through <strong>C4</strong>.",
    "expectedOutcome": "8.5 (C2:C4 → 8.5, 8, 9)"
  },
  {
    "id": "NETWORKDAYS",
    "tier": "Mid",
    "category": "Date & Time",
    "params": [
      "start_date",
      "end_date",
      "[holidays]"
    ],
    "syntax": "=NETWORKDAYS(start_date, end_date, [holidays])",
    "example": "=NETWORKDAYS(A1, B1)",
    "explanation": "Project Sprint Capacity: Multiplies working business days between dates by 8 hours/day for billable capacity.",
    "task": "Enter a formula using <code>NETWORKDAYS</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=NETWORKDAYS(B2, C2) * 8",
    "expected": 160,
    "expectedList": [
      160,
      152,
      160
    ],
    "grid": [
      [
        "Project Milestone",
        "Start Date",
        "End Date",
        "Billable Capacity (Hours)"
      ],
      [
        "Backend Sprint",
        "2026-03-02",
        "2026-03-27",
        ""
      ],
      [
        "Client Review",
        "2026-04-06",
        "2026-04-30",
        ""
      ],
      [
        "Security Audit",
        "2026-05-04",
        "2026-05-29",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of NETWORKDAYS.",
        "task": "Enter a formula using <code>NETWORKDAYS</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=NETWORKDAYS(B2, C2) * 8",
        "expected": 160,
        "expectedList": [
          160,
          152,
          160
        ],
        "grid": [
          [
            "Project Milestone",
            "Start Date",
            "End Date",
            "Billable Capacity (Hours)"
          ],
          [
            "Backend Sprint",
            "2026-03-02",
            "2026-03-27",
            ""
          ],
          [
            "Client Review",
            "2026-04-06",
            "2026-04-30",
            ""
          ],
          [
            "Security Audit",
            "2026-05-04",
            "2026-05-29",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, count the working business days between Start Date (<strong>B2</strong>) and End Date (<strong>C2</strong>) and multiply by <strong>8</strong> hours/day for billable capacity, then drag down through <strong>D4</strong>.",
        "expectedOutcome": "160 (D2:D4 → 160, 152, 160)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Project Sprint Capacity: Multiplies working business days between dates by 8 hours/day for billable capacity.",
        "task": "Enter a formula using <code>NETWORKDAYS</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=NETWORKDAYS(B2, C2) * 8",
        "expected": 160,
        "expectedList": [
          160,
          152,
          160
        ],
        "grid": [
          [
            "Project Milestone",
            "Start Date",
            "End Date",
            "Billable Capacity (Hours)"
          ],
          [
            "Backend Sprint",
            "2026-03-02",
            "2026-03-27",
            ""
          ],
          [
            "Client Review",
            "2026-04-06",
            "2026-04-30",
            ""
          ],
          [
            "Security Audit",
            "2026-05-04",
            "2026-05-29",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, count the working business days between Start Date (<strong>B2</strong>) and End Date (<strong>C2</strong>) and multiply by <strong>8</strong> hours/day for billable capacity, then drag down through <strong>D4</strong>.",
        "expectedOutcome": "160 (D2:D4 → 160, 152, 160)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using NETWORKDAYS.",
        "task": "Enter a formula using <code>NETWORKDAYS</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=NETWORKDAYS(B2, C2) * 8",
        "expected": 160,
        "expectedList": [
          160,
          152,
          160
        ],
        "grid": [
          [
            "Project Milestone",
            "Start Date",
            "End Date",
            "Billable Capacity (Hours)"
          ],
          [
            "Backend Sprint",
            "2026-03-02",
            "2026-03-27",
            ""
          ],
          [
            "Client Review",
            "2026-04-06",
            "2026-04-30",
            ""
          ],
          [
            "Security Audit",
            "2026-05-04",
            "2026-05-29",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, count the working business days between Start Date (<strong>B2</strong>) and End Date (<strong>C2</strong>) and multiply by <strong>8</strong> hours/day for billable capacity, then drag down through <strong>D4</strong>.",
        "expectedOutcome": "160 (D2:D4 → 160, 152, 160)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, count the working business days between Start Date (<strong>B2</strong>) and End Date (<strong>C2</strong>) and multiply by <strong>8</strong> hours/day for billable capacity, then drag down through <strong>D4</strong>.",
    "expectedOutcome": "160 (D2:D4 → 160, 152, 160)"
  },
  {
    "id": "WORKDAY",
    "tier": "Mid",
    "category": "Date & Time",
    "params": [
      "start_date",
      "days",
      "[holidays]"
    ],
    "syntax": "=WORKDAY(start_date, days, [holidays])",
    "example": "=WORKDAY(A1, 5)",
    "explanation": "Logistics Dispatch Date: Computes shipment arrival exactly 5 business days after order confirmation.",
    "task": "Enter a formula using <code>WORKDAY</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=WORKDAY(B2, 5)",
    "expectedType": "number",
    "grid": [
      [
        "Order Code",
        "Order Date",
        "Scheduled Dispatch Date"
      ],
      [
        "ORD-901",
        "2026-03-02",
        ""
      ],
      [
        "ORD-902",
        "2026-03-09",
        ""
      ],
      [
        "ORD-903",
        "2026-03-16",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of WORKDAY.",
        "task": "Enter a formula using <code>WORKDAY</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=WORKDAY(B2, 5)",
        "expectedType": "number",
        "grid": [
          [
            "Order Code",
            "Order Date",
            "Scheduled Dispatch Date"
          ],
          [
            "ORD-901",
            "2026-03-02",
            ""
          ],
          [
            "ORD-902",
            "2026-03-09",
            ""
          ],
          [
            "ORD-903",
            "2026-03-16",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the Scheduled Dispatch Date <strong>5</strong> business days after Order Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "Excel serial date (+5 business days across C2:C4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Logistics Dispatch Date: Computes shipment arrival exactly 5 business days after order confirmation.",
        "task": "Enter a formula using <code>WORKDAY</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=WORKDAY(B2, 5)",
        "expectedType": "number",
        "grid": [
          [
            "Order Code",
            "Order Date",
            "Scheduled Dispatch Date"
          ],
          [
            "ORD-901",
            "2026-03-02",
            ""
          ],
          [
            "ORD-902",
            "2026-03-09",
            ""
          ],
          [
            "ORD-903",
            "2026-03-16",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the Scheduled Dispatch Date <strong>5</strong> business days after Order Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "Excel serial date (+5 business days across C2:C4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using WORKDAY.",
        "task": "Enter a formula using <code>WORKDAY</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=WORKDAY(B2, 5)",
        "expectedType": "number",
        "grid": [
          [
            "Order Code",
            "Order Date",
            "Scheduled Dispatch Date"
          ],
          [
            "ORD-901",
            "2026-03-02",
            ""
          ],
          [
            "ORD-902",
            "2026-03-09",
            ""
          ],
          [
            "ORD-903",
            "2026-03-16",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the Scheduled Dispatch Date <strong>5</strong> business days after Order Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "Excel serial date (+5 business days across C2:C4)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, calculate the Scheduled Dispatch Date <strong>5</strong> business days after Order Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
    "expectedOutcome": "Excel serial date (+5 business days across C2:C4)"
  },
  {
    "id": "EOMONTH",
    "tier": "Mid",
    "category": "Date & Time",
    "params": [
      "start_date",
      "months"
    ],
    "syntax": "=EOMONTH(start_date, months)",
    "example": "=EOMONTH(A1, 3)",
    "explanation": "Subscription Billing End-Date: Determines the fiscal quarter closing date 3 months after subscription start.",
    "task": "Enter a formula using <code>EOMONTH</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=EOMONTH(B2, 3)",
    "expectedType": "number",
    "grid": [
      [
        "Account Name",
        "Signup Date",
        "Quarter-End Renewal Date"
      ],
      [
        "Cloud Corp",
        "2026-01-15",
        ""
      ],
      [
        "Apex Tech",
        "2026-02-10",
        ""
      ],
      [
        "Zenith Labs",
        "2026-03-01",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of EOMONTH.",
        "task": "Enter a formula using <code>EOMONTH</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=EOMONTH(B2, 3)",
        "expectedType": "number",
        "grid": [
          [
            "Account Name",
            "Signup Date",
            "Quarter-End Renewal Date"
          ],
          [
            "Cloud Corp",
            "2026-01-15",
            ""
          ],
          [
            "Apex Tech",
            "2026-02-10",
            ""
          ],
          [
            "Zenith Labs",
            "2026-03-01",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the Quarter-End Renewal Date at the end of the month <strong>3</strong> months after Signup Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "Excel serial date (quarter-end across C2:C4)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Subscription Billing End-Date: Determines the fiscal quarter closing date 3 months after subscription start.",
        "task": "Enter a formula using <code>EOMONTH</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=EOMONTH(B2, 3)",
        "expectedType": "number",
        "grid": [
          [
            "Account Name",
            "Signup Date",
            "Quarter-End Renewal Date"
          ],
          [
            "Cloud Corp",
            "2026-01-15",
            ""
          ],
          [
            "Apex Tech",
            "2026-02-10",
            ""
          ],
          [
            "Zenith Labs",
            "2026-03-01",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the Quarter-End Renewal Date at the end of the month <strong>3</strong> months after Signup Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "Excel serial date (quarter-end across C2:C4)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using EOMONTH.",
        "task": "Enter a formula using <code>EOMONTH</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=EOMONTH(B2, 3)",
        "expectedType": "number",
        "grid": [
          [
            "Account Name",
            "Signup Date",
            "Quarter-End Renewal Date"
          ],
          [
            "Cloud Corp",
            "2026-01-15",
            ""
          ],
          [
            "Apex Tech",
            "2026-02-10",
            ""
          ],
          [
            "Zenith Labs",
            "2026-03-01",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the Quarter-End Renewal Date at the end of the month <strong>3</strong> months after Signup Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "Excel serial date (quarter-end across C2:C4)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, calculate the Quarter-End Renewal Date at the end of the month <strong>3</strong> months after Signup Date (<strong>B2</strong>), then drag down through <strong>C4</strong>.",
    "expectedOutcome": "Excel serial date (quarter-end across C2:C4)"
  },
  {
    "id": "VLOOKUP",
    "tier": "Mid",
    "category": "Lookups",
    "params": [
      "lookup_value",
      "table_array",
      "col_index_num",
      "[range_lookup]"
    ],
    "syntax": "=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])",
    "example": "=VLOOKUP(A1, B:D, 3, FALSE)",
    "explanation": "Dynamic Order Price Calculator: Fetches unit price from catalog and multiplies by order quantity.",
    "task": "Enter a formula using <code>VLOOKUP</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 3,
      "cMax": 3
    },
    "solution": "=VLOOKUP(B2, $B$10:$D$14, 2, FALSE) * C2",
    "expected": 2000,
    "expectedList": [
      2000,
      7500,
      6000
    ],
    "grid": [
      [
        "Order Code",
        "Product Name",
        "Units",
        "Extended Total ($)"
      ],
      [
        "ORD-101",
        "Cloud Storage",
        10,
        ""
      ],
      [
        "ORD-102",
        "Compute Engine",
        25,
        ""
      ],
      [
        "ORD-103",
        "Database Server",
        15,
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "",
        "",
        "",
        ""
      ],
      [
        "Catalog Code",
        "Product Name",
        "Unit Price",
        "In Stock"
      ],
      [
        "PRD-01",
        "Cloud Storage",
        200,
        50
      ],
      [
        "PRD-02",
        "Compute Engine",
        300,
        20
      ],
      [
        "PRD-03",
        "Database Server",
        400,
        15
      ],
      [
        "PRD-04",
        "Firewall Gateway",
        250,
        40
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Basic vertical lookup to fetch employee salary by Staff ID.",
        "task": "Enter a formula using <code>VLOOKUP</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 6
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 6,
          "cMax": 6
        },
        "solution": "=VLOOKUP(F2, $A$2:$D$6, 4, FALSE)",
        "expected": 105000,
        "expectedList": [
          105000,
          95000,
          72000
        ],
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary",
            "",
            "Search Emp ID",
            "Result Salary"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            "",
            "E-104",
            ""
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            "",
            "E-101",
            ""
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            "",
            "E-102",
            ""
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            "",
            "",
            ""
          ],
          [
            "E-105",
            "Vikram Das",
            "Sales",
            80000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>G2</strong>, look up Salary (column 4) for the Emp ID in <strong>F2</strong> from directory <strong>$A$2:$D$6</strong> using exact match, then drag down through <strong>G4</strong>.",
        "expectedOutcome": "105,000 (G2:G4 → 105,000, 95,000, 72,000)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Extended Invoice Pricing: Looks up catalog unit price and multiplies by quantity.",
        "task": "Enter a formula using <code>VLOOKUP</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=VLOOKUP(B2, $B$10:$D$14, 2, FALSE) * C2",
        "expected": 2000,
        "expectedList": [
          2000,
          7500,
          6000
        ],
        "grid": [
          [
            "Order Code",
            "Product Name",
            "Units",
            "Extended Total ($)"
          ],
          [
            "ORD-101",
            "Cloud Storage",
            10,
            ""
          ],
          [
            "ORD-102",
            "Compute Engine",
            25,
            ""
          ],
          [
            "ORD-103",
            "Database Server",
            15,
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "Catalog Code",
            "Product Name",
            "Unit Price",
            "In Stock"
          ],
          [
            "PRD-01",
            "Cloud Storage",
            200,
            50
          ],
          [
            "PRD-02",
            "Compute Engine",
            300,
            20
          ],
          [
            "PRD-03",
            "Database Server",
            400,
            15
          ],
          [
            "PRD-04",
            "Firewall Gateway",
            250,
            40
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, look up the Unit Price (column 2) for Product Name (<strong>B2</strong>) from catalog <strong>$B$10:$D$14</strong> (exact match) and multiply by Units (<strong>C2</strong>), then drag down through <strong>D4</strong>.",
        "expectedOutcome": "2,000 (D2:D4 → 2,000, 7,500, 6,000)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Safe Fault-Tolerant Billing: Combine VLOOKUP with IFNA and multiplier to prevent #N/A crashes on new products.",
        "task": "Enter a formula using <code>VLOOKUP</code> in cell <strong>D2</strong>, drag the fill handle down to <strong>D5</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 4,
          "cMin": 3,
          "cMax": 3
        },
        "solution": "=IFNA(VLOOKUP(B2, $B$11:$D$15, 2, FALSE) * C2, 0)",
        "expected": 2000,
        "expectedList": [
          2000,
          7500,
          0,
          6000
        ],
        "grid": [
          [
            "Order Code",
            "Product Name",
            "Units",
            "Fault-Tolerant Total"
          ],
          [
            "ORD-101",
            "Cloud Storage",
            10,
            ""
          ],
          [
            "ORD-102",
            "Compute Engine",
            25,
            ""
          ],
          [
            "ORD-103",
            "Custom Integration",
            5,
            ""
          ],
          [
            "ORD-104",
            "Database Server",
            15,
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "Catalog Code",
            "Product Name",
            "Unit Price",
            "In Stock"
          ],
          [
            "PRD-01",
            "Cloud Storage",
            200,
            50
          ],
          [
            "PRD-02",
            "Compute Engine",
            300,
            20
          ],
          [
            "PRD-03",
            "Database Server",
            400,
            15
          ],
          [
            "PRD-04",
            "Firewall Gateway",
            250,
            40
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, look up Unit Price (column 2) for Product Name (<strong>B2</strong>) from catalog <strong>$B$11:$D$15</strong> (exact match), multiply by Units (<strong>C2</strong>), and wrap with <code>IFNA</code> to return <strong>0</strong> for uncatalogued items, then drag down through <strong>D5</strong>.",
        "expectedOutcome": "2,000 (D2:D5 → 2,000, 7,500, 0, 6,000)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, look up the Unit Price (column 2) for Product Name (<strong>B2</strong>) from catalog <strong>$B$10:$D$14</strong> (exact match) and multiply by Units (<strong>C2</strong>), then drag down through <strong>D4</strong>.",
    "expectedOutcome": "2,000 (D2:D4 → 2,000, 7,500, 6,000)"
  },
  {
    "id": "HLOOKUP",
    "tier": "Mid",
    "category": "Lookups",
    "params": [
      "lookup_value",
      "table_array",
      "row_index_num",
      "[range_lookup]"
    ],
    "syntax": "=HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])",
    "example": "=HLOOKUP(\"Q3\", A1:D2, 2, FALSE)",
    "explanation": "Quarterly Tier Discount Lookup: Looks up discount % horizontally across quarter headers and applies to spend.",
    "task": "Enter a formula using <code>HLOOKUP</code> in cell <strong>C5</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 4,
      "col": 2
    },
    "solution": "=B5 * (1 - HLOOKUP(A5, $B$1:$E$2, 2, FALSE))",
    "expected": 42500,
    "grid": [
      [
        "Quarter Header",
        "Q1",
        "Q2",
        "Q3",
        "Q4"
      ],
      [
        "Tier Discount Rate",
        0.05,
        0.1,
        0.15,
        0.2
      ],
      [
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "Active Quarter",
        "Gross Spend",
        "Net Discounted Spend",
        "",
        ""
      ],
      [
        "Q3",
        50000,
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of HLOOKUP.",
        "task": "Enter a formula using <code>HLOOKUP</code> in cell <strong>C5</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 4,
          "col": 2
        },
        "solution": "=B5 * (1 - HLOOKUP(A5, $B$1:$E$2, 2, FALSE))",
        "expected": 42500,
        "grid": [
          [
            "Quarter Header",
            "Q1",
            "Q2",
            "Q3",
            "Q4"
          ],
          [
            "Tier Discount Rate",
            0.05,
            0.1,
            0.15,
            0.2
          ],
          [
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Active Quarter",
            "Gross Spend",
            "Net Discounted Spend",
            "",
            ""
          ],
          [
            "Q3",
            50000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C5</strong>, look up the discount rate for Active Quarter (<strong>A5</strong>) horizontally in <strong>$B$1:$E$2</strong> (row 2, exact match) and apply it to Gross Spend (<strong>B5</strong>) as <code>B5 * (1 - discount)</code>.",
        "expectedOutcome": "42,500"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Quarterly Tier Discount Lookup: Looks up discount % horizontally across quarter headers and applies to spend.",
        "task": "Enter a formula using <code>HLOOKUP</code> in cell <strong>C5</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 4,
          "col": 2
        },
        "solution": "=B5 * (1 - HLOOKUP(A5, $B$1:$E$2, 2, FALSE))",
        "expected": 42500,
        "grid": [
          [
            "Quarter Header",
            "Q1",
            "Q2",
            "Q3",
            "Q4"
          ],
          [
            "Tier Discount Rate",
            0.05,
            0.1,
            0.15,
            0.2
          ],
          [
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Active Quarter",
            "Gross Spend",
            "Net Discounted Spend",
            "",
            ""
          ],
          [
            "Q3",
            50000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C5</strong>, look up the discount rate for Active Quarter (<strong>A5</strong>) horizontally in <strong>$B$1:$E$2</strong> (row 2, exact match) and apply it to Gross Spend (<strong>B5</strong>) as <code>B5 * (1 - discount)</code>.",
        "expectedOutcome": "42,500"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using HLOOKUP.",
        "task": "Enter a formula using <code>HLOOKUP</code> in cell <strong>C5</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 4,
          "col": 2
        },
        "solution": "=B5 * (1 - HLOOKUP(A5, $B$1:$E$2, 2, FALSE))",
        "expected": 42500,
        "grid": [
          [
            "Quarter Header",
            "Q1",
            "Q2",
            "Q3",
            "Q4"
          ],
          [
            "Tier Discount Rate",
            0.05,
            0.1,
            0.15,
            0.2
          ],
          [
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Active Quarter",
            "Gross Spend",
            "Net Discounted Spend",
            "",
            ""
          ],
          [
            "Q3",
            50000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C5</strong>, look up the discount rate for Active Quarter (<strong>A5</strong>) horizontally in <strong>$B$1:$E$2</strong> (row 2, exact match) and apply it to Gross Spend (<strong>B5</strong>) as <code>B5 * (1 - discount)</code>.",
        "expectedOutcome": "42,500"
      }
    },
    "problemStatement": "In cell <strong>C5</strong>, look up the discount rate for Active Quarter (<strong>A5</strong>) horizontally in <strong>$B$1:$E$2</strong> (row 2, exact match) and apply it to Gross Spend (<strong>B5</strong>) as <code>B5 * (1 - discount)</code>.",
    "expectedOutcome": "42,500"
  },
  {
    "id": "MATCH",
    "tier": "Mid",
    "category": "Lookups",
    "params": [
      "lookup_value",
      "lookup_array",
      "[match_type]"
    ],
    "syntax": "=MATCH(lookup_value, lookup_array, [match_type])",
    "example": "=MATCH(\"Revenue\", A1:F1, 0)",
    "explanation": "Dynamic Column Position Finder: Discovers the column index of target header so INDEX never breaks if layout changes.",
    "task": "Enter a formula using <code>MATCH</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 7,
      "col": 1
    },
    "solution": "=INDEX($A$2:$F$6, 2, MATCH(\"Revenue\", $A$1:$F$1, 0))",
    "expected": 7500,
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MATCH.",
        "task": "Enter a formula using <code>MATCH</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=INDEX($A$2:$F$6, 2, MATCH(\"Revenue\", $A$1:$F$1, 0))",
        "expected": 7500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, dynamically locate the column index of <code>\"Revenue\"</code> in header row <strong>$A$1:$F$1</strong> (exact match) inside <code>INDEX($A$2:$F$6, 2, ...)</code> to retrieve Row 2's Revenue.",
        "expectedOutcome": "7,500"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Column Position Finder: Discovers the column index of target header so INDEX never breaks if layout changes.",
        "task": "Enter a formula using <code>MATCH</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=INDEX($A$2:$F$6, 2, MATCH(\"Revenue\", $A$1:$F$1, 0))",
        "expected": 7500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, dynamically locate the column index of <code>\"Revenue\"</code> in header row <strong>$A$1:$F$1</strong> (exact match) inside <code>INDEX($A$2:$F$6, 2, ...)</code> to retrieve Row 2's Revenue.",
        "expectedOutcome": "7,500"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MATCH.",
        "task": "Enter a formula using <code>MATCH</code> in cell <strong>B8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 1
        },
        "solution": "=INDEX($A$2:$F$6, 2, MATCH(\"Revenue\", $A$1:$F$1, 0))",
        "expected": 7500,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B8</strong>, dynamically locate the column index of <code>\"Revenue\"</code> in header row <strong>$A$1:$F$1</strong> (exact match) inside <code>INDEX($A$2:$F$6, 2, ...)</code> to retrieve Row 2's Revenue.",
        "expectedOutcome": "7,500"
      }
    },
    "problemStatement": "In cell <strong>B8</strong>, dynamically locate the column index of <code>\"Revenue\"</code> in header row <strong>$A$1:$F$1</strong> (exact match) inside <code>INDEX($A$2:$F$6, 2, ...)</code> to retrieve Row 2's Revenue.",
    "expectedOutcome": "7,500"
  },
  {
    "id": "COUNTIF",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "range",
      "criteria"
    ],
    "syntax": "=COUNTIF(range, criteria)",
    "example": "=COUNTIF(A1:A10, \"Resolved\")",
    "explanation": "SLA Compliance Rate: Computes resolution percentage by dividing resolved ticket counts by total tickets.",
    "task": "Enter a formula using <code>COUNTIF</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=COUNTIF(C2:C7, \"Resolved\") / COUNTA(C2:C7)",
    "expected": 0.67,
    "grid": [
      [
        "Ticket ID",
        "Assigned Rep",
        "Status",
        "SLA Resolution Rate"
      ],
      [
        "TCK-101",
        "Ananya Sharma",
        "Resolved",
        ""
      ],
      [
        "TCK-102",
        "Rohan Verma",
        "Pending",
        ""
      ],
      [
        "TCK-103",
        "Priya Nair",
        "Resolved",
        ""
      ],
      [
        "TCK-104",
        "Vikram Das",
        "Resolved",
        ""
      ],
      [
        "TCK-105",
        "Karthik Iyer",
        "Escalated",
        ""
      ],
      [
        "TCK-106",
        "Kavita Rao",
        "Resolved",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of COUNTIF.",
        "task": "Enter a formula using <code>COUNTIF</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=COUNTIF(C2:C7, \"Resolved\") / COUNTA(C2:C7)",
        "expected": 0.67,
        "grid": [
          [
            "Ticket ID",
            "Assigned Rep",
            "Status",
            "SLA Resolution Rate"
          ],
          [
            "TCK-101",
            "Ananya Sharma",
            "Resolved",
            ""
          ],
          [
            "TCK-102",
            "Rohan Verma",
            "Pending",
            ""
          ],
          [
            "TCK-103",
            "Priya Nair",
            "Resolved",
            ""
          ],
          [
            "TCK-104",
            "Vikram Das",
            "Resolved",
            ""
          ],
          [
            "TCK-105",
            "Karthik Iyer",
            "Escalated",
            ""
          ],
          [
            "TCK-106",
            "Kavita Rao",
            "Resolved",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, calculate the SLA Resolution Rate by dividing the count of <code>\"Resolved\"</code> tickets in <strong>C2:C7</strong> by the total ticket count in <strong>C2:C7</strong>.",
        "expectedOutcome": "0.67 (4 of 6 resolved)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "SLA Compliance Rate: Computes resolution percentage by dividing resolved ticket counts by total tickets.",
        "task": "Enter a formula using <code>COUNTIF</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=COUNTIF(C2:C7, \"Resolved\") / COUNTA(C2:C7)",
        "expected": 0.67,
        "grid": [
          [
            "Ticket ID",
            "Assigned Rep",
            "Status",
            "SLA Resolution Rate"
          ],
          [
            "TCK-101",
            "Ananya Sharma",
            "Resolved",
            ""
          ],
          [
            "TCK-102",
            "Rohan Verma",
            "Pending",
            ""
          ],
          [
            "TCK-103",
            "Priya Nair",
            "Resolved",
            ""
          ],
          [
            "TCK-104",
            "Vikram Das",
            "Resolved",
            ""
          ],
          [
            "TCK-105",
            "Karthik Iyer",
            "Escalated",
            ""
          ],
          [
            "TCK-106",
            "Kavita Rao",
            "Resolved",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, calculate the SLA Resolution Rate by dividing the count of <code>\"Resolved\"</code> tickets in <strong>C2:C7</strong> by the total ticket count in <strong>C2:C7</strong>.",
        "expectedOutcome": "0.67 (4 of 6 resolved)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using COUNTIF.",
        "task": "Enter a formula using <code>COUNTIF</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=COUNTIF(C2:C7, \"Resolved\") / COUNTA(C2:C7)",
        "expected": 0.67,
        "grid": [
          [
            "Ticket ID",
            "Assigned Rep",
            "Status",
            "SLA Resolution Rate"
          ],
          [
            "TCK-101",
            "Ananya Sharma",
            "Resolved",
            ""
          ],
          [
            "TCK-102",
            "Rohan Verma",
            "Pending",
            ""
          ],
          [
            "TCK-103",
            "Priya Nair",
            "Resolved",
            ""
          ],
          [
            "TCK-104",
            "Vikram Das",
            "Resolved",
            ""
          ],
          [
            "TCK-105",
            "Karthik Iyer",
            "Escalated",
            ""
          ],
          [
            "TCK-106",
            "Kavita Rao",
            "Resolved",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, calculate the SLA Resolution Rate by dividing the count of <code>\"Resolved\"</code> tickets in <strong>C2:C7</strong> by the total ticket count in <strong>C2:C7</strong>.",
        "expectedOutcome": "0.67 (4 of 6 resolved)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, calculate the SLA Resolution Rate by dividing the count of <code>\"Resolved\"</code> tickets in <strong>C2:C7</strong> by the total ticket count in <strong>C2:C7</strong>.",
    "expectedOutcome": "0.67 (4 of 6 resolved)"
  },
  {
    "id": "COUNTIFS",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "criteria_range1",
      "criteria1",
      "..."
    ],
    "syntax": "=COUNTIFS(criteria_range1, criteria1, ...)",
    "example": "=COUNTIFS(A1:A10, \"South\", B1:B10, \"Paid\")",
    "explanation": "High-Value Paid Deal Counter: Counts orders closed in South region with status Paid and revenue > 5000.",
    "task": "Enter a formula using <code>COUNTIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 5
    },
    "solution": "=COUNTIFS(B2:B6, \"South\", G2:G6, \"Paid\", F2:F6, \">5000\")",
    "expected": 1,
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of COUNTIFS.",
        "task": "Enter a formula using <code>COUNTIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=COUNTIFS(B2:B6, \"South\", G2:G6, \"Paid\", F2:F6, \">5000\")",
        "expected": 1,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, count orders where Region (<strong>B2:B6</strong>) is <code>\"South\"</code>, Status (<strong>G2:G6</strong>) is <code>\"Paid\"</code>, AND Revenue (<strong>F2:F6</strong>) is <code>&gt; 5000</code>.",
        "expectedOutcome": "1"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "High-Value Paid Deal Counter: Counts orders closed in South region with status Paid and revenue > 5000.",
        "task": "Enter a formula using <code>COUNTIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=COUNTIFS(B2:B6, \"South\", G2:G6, \"Paid\", F2:F6, \">5000\")",
        "expected": 1,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, count orders where Region (<strong>B2:B6</strong>) is <code>\"South\"</code>, Status (<strong>G2:G6</strong>) is <code>\"Paid\"</code>, AND Revenue (<strong>F2:F6</strong>) is <code>&gt; 5000</code>.",
        "expectedOutcome": "1"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using COUNTIFS.",
        "task": "Enter a formula using <code>COUNTIFS</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=COUNTIFS(B2:B6, \"South\", G2:G6, \"Paid\", F2:F6, \">5000\")",
        "expected": 1,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, count orders where Region (<strong>B2:B6</strong>) is <code>\"South\"</code>, Status (<strong>G2:G6</strong>) is <code>\"Paid\"</code>, AND Revenue (<strong>F2:F6</strong>) is <code>&gt; 5000</code>.",
        "expectedOutcome": "1"
      }
    },
    "problemStatement": "In cell <strong>F7</strong>, count orders where Region (<strong>B2:B6</strong>) is <code>\"South\"</code>, Status (<strong>G2:G6</strong>) is <code>\"Paid\"</code>, AND Revenue (<strong>F2:F6</strong>) is <code>&gt; 5000</code>.",
    "expectedOutcome": "1"
  },
  {
    "id": "AVERAGEIFS",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "average_range",
      "criteria_range1",
      "criteria1",
      "..."
    ],
    "syntax": "=AVERAGEIFS(average_range, criteria_range1, criteria1, ...)",
    "example": "=AVERAGEIFS(A1:A10, B1:B10, \"Engineering\", C1:C10, \">=3\")",
    "explanation": "Departmental Salary Benchmark: Computes average compensation for Engineering staff with >= 3 years tenure.",
    "task": "Enter a formula using <code>AVERAGEIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 3
    },
    "solution": "=AVERAGEIFS(D2:D6, C2:C6, \"Engineering\", E2:E6, \">=3\")",
    "expected": 100000,
    "grid": [
      [
        "Emp ID",
        "Staff Name",
        "Department",
        "Salary ($)",
        "Tenure (Yrs)"
      ],
      [
        "E-101",
        "Aarav Patel",
        "Engineering",
        95000,
        4
      ],
      [
        "E-102",
        "Divya Rao",
        "Sales",
        72000,
        2
      ],
      [
        "E-103",
        "Karthik Iyer",
        "Marketing",
        68000,
        3
      ],
      [
        "E-104",
        "Sneha Menon",
        "Engineering",
        105000,
        5
      ],
      [
        "E-105",
        "Vikram Das",
        "Engineering",
        85000,
        2
      ],
      [
        "Senior Eng Benchmark",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of AVERAGEIFS.",
        "task": "Enter a formula using <code>AVERAGEIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=AVERAGEIFS(D2:D6, C2:C6, \"Engineering\", E2:E6, \">=3\")",
        "expected": 100000,
        "grid": [
          [
            "Emp ID",
            "Staff Name",
            "Department",
            "Salary ($)",
            "Tenure (Yrs)"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            4
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            2
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            3
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            5
          ],
          [
            "E-105",
            "Vikram Das",
            "Engineering",
            85000,
            2
          ],
          [
            "Senior Eng Benchmark",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, compute the average Salary (<strong>D2:D6</strong>) for staff in Department <code>\"Engineering\"</code> (<strong>C2:C6</strong>) with Tenure (<strong>E2:E6</strong>) <code>&gt;= 3</code> years.",
        "expectedOutcome": "100,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Departmental Salary Benchmark: Computes average compensation for Engineering staff with >= 3 years tenure.",
        "task": "Enter a formula using <code>AVERAGEIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=AVERAGEIFS(D2:D6, C2:C6, \"Engineering\", E2:E6, \">=3\")",
        "expected": 100000,
        "grid": [
          [
            "Emp ID",
            "Staff Name",
            "Department",
            "Salary ($)",
            "Tenure (Yrs)"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            4
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            2
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            3
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            5
          ],
          [
            "E-105",
            "Vikram Das",
            "Engineering",
            85000,
            2
          ],
          [
            "Senior Eng Benchmark",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, compute the average Salary (<strong>D2:D6</strong>) for staff in Department <code>\"Engineering\"</code> (<strong>C2:C6</strong>) with Tenure (<strong>E2:E6</strong>) <code>&gt;= 3</code> years.",
        "expectedOutcome": "100,000"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using AVERAGEIFS.",
        "task": "Enter a formula using <code>AVERAGEIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=AVERAGEIFS(D2:D6, C2:C6, \"Engineering\", E2:E6, \">=3\")",
        "expected": 100000,
        "grid": [
          [
            "Emp ID",
            "Staff Name",
            "Department",
            "Salary ($)",
            "Tenure (Yrs)"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            4
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            2
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            3
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            5
          ],
          [
            "E-105",
            "Vikram Das",
            "Engineering",
            85000,
            2
          ],
          [
            "Senior Eng Benchmark",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, compute the average Salary (<strong>D2:D6</strong>) for staff in Department <code>\"Engineering\"</code> (<strong>C2:C6</strong>) with Tenure (<strong>E2:E6</strong>) <code>&gt;= 3</code> years.",
        "expectedOutcome": "100,000"
      }
    },
    "problemStatement": "In cell <strong>D7</strong>, compute the average Salary (<strong>D2:D6</strong>) for staff in Department <code>\"Engineering\"</code> (<strong>C2:C6</strong>) with Tenure (<strong>E2:E6</strong>) <code>&gt;= 3</code> years.",
    "expectedOutcome": "100,000"
  },
  {
    "id": "MINIFS",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "min_range",
      "criteria_range1",
      "criteria1",
      "..."
    ],
    "syntax": "=MINIFS(min_range, criteria_range1, criteria1, ...)",
    "example": "=MINIFS(A1:A10, B1:B10, \"BlueDart\", C1:C10, \"Metro\")",
    "explanation": "Fastest Delivery by Carrier: Finds minimum transit delivery days for BlueDart in Metro delivery zones.",
    "task": "Enter a formula using <code>MINIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 3
    },
    "solution": "=MINIFS(D2:D6, B2:B6, \"BlueDart\", C2:C6, \"Metro\")",
    "expected": 2,
    "grid": [
      [
        "Tracking ID",
        "Carrier Partner",
        "Delivery Zone",
        "Transit Days"
      ],
      [
        "TRK-101",
        "BlueDart",
        "Metro",
        3
      ],
      [
        "TRK-102",
        "FedEx",
        "Metro",
        2
      ],
      [
        "TRK-103",
        "BlueDart",
        "Non-Metro",
        5
      ],
      [
        "TRK-104",
        "BlueDart",
        "Metro",
        2
      ],
      [
        "TRK-105",
        "FedEx",
        "Non-Metro",
        4
      ],
      [
        "Fastest BlueDart Metro",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MINIFS.",
        "task": "Enter a formula using <code>MINIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=MINIFS(D2:D6, B2:B6, \"BlueDart\", C2:C6, \"Metro\")",
        "expected": 2,
        "grid": [
          [
            "Tracking ID",
            "Carrier Partner",
            "Delivery Zone",
            "Transit Days"
          ],
          [
            "TRK-101",
            "BlueDart",
            "Metro",
            3
          ],
          [
            "TRK-102",
            "FedEx",
            "Metro",
            2
          ],
          [
            "TRK-103",
            "BlueDart",
            "Non-Metro",
            5
          ],
          [
            "TRK-104",
            "BlueDart",
            "Metro",
            2
          ],
          [
            "TRK-105",
            "FedEx",
            "Non-Metro",
            4
          ],
          [
            "Fastest BlueDart Metro",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, find the lowest Transit Days (<strong>D2:D6</strong>) for Carrier Partner <code>\"BlueDart\"</code> (<strong>B2:B6</strong>) in Delivery Zone <code>\"Metro\"</code> (<strong>C2:C6</strong>).",
        "expectedOutcome": "2"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Fastest Delivery by Carrier: Finds minimum transit delivery days for BlueDart in Metro delivery zones.",
        "task": "Enter a formula using <code>MINIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=MINIFS(D2:D6, B2:B6, \"BlueDart\", C2:C6, \"Metro\")",
        "expected": 2,
        "grid": [
          [
            "Tracking ID",
            "Carrier Partner",
            "Delivery Zone",
            "Transit Days"
          ],
          [
            "TRK-101",
            "BlueDart",
            "Metro",
            3
          ],
          [
            "TRK-102",
            "FedEx",
            "Metro",
            2
          ],
          [
            "TRK-103",
            "BlueDart",
            "Non-Metro",
            5
          ],
          [
            "TRK-104",
            "BlueDart",
            "Metro",
            2
          ],
          [
            "TRK-105",
            "FedEx",
            "Non-Metro",
            4
          ],
          [
            "Fastest BlueDart Metro",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, find the lowest Transit Days (<strong>D2:D6</strong>) for Carrier Partner <code>\"BlueDart\"</code> (<strong>B2:B6</strong>) in Delivery Zone <code>\"Metro\"</code> (<strong>C2:C6</strong>).",
        "expectedOutcome": "2"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MINIFS.",
        "task": "Enter a formula using <code>MINIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=MINIFS(D2:D6, B2:B6, \"BlueDart\", C2:C6, \"Metro\")",
        "expected": 2,
        "grid": [
          [
            "Tracking ID",
            "Carrier Partner",
            "Delivery Zone",
            "Transit Days"
          ],
          [
            "TRK-101",
            "BlueDart",
            "Metro",
            3
          ],
          [
            "TRK-102",
            "FedEx",
            "Metro",
            2
          ],
          [
            "TRK-103",
            "BlueDart",
            "Non-Metro",
            5
          ],
          [
            "TRK-104",
            "BlueDart",
            "Metro",
            2
          ],
          [
            "TRK-105",
            "FedEx",
            "Non-Metro",
            4
          ],
          [
            "Fastest BlueDart Metro",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, find the lowest Transit Days (<strong>D2:D6</strong>) for Carrier Partner <code>\"BlueDart\"</code> (<strong>B2:B6</strong>) in Delivery Zone <code>\"Metro\"</code> (<strong>C2:C6</strong>).",
        "expectedOutcome": "2"
      }
    },
    "problemStatement": "In cell <strong>D7</strong>, find the lowest Transit Days (<strong>D2:D6</strong>) for Carrier Partner <code>\"BlueDart\"</code> (<strong>B2:B6</strong>) in Delivery Zone <code>\"Metro\"</code> (<strong>C2:C6</strong>).",
    "expectedOutcome": "2"
  },
  {
    "id": "MAXIFS",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "max_range",
      "criteria_range1",
      "criteria1",
      "..."
    ],
    "syntax": "=MAXIFS(max_range, criteria_range1, criteria1, ...)",
    "example": "=MAXIFS(A1:A10, B1:B10, \"West\", C1:C10, \"Q4\")",
    "explanation": "Peak Regional Deal Size: Discovers the maximum contract value closed in region West during quarter Q4.",
    "task": "Enter a formula using <code>MAXIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 3
    },
    "solution": "=MAXIFS(D2:D6, B2:B6, \"West\", C2:C6, \"Q4\")",
    "expected": 92000,
    "grid": [
      [
        "Deal ID",
        "Sales Region",
        "Quarter",
        "Contract Value ($)"
      ],
      [
        "DL-10",
        "West",
        "Q4",
        75000
      ],
      [
        "DL-20",
        "South",
        "Q4",
        88000
      ],
      [
        "DL-30",
        "West",
        "Q3",
        60000
      ],
      [
        "DL-40",
        "West",
        "Q4",
        92000
      ],
      [
        "DL-50",
        "North",
        "Q4",
        45000
      ],
      [
        "Peak West Q4 Deal",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of MAXIFS.",
        "task": "Enter a formula using <code>MAXIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=MAXIFS(D2:D6, B2:B6, \"West\", C2:C6, \"Q4\")",
        "expected": 92000,
        "grid": [
          [
            "Deal ID",
            "Sales Region",
            "Quarter",
            "Contract Value ($)"
          ],
          [
            "DL-10",
            "West",
            "Q4",
            75000
          ],
          [
            "DL-20",
            "South",
            "Q4",
            88000
          ],
          [
            "DL-30",
            "West",
            "Q3",
            60000
          ],
          [
            "DL-40",
            "West",
            "Q4",
            92000
          ],
          [
            "DL-50",
            "North",
            "Q4",
            45000
          ],
          [
            "Peak West Q4 Deal",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, find the highest Contract Value (<strong>D2:D6</strong>) in Sales Region <code>\"West\"</code> (<strong>B2:B6</strong>) during Quarter <code>\"Q4\"</code> (<strong>C2:C6</strong>).",
        "expectedOutcome": "92,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Peak Regional Deal Size: Discovers the maximum contract value closed in region West during quarter Q4.",
        "task": "Enter a formula using <code>MAXIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=MAXIFS(D2:D6, B2:B6, \"West\", C2:C6, \"Q4\")",
        "expected": 92000,
        "grid": [
          [
            "Deal ID",
            "Sales Region",
            "Quarter",
            "Contract Value ($)"
          ],
          [
            "DL-10",
            "West",
            "Q4",
            75000
          ],
          [
            "DL-20",
            "South",
            "Q4",
            88000
          ],
          [
            "DL-30",
            "West",
            "Q3",
            60000
          ],
          [
            "DL-40",
            "West",
            "Q4",
            92000
          ],
          [
            "DL-50",
            "North",
            "Q4",
            45000
          ],
          [
            "Peak West Q4 Deal",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, find the highest Contract Value (<strong>D2:D6</strong>) in Sales Region <code>\"West\"</code> (<strong>B2:B6</strong>) during Quarter <code>\"Q4\"</code> (<strong>C2:C6</strong>).",
        "expectedOutcome": "92,000"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using MAXIFS.",
        "task": "Enter a formula using <code>MAXIFS</code> in cell <strong>D7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 3
        },
        "solution": "=MAXIFS(D2:D6, B2:B6, \"West\", C2:C6, \"Q4\")",
        "expected": 92000,
        "grid": [
          [
            "Deal ID",
            "Sales Region",
            "Quarter",
            "Contract Value ($)"
          ],
          [
            "DL-10",
            "West",
            "Q4",
            75000
          ],
          [
            "DL-20",
            "South",
            "Q4",
            88000
          ],
          [
            "DL-30",
            "West",
            "Q3",
            60000
          ],
          [
            "DL-40",
            "West",
            "Q4",
            92000
          ],
          [
            "DL-50",
            "North",
            "Q4",
            45000
          ],
          [
            "Peak West Q4 Deal",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D7</strong>, find the highest Contract Value (<strong>D2:D6</strong>) in Sales Region <code>\"West\"</code> (<strong>B2:B6</strong>) during Quarter <code>\"Q4\"</code> (<strong>C2:C6</strong>).",
        "expectedOutcome": "92,000"
      }
    },
    "problemStatement": "In cell <strong>D7</strong>, find the highest Contract Value (<strong>D2:D6</strong>) in Sales Region <code>\"West\"</code> (<strong>B2:B6</strong>) during Quarter <code>\"Q4\"</code> (<strong>C2:C6</strong>).",
    "expectedOutcome": "92,000"
  },
  {
    "id": "SMALL",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "array",
      "k"
    ],
    "syntax": "=SMALL(array, k)",
    "example": "=SMALL(A1:A10, 2)",
    "explanation": "Bottom-2 Latency Average: Computes the average of the 1st and 2nd fastest server latency pings.",
    "task": "Enter a formula using <code>SMALL</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "solution": "=AVERAGE(SMALL(B2:B6, 1), SMALL(B2:B6, 2))",
    "expected": 22.5,
    "grid": [
      [
        "Server Node",
        "Latency Ping (ms)",
        "Top 2 Fastest Ping Average"
      ],
      [
        "Node-US-East",
        28,
        ""
      ],
      [
        "Node-US-West",
        20,
        ""
      ],
      [
        "Node-EU-Central",
        45,
        ""
      ],
      [
        "Node-AP-South",
        25,
        ""
      ],
      [
        "Node-AP-East",
        60,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of SMALL.",
        "task": "Enter a formula using <code>SMALL</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=AVERAGE(SMALL(B2:B6, 1), SMALL(B2:B6, 2))",
        "expected": 22.5,
        "grid": [
          [
            "Server Node",
            "Latency Ping (ms)",
            "Top 2 Fastest Ping Average"
          ],
          [
            "Node-US-East",
            28,
            ""
          ],
          [
            "Node-US-West",
            20,
            ""
          ],
          [
            "Node-EU-Central",
            45,
            ""
          ],
          [
            "Node-AP-South",
            25,
            ""
          ],
          [
            "Node-AP-East",
            60,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the average of the 1st and 2nd lowest Latency Ping values in <strong>B2:B6</strong>.",
        "expectedOutcome": "22.5"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Bottom-2 Latency Average: Computes the average of the 1st and 2nd fastest server latency pings.",
        "task": "Enter a formula using <code>SMALL</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=AVERAGE(SMALL(B2:B6, 1), SMALL(B2:B6, 2))",
        "expected": 22.5,
        "grid": [
          [
            "Server Node",
            "Latency Ping (ms)",
            "Top 2 Fastest Ping Average"
          ],
          [
            "Node-US-East",
            28,
            ""
          ],
          [
            "Node-US-West",
            20,
            ""
          ],
          [
            "Node-EU-Central",
            45,
            ""
          ],
          [
            "Node-AP-South",
            25,
            ""
          ],
          [
            "Node-AP-East",
            60,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the average of the 1st and 2nd lowest Latency Ping values in <strong>B2:B6</strong>.",
        "expectedOutcome": "22.5"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using SMALL.",
        "task": "Enter a formula using <code>SMALL</code> in cell <strong>C2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "solution": "=AVERAGE(SMALL(B2:B6, 1), SMALL(B2:B6, 2))",
        "expected": 22.5,
        "grid": [
          [
            "Server Node",
            "Latency Ping (ms)",
            "Top 2 Fastest Ping Average"
          ],
          [
            "Node-US-East",
            28,
            ""
          ],
          [
            "Node-US-West",
            20,
            ""
          ],
          [
            "Node-EU-Central",
            45,
            ""
          ],
          [
            "Node-AP-South",
            25,
            ""
          ],
          [
            "Node-AP-East",
            60,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, calculate the average of the 1st and 2nd lowest Latency Ping values in <strong>B2:B6</strong>.",
        "expectedOutcome": "22.5"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, calculate the average of the 1st and 2nd lowest Latency Ping values in <strong>B2:B6</strong>.",
    "expectedOutcome": "22.5"
  },
  {
    "id": "LARGE",
    "tier": "Mid",
    "category": "Statistical",
    "params": [
      "array",
      "k"
    ],
    "syntax": "=LARGE(array, k)",
    "example": "=LARGE(A1:A10, 2)",
    "explanation": "Top-3 Sales Leaderboard Sum: Sums the 1st, 2nd, and 3rd highest deals in the pipeline.",
    "task": "Enter a formula using <code>LARGE</code> in cell <strong>C7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 2
    },
    "solution": "=LARGE(B2:B6, 1) + LARGE(B2:B6, 2) + LARGE(B2:B6, 3)",
    "expected": 275000,
    "grid": [
      [
        "Enterprise Account",
        "Deal Value ($)",
        "Top 3 Sum"
      ],
      [
        "Alpha Bank Corp",
        95000,
        ""
      ],
      [
        "Beta Health Labs",
        70000,
        ""
      ],
      [
        "Gamma Telecom",
        105000,
        ""
      ],
      [
        "Delta Logistics",
        45000,
        ""
      ],
      [
        "Epsilon Cloud Services",
        75000,
        ""
      ],
      [
        "Top-3 Leaderboard Total",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of LARGE.",
        "task": "Enter a formula using <code>LARGE</code> in cell <strong>C7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 2
        },
        "solution": "=LARGE(B2:B6, 1) + LARGE(B2:B6, 2) + LARGE(B2:B6, 3)",
        "expected": 275000,
        "grid": [
          [
            "Enterprise Account",
            "Deal Value ($)",
            "Top 3 Sum"
          ],
          [
            "Alpha Bank Corp",
            95000,
            ""
          ],
          [
            "Beta Health Labs",
            70000,
            ""
          ],
          [
            "Gamma Telecom",
            105000,
            ""
          ],
          [
            "Delta Logistics",
            45000,
            ""
          ],
          [
            "Epsilon Cloud Services",
            75000,
            ""
          ],
          [
            "Top-3 Leaderboard Total",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C7</strong>, sum the top 3 largest Deal Values (1st, 2nd, and 3rd) in <strong>B2:B6</strong>.",
        "expectedOutcome": "275,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Top-3 Sales Leaderboard Sum: Sums the 1st, 2nd, and 3rd highest deals in the pipeline.",
        "task": "Enter a formula using <code>LARGE</code> in cell <strong>C7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 2
        },
        "solution": "=LARGE(B2:B6, 1) + LARGE(B2:B6, 2) + LARGE(B2:B6, 3)",
        "expected": 275000,
        "grid": [
          [
            "Enterprise Account",
            "Deal Value ($)",
            "Top 3 Sum"
          ],
          [
            "Alpha Bank Corp",
            95000,
            ""
          ],
          [
            "Beta Health Labs",
            70000,
            ""
          ],
          [
            "Gamma Telecom",
            105000,
            ""
          ],
          [
            "Delta Logistics",
            45000,
            ""
          ],
          [
            "Epsilon Cloud Services",
            75000,
            ""
          ],
          [
            "Top-3 Leaderboard Total",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C7</strong>, sum the top 3 largest Deal Values (1st, 2nd, and 3rd) in <strong>B2:B6</strong>.",
        "expectedOutcome": "275,000"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using LARGE.",
        "task": "Enter a formula using <code>LARGE</code> in cell <strong>C7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 2
        },
        "solution": "=LARGE(B2:B6, 1) + LARGE(B2:B6, 2) + LARGE(B2:B6, 3)",
        "expected": 275000,
        "grid": [
          [
            "Enterprise Account",
            "Deal Value ($)",
            "Top 3 Sum"
          ],
          [
            "Alpha Bank Corp",
            95000,
            ""
          ],
          [
            "Beta Health Labs",
            70000,
            ""
          ],
          [
            "Gamma Telecom",
            105000,
            ""
          ],
          [
            "Delta Logistics",
            45000,
            ""
          ],
          [
            "Epsilon Cloud Services",
            75000,
            ""
          ],
          [
            "Top-3 Leaderboard Total",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C7</strong>, sum the top 3 largest Deal Values (1st, 2nd, and 3rd) in <strong>B2:B6</strong>.",
        "expectedOutcome": "275,000"
      }
    },
    "problemStatement": "In cell <strong>C7</strong>, sum the top 3 largest Deal Values (1st, 2nd, and 3rd) in <strong>B2:B6</strong>.",
    "expectedOutcome": "275,000"
  },
  {
    "id": "SUMPRODUCT",
    "tier": "Advanced",
    "category": "Math & Others",
    "params": [
      "array1",
      "[array2]",
      "..."
    ],
    "syntax": "=SUMPRODUCT(array1, [array2], ...)",
    "example": "=SUMPRODUCT(A1:A5, B1:B5)",
    "explanation": "Weighted Invoice Valuation: Calculates total discounted revenue (Units * Price * DiscountFactor) without helper columns.",
    "task": "Enter a formula using <code>SUMPRODUCT</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 6,
      "col": 5
    },
    "solution": "=SUMPRODUCT(C2:C6, D2:D6, E2:E6)",
    "expected": 23775,
    "grid": [
      [
        "Order ID",
        "Product",
        "Units",
        "Unit Price",
        "Net Factor (1-Disc)",
        "Valuation"
      ],
      [
        "ORD-01",
        "Cloud Storage",
        10,
        200,
        0.9,
        ""
      ],
      [
        "ORD-02",
        "Compute Engine",
        25,
        300,
        0.95,
        ""
      ],
      [
        "ORD-03",
        "Database Server",
        15,
        400,
        0.85,
        ""
      ],
      [
        "ORD-04",
        "Firewall Appliance",
        30,
        250,
        0.9,
        ""
      ],
      [
        "ORD-05",
        "Load Balancer",
        20,
        150,
        1,
        ""
      ],
      [
        "Total Weighted Net",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of SUMPRODUCT.",
        "task": "Enter a formula using <code>SUMPRODUCT</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMPRODUCT(C2:C6, D2:D6, E2:E6)",
        "expected": 23775,
        "grid": [
          [
            "Order ID",
            "Product",
            "Units",
            "Unit Price",
            "Net Factor (1-Disc)",
            "Valuation"
          ],
          [
            "ORD-01",
            "Cloud Storage",
            10,
            200,
            0.9,
            ""
          ],
          [
            "ORD-02",
            "Compute Engine",
            25,
            300,
            0.95,
            ""
          ],
          [
            "ORD-03",
            "Database Server",
            15,
            400,
            0.85,
            ""
          ],
          [
            "ORD-04",
            "Firewall Appliance",
            30,
            250,
            0.9,
            ""
          ],
          [
            "ORD-05",
            "Load Balancer",
            20,
            150,
            1,
            ""
          ],
          [
            "Total Weighted Net",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, calculate total discounted valuation across all 5 orders by multiplying Units (<strong>C2:C6</strong>), Unit Price (<strong>D2:D6</strong>), and Net Factor (<strong>E2:E6</strong>) without helper columns.",
        "expectedOutcome": "23,775"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Weighted Invoice Valuation: Calculates total discounted revenue (Units * Price * DiscountFactor) without helper columns.",
        "task": "Enter a formula using <code>SUMPRODUCT</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMPRODUCT(C2:C6, D2:D6, E2:E6)",
        "expected": 23775,
        "grid": [
          [
            "Order ID",
            "Product",
            "Units",
            "Unit Price",
            "Net Factor (1-Disc)",
            "Valuation"
          ],
          [
            "ORD-01",
            "Cloud Storage",
            10,
            200,
            0.9,
            ""
          ],
          [
            "ORD-02",
            "Compute Engine",
            25,
            300,
            0.95,
            ""
          ],
          [
            "ORD-03",
            "Database Server",
            15,
            400,
            0.85,
            ""
          ],
          [
            "ORD-04",
            "Firewall Appliance",
            30,
            250,
            0.9,
            ""
          ],
          [
            "ORD-05",
            "Load Balancer",
            20,
            150,
            1,
            ""
          ],
          [
            "Total Weighted Net",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, calculate total discounted valuation across all 5 orders by multiplying Units (<strong>C2:C6</strong>), Unit Price (<strong>D2:D6</strong>), and Net Factor (<strong>E2:E6</strong>) without helper columns.",
        "expectedOutcome": "23,775"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using SUMPRODUCT.",
        "task": "Enter a formula using <code>SUMPRODUCT</code> in cell <strong>F7</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 6,
          "col": 5
        },
        "solution": "=SUMPRODUCT(C2:C6, D2:D6, E2:E6)",
        "expected": 23775,
        "grid": [
          [
            "Order ID",
            "Product",
            "Units",
            "Unit Price",
            "Net Factor (1-Disc)",
            "Valuation"
          ],
          [
            "ORD-01",
            "Cloud Storage",
            10,
            200,
            0.9,
            ""
          ],
          [
            "ORD-02",
            "Compute Engine",
            25,
            300,
            0.95,
            ""
          ],
          [
            "ORD-03",
            "Database Server",
            15,
            400,
            0.85,
            ""
          ],
          [
            "ORD-04",
            "Firewall Appliance",
            30,
            250,
            0.9,
            ""
          ],
          [
            "ORD-05",
            "Load Balancer",
            20,
            150,
            1,
            ""
          ],
          [
            "Total Weighted Net",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>F7</strong>, calculate total discounted valuation across all 5 orders by multiplying Units (<strong>C2:C6</strong>), Unit Price (<strong>D2:D6</strong>), and Net Factor (<strong>E2:E6</strong>) without helper columns.",
        "expectedOutcome": "23,775"
      }
    },
    "problemStatement": "In cell <strong>F7</strong>, calculate total discounted valuation across all 5 orders by multiplying Units (<strong>C2:C6</strong>), Unit Price (<strong>D2:D6</strong>), and Net Factor (<strong>E2:E6</strong>) without helper columns.",
    "expectedOutcome": "23,775"
  },
  {
    "id": "OFFSET",
    "tier": "Advanced",
    "category": "Math & Others",
    "params": [
      "reference",
      "rows",
      "cols",
      "[height]",
      "[width]"
    ],
    "syntax": "=OFFSET(reference, rows, cols, [height], [width])",
    "example": "=OFFSET(A1, 1, 1, 3, 1)",
    "explanation": "Rolling 3-Month Moving Average: Averages the latest 3 recorded months dynamically from an anchor cell.",
    "task": "Enter a formula using <code>OFFSET</code> in cell <strong>E2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 4
    },
    "solution": "=AVERAGE(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))",
    "expected": 22000,
    "grid": [
      [
        "Month",
        "Sales Revenue",
        "",
        "Metric",
        "Value"
      ],
      [
        "Jan",
        12000,
        "",
        "Rolling 3M Avg",
        ""
      ],
      [
        "Feb",
        15000,
        "",
        "",
        ""
      ],
      [
        "Mar",
        18000,
        "",
        "",
        ""
      ],
      [
        "Apr",
        20000,
        "",
        "",
        ""
      ],
      [
        "May",
        22000,
        "",
        "",
        ""
      ],
      [
        "Jun",
        24000,
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of OFFSET.",
        "task": "Enter a formula using <code>OFFSET</code> in cell <strong>E2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 4
        },
        "solution": "=AVERAGE(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))",
        "expected": 22000,
        "grid": [
          [
            "Month",
            "Sales Revenue",
            "",
            "Metric",
            "Value"
          ],
          [
            "Jan",
            12000,
            "",
            "Rolling 3M Avg",
            ""
          ],
          [
            "Feb",
            15000,
            "",
            "",
            ""
          ],
          [
            "Mar",
            18000,
            "",
            "",
            ""
          ],
          [
            "Apr",
            20000,
            "",
            "",
            ""
          ],
          [
            "May",
            22000,
            "",
            "",
            ""
          ],
          [
            "Jun",
            24000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>E2</strong>, calculate the rolling 3-month average of the latest 3 recorded months (Apr–Jun) in <strong>B2:B7</strong> using <code>AVERAGE</code>, <code>OFFSET</code> (anchored at <strong>B1</strong>), and <code>COUNTA</code>.",
        "expectedOutcome": "22,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Rolling 3-Month Moving Average: Averages the latest 3 recorded months dynamically from an anchor cell.",
        "task": "Enter a formula using <code>OFFSET</code> in cell <strong>E2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 4
        },
        "solution": "=AVERAGE(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))",
        "expected": 22000,
        "grid": [
          [
            "Month",
            "Sales Revenue",
            "",
            "Metric",
            "Value"
          ],
          [
            "Jan",
            12000,
            "",
            "Rolling 3M Avg",
            ""
          ],
          [
            "Feb",
            15000,
            "",
            "",
            ""
          ],
          [
            "Mar",
            18000,
            "",
            "",
            ""
          ],
          [
            "Apr",
            20000,
            "",
            "",
            ""
          ],
          [
            "May",
            22000,
            "",
            "",
            ""
          ],
          [
            "Jun",
            24000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>E2</strong>, calculate the rolling 3-month average of the latest 3 recorded months (Apr–Jun) in <strong>B2:B7</strong> using <code>AVERAGE</code>, <code>OFFSET</code> (anchored at <strong>B1</strong>), and <code>COUNTA</code>.",
        "expectedOutcome": "22,000"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using OFFSET.",
        "task": "Enter a formula using <code>OFFSET</code> in cell <strong>E2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 4
        },
        "solution": "=AVERAGE(OFFSET(B1, COUNTA(B2:B7)-2, 0, 3, 1))",
        "expected": 22000,
        "grid": [
          [
            "Month",
            "Sales Revenue",
            "",
            "Metric",
            "Value"
          ],
          [
            "Jan",
            12000,
            "",
            "Rolling 3M Avg",
            ""
          ],
          [
            "Feb",
            15000,
            "",
            "",
            ""
          ],
          [
            "Mar",
            18000,
            "",
            "",
            ""
          ],
          [
            "Apr",
            20000,
            "",
            "",
            ""
          ],
          [
            "May",
            22000,
            "",
            "",
            ""
          ],
          [
            "Jun",
            24000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>E2</strong>, calculate the rolling 3-month average of the latest 3 recorded months (Apr–Jun) in <strong>B2:B7</strong> using <code>AVERAGE</code>, <code>OFFSET</code> (anchored at <strong>B1</strong>), and <code>COUNTA</code>.",
        "expectedOutcome": "22,000"
      }
    },
    "problemStatement": "In cell <strong>E2</strong>, calculate the rolling 3-month average of the latest 3 recorded months (Apr–Jun) in <strong>B2:B7</strong> using <code>AVERAGE</code>, <code>OFFSET</code> (anchored at <strong>B1</strong>), and <code>COUNTA</code>.",
    "expectedOutcome": "22,000"
  },
  {
    "id": "INDIRECT",
    "tier": "Advanced",
    "category": "Math & Others",
    "params": [
      "ref_text",
      "[a1]"
    ],
    "syntax": "=INDIRECT(ref_text, [a1])",
    "example": "=INDIRECT(A1)",
    "explanation": "Dynamic Range Sum Selector: Sums a cell range specified as text in a configuration cell.",
    "task": "Enter a formula using <code>INDIRECT</code> in cell <strong>B3</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 2,
      "col": 1
    },
    "solution": "=SUM(INDIRECT(B2))",
    "expected": 26000,
    "grid": [
      [
        "Metric Selector",
        "Target Range Text",
        "",
        "Order ID",
        "Units",
        "Revenue"
      ],
      [
        "Choose Range:",
        "F2:F6",
        "",
        "ORD-01",
        10,
        2000
      ],
      [
        "Dynamic Total:",
        "",
        "",
        "ORD-02",
        25,
        7500
      ],
      [
        "",
        "",
        "",
        "ORD-03",
        15,
        6000
      ],
      [
        "",
        "",
        "",
        "ORD-04",
        30,
        7500
      ],
      [
        "",
        "",
        "",
        "ORD-05",
        20,
        3000
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct reference resolution from a cell address stored as text.",
        "task": "Enter a formula using <code>INDIRECT</code> in cell <strong>B3</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 2,
          "col": 1
        },
        "solution": "=INDIRECT(B2)",
        "expected": 2000,
        "grid": [
          [
            "Target Cell Text",
            "Pointer Cell",
            "",
            "Order ID",
            "Units",
            "Revenue"
          ],
          [
            "Target Coordinate:",
            "F2",
            "",
            "ORD-01",
            10,
            2000
          ],
          [
            "Resolved Value:",
            "",
            "",
            "ORD-02",
            25,
            7500
          ]
        ],
        "problemStatement": "In cell <strong>B3</strong>, dynamically retrieve the value from the cell coordinate stored as text in <strong>B2</strong> (<code>\"F2\"</code>).",
        "expectedOutcome": "2,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Range Sum Selector: Sum a range whose text address is chosen dynamically.",
        "task": "Enter a formula using <code>INDIRECT</code> in cell <strong>B3</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 2,
          "col": 1
        },
        "solution": "=SUM(INDIRECT(B2))",
        "expected": 26000,
        "grid": [
          [
            "Metric Selector",
            "Target Range Text",
            "",
            "Order ID",
            "Units",
            "Revenue"
          ],
          [
            "Choose Range:",
            "F2:F6",
            "",
            "ORD-01",
            10,
            2000
          ],
          [
            "Dynamic Total:",
            "",
            "",
            "ORD-02",
            25,
            7500
          ],
          [
            "",
            "",
            "",
            "ORD-03",
            15,
            6000
          ],
          [
            "",
            "",
            "",
            "ORD-04",
            30,
            7500
          ],
          [
            "",
            "",
            "",
            "ORD-05",
            20,
            3000
          ]
        ],
        "problemStatement": "In cell <strong>B3</strong>, sum the dynamic cell range stored as text in <strong>B2</strong> (<code>\"F2:F6\"</code>).",
        "expectedOutcome": "26,000"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Dynamic Pointer Resolution: Combine INDIRECT, ADDRESS, and MATCH to retrieve values dynamically.",
        "task": "Enter a formula using <code>INDIRECT</code> in cell <strong>D8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 3
        },
        "solution": "=INDIRECT(ADDRESS(MATCH(\"ORD-03\", A1:A6, 0), 6))",
        "expected": 6000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D8</strong>, locate order <code>\"ORD-03\"</code> in <strong>A1:A6</strong> using <code>MATCH</code>, construct its Revenue cell address in column <strong>6</strong> via <code>ADDRESS</code>, and dereference it with <code>INDIRECT</code>.",
        "expectedOutcome": "6,000"
      }
    },
    "problemStatement": "In cell <strong>B3</strong>, sum the dynamic cell range stored as text in <strong>B2</strong> (<code>\"F2:F6\"</code>).",
    "expectedOutcome": "26,000"
  },
  {
    "id": "TEXTSPLIT",
    "tier": "Advanced",
    "category": "Text",
    "params": [
      "text",
      "col_delimiter",
      "[row_delimiter]",
      "[ignore_empty]",
      "[match_mode]",
      "[pad_with]"
    ],
    "syntax": "=TEXTSPLIT(text, col_delimiter, [row_delimiter], ...)",
    "example": "=TEXTSPLIT(A1, \"|\")",
    "explanation": "CSV Payload Parser: Splits pipe-delimited database payloads into separate Order, City, and Amount columns.",
    "task": "Enter a formula using <code>TEXTSPLIT</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "solution": "=TEXTSPLIT(A2, \"|\")",
    "expected": "ORD-901",
    "grid": [
      [
        "Raw Payload Stream",
        "Order ID",
        "Delivery Hub",
        "Extended Revenue"
      ],
      [
        "ORD-901|Chennai|24500",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TEXTSPLIT.",
        "task": "Enter a formula using <code>TEXTSPLIT</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=TEXTSPLIT(A2, \"|\")",
        "expected": "ORD-901",
        "grid": [
          [
            "Raw Payload Stream",
            "Order ID",
            "Delivery Hub",
            "Extended Revenue"
          ],
          [
            "ORD-901|Chennai|24500",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, split the pipe-delimited stream in <strong>A2</strong> (delimiter <code>\"|\"</code>) across separate columns.",
        "expectedOutcome": "Spills ORD-901 | Chennai | 24500 starting at B2"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "CSV Payload Parser: Splits pipe-delimited database payloads into separate Order, City, and Amount columns.",
        "task": "Enter a formula using <code>TEXTSPLIT</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=TEXTSPLIT(A2, \"|\")",
        "expected": "ORD-901",
        "grid": [
          [
            "Raw Payload Stream",
            "Order ID",
            "Delivery Hub",
            "Extended Revenue"
          ],
          [
            "ORD-901|Chennai|24500",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, split the pipe-delimited stream in <strong>A2</strong> (delimiter <code>\"|\"</code>) across separate columns.",
        "expectedOutcome": "Spills ORD-901 | Chennai | 24500 starting at B2"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TEXTSPLIT.",
        "task": "Enter a formula using <code>TEXTSPLIT</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=TEXTSPLIT(A2, \"|\")",
        "expected": "ORD-901",
        "grid": [
          [
            "Raw Payload Stream",
            "Order ID",
            "Delivery Hub",
            "Extended Revenue"
          ],
          [
            "ORD-901|Chennai|24500",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, split the pipe-delimited stream in <strong>A2</strong> (delimiter <code>\"|\"</code>) across separate columns.",
        "expectedOutcome": "Spills ORD-901 | Chennai | 24500 starting at B2"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, split the pipe-delimited stream in <strong>A2</strong> (delimiter <code>\"|\"</code>) across separate columns.",
    "expectedOutcome": "Spills ORD-901 | Chennai | 24500 starting at B2"
  },
  {
    "id": "XLOOKUP",
    "tier": "Advanced",
    "category": "Lookups",
    "params": [
      "lookup_value",
      "lookup_array",
      "return_array",
      "[if_not_found]",
      "[match_mode]",
      "[search_mode]"
    ],
    "syntax": "=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], ...)",
    "example": "=XLOOKUP(A1, B:B, C:C, \"Not Found\")",
    "explanation": "Reverse-Column ID Lookup: Looks up an Employee Name (right column) to return their Staff ID (left column) with fallback.",
    "task": "Enter a formula using <code>XLOOKUP</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 6
    },
    "solution": "=XLOOKUP(F2, $B$2:$B$6, $A$2:$A$6, \"Not Found\")",
    "expected": "E-104",
    "grid": [
      [
        "Emp ID",
        "Name",
        "Department",
        "Salary",
        "",
        "Search Name",
        "Result ID"
      ],
      [
        "E-101",
        "Aarav Patel",
        "Engineering",
        95000,
        "",
        "Sneha Menon",
        ""
      ],
      [
        "E-102",
        "Divya Rao",
        "Sales",
        72000,
        "",
        "Aarav Patel",
        ""
      ],
      [
        "E-103",
        "Karthik Iyer",
        "Marketing",
        68000,
        "",
        "Divya Rao",
        ""
      ],
      [
        "E-104",
        "Sneha Menon",
        "Engineering",
        105000,
        "",
        "",
        ""
      ],
      [
        "E-105",
        "Vikram Das",
        "Sales",
        80000,
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Modern flexible lookup to match Employee Name and return Employee ID.",
        "task": "Enter a formula using <code>XLOOKUP</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 6
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 6,
          "cMax": 6
        },
        "solution": "=XLOOKUP(F2, $B$2:$B$6, $A$2:$A$6)",
        "expected": "E-104",
        "expectedList": [
          "E-104",
          "E-101",
          "E-102"
        ],
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary",
            "",
            "Search Name",
            "Result ID"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            "",
            "Sneha Menon",
            ""
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            "",
            "Aarav Patel",
            ""
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            "",
            "Divya Rao",
            ""
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            "",
            "",
            ""
          ],
          [
            "E-105",
            "Vikram Das",
            "Sales",
            80000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>G2</strong>, look up Search Name (<strong>F2</strong>) in <strong>$B$2:$B$6</strong> and return the matching Emp ID from <strong>$A$2:$A$6</strong>, then drag down through <strong>G4</strong>.",
        "expectedOutcome": "E-104 (G2:G4 → E-104, E-101, E-102)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Reverse-Column ID Lookup with Fallback: Returns friendly missing message when match fails.",
        "task": "Enter a formula using <code>XLOOKUP</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 6
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 6,
          "cMax": 6
        },
        "solution": "=XLOOKUP(F2, $B$2:$B$6, $A$2:$A$6, \"Not Found\")",
        "expected": "E-104",
        "expectedList": [
          "E-104",
          "E-101",
          "E-102"
        ],
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary",
            "",
            "Search Name",
            "Result ID"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            "",
            "Sneha Menon",
            ""
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            "",
            "Aarav Patel",
            ""
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            "",
            "Divya Rao",
            ""
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            "",
            "",
            ""
          ],
          [
            "E-105",
            "Vikram Das",
            "Sales",
            80000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>G2</strong>, look up Search Name (<strong>F2</strong>) in <strong>$B$2:$B$6</strong> to return Emp ID from <strong>$A$2:$A$6</strong>, specifying <code>\"Not Found\"</code> if no match exists, then drag down through <strong>G4</strong>.",
        "expectedOutcome": "E-104 (G2:G4 → E-104, E-101, E-102)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Sanitized Reverse Lookup: Clean messy whitespace with TRIM before matching to ensure zero match failures.",
        "task": "Enter a formula using <code>XLOOKUP</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 6
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 6,
          "cMax": 6
        },
        "solution": "=XLOOKUP(TRIM(F2), $B$2:$B$6, $C$2:$C$6, \"Unassigned\")",
        "expected": "Engineering",
        "expectedList": [
          "Engineering",
          "Engineering",
          "Sales"
        ],
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary",
            "",
            "Search Name (Untrimmed)",
            "Department"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            "",
            "  Sneha Menon  ",
            ""
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            "",
            "Aarav Patel ",
            ""
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            "",
            " Divya Rao",
            ""
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            "",
            "",
            ""
          ],
          [
            "E-105",
            "Vikram Das",
            "Sales",
            80000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>G2</strong>, trim extra whitespace from Search Name (<strong>F2</strong>), match it against <strong>$B$2:$B$6</strong>, and return Department from <strong>$C$2:$C$6</strong> with <code>\"Unassigned\"</code> fallback, then drag down through <strong>G4</strong>.",
        "expectedOutcome": "Engineering (G2:G4 → Engineering, Engineering, Sales)"
      }
    },
    "problemStatement": "In cell <strong>G2</strong>, look up Search Name (<strong>F2</strong>) in <strong>$B$2:$B$6</strong> to return Emp ID from <strong>$A$2:$A$6</strong>, specifying <code>\"Not Found\"</code> if no match exists, then drag down through <strong>G4</strong>.",
    "expectedOutcome": "E-104 (G2:G4 → E-104, E-101, E-102)"
  },
  {
    "id": "INDEX",
    "tier": "Advanced",
    "category": "Lookups",
    "params": [
      "array",
      "row_num",
      "[column_num]"
    ],
    "syntax": "=INDEX(array, row_num, [column_num])",
    "example": "=INDEX(A1:C10, 2, 3)",
    "explanation": "Two-Way Matrix Pricing Lookup: Combines INDEX with two MATCH functions to intersect Product row and Region column.",
    "task": "Enter a formula using <code>INDEX</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 9
    },
    "solution": "=INDEX($B$2:$E$6, MATCH(H2, $A$2:$A$6, 0), MATCH(I2, $B$1:$E$1, 0))",
    "expected": 420,
    "grid": [
      [
        "Product Rate Card",
        "North",
        "South",
        "West",
        "East",
        "",
        "",
        "Target Product",
        "Target Region",
        "Resolved Price"
      ],
      [
        "Cloud Storage",
        180,
        200,
        190,
        210,
        "",
        "",
        "Database Cluster",
        "West",
        ""
      ],
      [
        "Compute Instance",
        280,
        300,
        290,
        310,
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "Database Cluster",
        390,
        410,
        420,
        430,
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "Firewall Appliance",
        240,
        250,
        260,
        270,
        "",
        "",
        "",
        "",
        ""
      ],
      [
        "Load Balancer",
        140,
        150,
        145,
        155,
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Basic positional array extraction fetching the 2nd employee department.",
        "task": "Enter a formula using <code>INDEX</code> in cell <strong>E2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 4
        },
        "solution": "=INDEX($C$2:$C$6, 2)",
        "expected": "Sales",
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "",
            "2nd Department"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            "",
            ""
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            "",
            ""
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            "",
            ""
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            "",
            ""
          ],
          [
            "E-105",
            "Vikram Das",
            "Sales",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>E2</strong>, extract the <strong>2nd</strong> department listed in <strong>$C$2:$C$6</strong>.",
        "expectedOutcome": "Sales"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Classic INDEX & MATCH combo: Intersect row position dynamically.",
        "task": "Enter a formula using <code>INDEX</code> in cell <strong>G2</strong>, drag the fill handle down to <strong>G4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 6
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 6,
          "cMax": 6
        },
        "solution": "=INDEX($C$2:$C$6, MATCH(F2, $A$2:$A$6, 0))",
        "expected": "Engineering",
        "expectedList": [
          "Engineering",
          "Engineering",
          "Sales"
        ],
        "grid": [
          [
            "Emp ID",
            "Name",
            "Department",
            "Salary",
            "",
            "Lookup ID",
            "Department"
          ],
          [
            "E-101",
            "Aarav Patel",
            "Engineering",
            95000,
            "",
            "E-104",
            ""
          ],
          [
            "E-102",
            "Divya Rao",
            "Sales",
            72000,
            "",
            "E-101",
            ""
          ],
          [
            "E-103",
            "Karthik Iyer",
            "Marketing",
            68000,
            "",
            "E-102",
            ""
          ],
          [
            "E-104",
            "Sneha Menon",
            "Engineering",
            105000,
            "",
            "",
            ""
          ],
          [
            "E-105",
            "Vikram Das",
            "Sales",
            80000,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>G2</strong>, retrieve the Department from <strong>$C$2:$C$6</strong> for the Lookup ID in <strong>F2</strong> matched against <strong>$A$2:$A$6</strong> (exact match), then drag down through <strong>G4</strong>.",
        "expectedOutcome": "Engineering (G2:G4 → Engineering, Engineering, Sales)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Two-Way Matrix Pricing Lookup: Combine INDEX with two MATCH calls for Product row and Region column.",
        "task": "Enter a formula using <code>INDEX</code> in cell <strong>J2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 9
        },
        "solution": "=INDEX($B$2:$E$6, MATCH(H2, $A$2:$A$6, 0), MATCH(I2, $B$1:$E$1, 0))",
        "expected": 420,
        "grid": [
          [
            "Product Rate Card",
            "North",
            "South",
            "West",
            "East",
            "",
            "",
            "Target Product",
            "Target Region",
            "Resolved Price"
          ],
          [
            "Cloud Storage",
            180,
            200,
            190,
            210,
            "",
            "",
            "Database Cluster",
            "West",
            ""
          ],
          [
            "Compute Instance",
            280,
            300,
            290,
            310,
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Database Cluster",
            390,
            410,
            420,
            430,
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Firewall Appliance",
            240,
            250,
            260,
            270,
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Load Balancer",
            140,
            150,
            145,
            155,
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>J2</strong>, perform a two-way lookup in matrix <strong>$B$2:$E$6</strong> intersecting Target Product (<strong>H2</strong> in <strong>$A$2:$A$6</strong>) and Target Region (<strong>I2</strong> in <strong>$B$1:$E$1</strong>).",
        "expectedOutcome": "420"
      }
    },
    "problemStatement": "In cell <strong>G2</strong>, retrieve the Department from <strong>$C$2:$C$6</strong> for the Lookup ID in <strong>F2</strong> matched against <strong>$A$2:$A$6</strong> (exact match), then drag down through <strong>G4</strong>.",
    "expectedOutcome": "Engineering (G2:G4 → Engineering, Engineering, Sales)"
  },
  {
    "id": "FILTER",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array",
      "include",
      "[if_empty]"
    ],
    "syntax": "=FILTER(array, include, [if_empty])",
    "example": "=FILTER(A1:C10, D1:D10>=5000, \"No Matches\")",
    "explanation": "Live Dashboard Search & Filter: Filters multi-column datasets by boolean criteria (Revenue >= 6000).",
    "task": "Enter a formula using <code>FILTER</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 8,
      "col": 0
    },
    "solution": "=FILTER(A2:C6, F2:F6>=6000)",
    "expected": "ORD-02",
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct single-condition dynamic array filtering for high-value orders.",
        "task": "Enter a formula using <code>FILTER</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=FILTER(A2:C6, F2:F6>=6000)",
        "expected": "ORD-02",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, dynamically filter order rows from <strong>A2:C6</strong> where Revenue (<strong>F2:F6</strong>) is <code>&gt;= 6000</code>.",
        "expectedOutcome": "Spills 3 rows starting at A9 (top-left: ORD-02)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Safe Empty Filtering: Provides graceful fallback text if no records meet threshold.",
        "task": "Enter a formula using <code>FILTER</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=FILTER(A2:C6, F2:F6>=6000, \"No Matches\")",
        "expected": "ORD-02",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, dynamically filter order rows from <strong>A2:C6</strong> where Revenue (<strong>F2:F6</strong>) is <code>&gt;= 6000</code>, returning <code>\"No Matches\"</code> if empty.",
        "expectedOutcome": "Spills 3 rows starting at A9 (top-left: ORD-02)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-Condition Array Filter: Multiplies boolean criteria (Status is Paid AND Revenue >= 6000).",
        "task": "Enter a formula using <code>FILTER</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=FILTER(A2:F6, (G2:G6=\"Paid\")*(F2:F6>=6000), \"No Matches\")",
        "expected": "ORD-02",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, dynamically filter order records in <strong>A2:F6</strong> where Status (<strong>G2:G6</strong>) is <code>\"Paid\"</code> AND Revenue (<strong>F2:F6</strong>) is <code>&gt;= 6000</code>, with <code>\"No Matches\"</code> fallback.",
        "expectedOutcome": "Spills 2 rows starting at A9 (top-left: ORD-02)"
      }
    },
    "problemStatement": "In cell <strong>A9</strong>, dynamically filter order rows from <strong>A2:C6</strong> where Revenue (<strong>F2:F6</strong>) is <code>&gt;= 6000</code>, returning <code>\"No Matches\"</code> if empty.",
    "expectedOutcome": "Spills 3 rows starting at A9 (top-left: ORD-02)"
  },
  {
    "id": "HSTACK",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array1",
      "[array2]",
      "..."
    ],
    "syntax": "=HSTACK(array1, [array2], ...)",
    "example": "=HSTACK(A1:A5, C1:C5)",
    "explanation": "Executive Summary Table Builder: Combines disparate columns (Order ID + Revenue) side-by-side into one report.",
    "task": "Enter a formula using <code>HSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=HSTACK(A2:A4, F2:F4)",
    "expected": "ORD-01",
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Executive Summary Table (HSTACK)",
        "",
        "Revenue"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        "",
        "",
        2000
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        "",
        "",
        7500
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        "",
        "",
        6000
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of HSTACK.",
        "task": "Enter a formula using <code>HSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=HSTACK(A2:A4, F2:F4)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Executive Summary Table (HSTACK)",
            "",
            "Revenue"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            "",
            "",
            2000
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            "",
            "",
            7500
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            "",
            "",
            6000
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, horizontally combine Order ID (<strong>A2:A4</strong>) and Revenue (<strong>F2:F4</strong>) side-by-side into a single summary table.",
        "expectedOutcome": "Spills 3×2 table at D2 (top-left: ORD-01)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Executive Summary Table Builder: Combines disparate columns (Order ID + Revenue) side-by-side into one report.",
        "task": "Enter a formula using <code>HSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=HSTACK(A2:A4, F2:F4)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Executive Summary Table (HSTACK)",
            "",
            "Revenue"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            "",
            "",
            2000
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            "",
            "",
            7500
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            "",
            "",
            6000
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, horizontally combine Order ID (<strong>A2:A4</strong>) and Revenue (<strong>F2:F4</strong>) side-by-side into a single summary table.",
        "expectedOutcome": "Spills 3×2 table at D2 (top-left: ORD-01)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using HSTACK.",
        "task": "Enter a formula using <code>HSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=HSTACK(A2:A4, F2:F4)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Executive Summary Table (HSTACK)",
            "",
            "Revenue"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            "",
            "",
            2000
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            "",
            "",
            7500
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            "",
            "",
            6000
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, horizontally combine Order ID (<strong>A2:A4</strong>) and Revenue (<strong>F2:F4</strong>) side-by-side into a single summary table.",
        "expectedOutcome": "Spills 3×2 table at D2 (top-left: ORD-01)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, horizontally combine Order ID (<strong>A2:A4</strong>) and Revenue (<strong>F2:F4</strong>) side-by-side into a single summary table.",
    "expectedOutcome": "Spills 3×2 table at D2 (top-left: ORD-01)"
  },
  {
    "id": "VSTACK",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array1",
      "[array2]",
      "..."
    ],
    "syntax": "=VSTACK(array1, [array2], ...)",
    "example": "=VSTACK(A1:B3, A5:B7)",
    "explanation": "Multi-Region Table Consolidation: Appends regional ledger blocks vertically into a consolidated ledger.",
    "task": "Enter a formula using <code>VSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=VSTACK(A2:B3, A5:B6)",
    "expected": "ORD-01",
    "grid": [
      [
        "North Region Block",
        "Revenue",
        "",
        "Consolidated Ledger (VSTACK)",
        ""
      ],
      [
        "ORD-01",
        2000,
        "",
        "",
        ""
      ],
      [
        "ORD-02",
        7500,
        "",
        "",
        ""
      ],
      [
        "South Region Block",
        "Revenue",
        "",
        "",
        ""
      ],
      [
        "ORD-03",
        6000,
        "",
        "",
        ""
      ],
      [
        "ORD-04",
        7500,
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of VSTACK.",
        "task": "Enter a formula using <code>VSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=VSTACK(A2:B3, A5:B6)",
        "expected": "ORD-01",
        "grid": [
          [
            "North Region Block",
            "Revenue",
            "",
            "Consolidated Ledger (VSTACK)",
            ""
          ],
          [
            "ORD-01",
            2000,
            "",
            "",
            ""
          ],
          [
            "ORD-02",
            7500,
            "",
            "",
            ""
          ],
          [
            "South Region Block",
            "Revenue",
            "",
            "",
            ""
          ],
          [
            "ORD-03",
            6000,
            "",
            "",
            ""
          ],
          [
            "ORD-04",
            7500,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, vertically stack North Region Block (<strong>A2:B3</strong>) followed by South Region Block (<strong>A5:B6</strong>) into a consolidated ledger.",
        "expectedOutcome": "Spills 4×2 table at D2 (top-left: ORD-01)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Multi-Region Table Consolidation: Appends regional ledger blocks vertically into a consolidated ledger.",
        "task": "Enter a formula using <code>VSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=VSTACK(A2:B3, A5:B6)",
        "expected": "ORD-01",
        "grid": [
          [
            "North Region Block",
            "Revenue",
            "",
            "Consolidated Ledger (VSTACK)",
            ""
          ],
          [
            "ORD-01",
            2000,
            "",
            "",
            ""
          ],
          [
            "ORD-02",
            7500,
            "",
            "",
            ""
          ],
          [
            "South Region Block",
            "Revenue",
            "",
            "",
            ""
          ],
          [
            "ORD-03",
            6000,
            "",
            "",
            ""
          ],
          [
            "ORD-04",
            7500,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, vertically stack North Region Block (<strong>A2:B3</strong>) followed by South Region Block (<strong>A5:B6</strong>) into a consolidated ledger.",
        "expectedOutcome": "Spills 4×2 table at D2 (top-left: ORD-01)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using VSTACK.",
        "task": "Enter a formula using <code>VSTACK</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=VSTACK(A2:B3, A5:B6)",
        "expected": "ORD-01",
        "grid": [
          [
            "North Region Block",
            "Revenue",
            "",
            "Consolidated Ledger (VSTACK)",
            ""
          ],
          [
            "ORD-01",
            2000,
            "",
            "",
            ""
          ],
          [
            "ORD-02",
            7500,
            "",
            "",
            ""
          ],
          [
            "South Region Block",
            "Revenue",
            "",
            "",
            ""
          ],
          [
            "ORD-03",
            6000,
            "",
            "",
            ""
          ],
          [
            "ORD-04",
            7500,
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, vertically stack North Region Block (<strong>A2:B3</strong>) followed by South Region Block (<strong>A5:B6</strong>) into a consolidated ledger.",
        "expectedOutcome": "Spills 4×2 table at D2 (top-left: ORD-01)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, vertically stack North Region Block (<strong>A2:B3</strong>) followed by South Region Block (<strong>A5:B6</strong>) into a consolidated ledger.",
    "expectedOutcome": "Spills 4×2 table at D2 (top-left: ORD-01)"
  },
  {
    "id": "RANDARRAY",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "[rows]",
      "[columns]",
      "[min]",
      "[max]",
      "[whole_number]"
    ],
    "syntax": "=RANDARRAY([rows], [columns], [min], [max], [whole_number])",
    "example": "=RANDARRAY(5, 3, 50, 200, TRUE)",
    "explanation": "Monte Carlo Demand Simulator: Spills an integer matrix of simulated daily customer demand.",
    "task": "Enter a formula using <code>RANDARRAY</code> in cell <strong>A2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 0
    },
    "solution": "=RANDARRAY(3, 2, 50, 200, TRUE)",
    "expectedType": "number",
    "grid": [
      [
        "Simulated Demand Matrix",
        ""
      ],
      [
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of RANDARRAY.",
        "task": "Enter a formula using <code>RANDARRAY</code> in cell <strong>A2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 0
        },
        "solution": "=RANDARRAY(3, 2, 50, 200, TRUE)",
        "expectedType": "number",
        "grid": [
          [
            "Simulated Demand Matrix",
            ""
          ],
          [
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A2</strong>, generate a <strong>3-row by 2-column</strong> dynamic array of random whole integers between <strong>50</strong> and <strong>200</strong>.",
        "expectedOutcome": "Spills 3×2 matrix of integers (50–200)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Monte Carlo Demand Simulator: Spills an integer matrix of simulated daily customer demand.",
        "task": "Enter a formula using <code>RANDARRAY</code> in cell <strong>A2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 0
        },
        "solution": "=RANDARRAY(3, 2, 50, 200, TRUE)",
        "expectedType": "number",
        "grid": [
          [
            "Simulated Demand Matrix",
            ""
          ],
          [
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A2</strong>, generate a <strong>3-row by 2-column</strong> dynamic array of random whole integers between <strong>50</strong> and <strong>200</strong>.",
        "expectedOutcome": "Spills 3×2 matrix of integers (50–200)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using RANDARRAY.",
        "task": "Enter a formula using <code>RANDARRAY</code> in cell <strong>A2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 0
        },
        "solution": "=RANDARRAY(3, 2, 50, 200, TRUE)",
        "expectedType": "number",
        "grid": [
          [
            "Simulated Demand Matrix",
            ""
          ],
          [
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A2</strong>, generate a <strong>3-row by 2-column</strong> dynamic array of random whole integers between <strong>50</strong> and <strong>200</strong>.",
        "expectedOutcome": "Spills 3×2 matrix of integers (50–200)"
      }
    },
    "problemStatement": "In cell <strong>A2</strong>, generate a <strong>3-row by 2-column</strong> dynamic array of random whole integers between <strong>50</strong> and <strong>200</strong>.",
    "expectedOutcome": "Spills 3×2 matrix of integers (50–200)"
  },
  {
    "id": "TOCOLS",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array",
      "[ignore]",
      "[scan_by_column]"
    ],
    "syntax": "=TOCOLS(array, [ignore], [scan_by_column])",
    "example": "=TOCOLS(A1:B3)",
    "explanation": "2D Roster Flattener: Flattens a 2D matrix of shift schedules or regional categories into a single column.",
    "task": "Enter a formula using <code>TOCOLS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=TOCOLS(A2:B4)",
    "expected": "Cloud",
    "grid": [
      [
        "Tier 1 Services",
        "Tier 2 Services",
        "",
        "Flattened Single Column (TOCOLS)"
      ],
      [
        "Cloud",
        "Security",
        "",
        ""
      ],
      [
        "Hardware",
        "DevOps",
        "",
        ""
      ],
      [
        "Networking",
        "Database",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TOCOLS.",
        "task": "Enter a formula using <code>TOCOLS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TOCOLS(A2:B4)",
        "expected": "Cloud",
        "grid": [
          [
            "Tier 1 Services",
            "Tier 2 Services",
            "",
            "Flattened Single Column (TOCOLS)"
          ],
          [
            "Cloud",
            "Security",
            "",
            ""
          ],
          [
            "Hardware",
            "DevOps",
            "",
            ""
          ],
          [
            "Networking",
            "Database",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, flatten the 2D service table in <strong>A2:B4</strong> into a single vertical column.",
        "expectedOutcome": "Spills 6 items vertically at D2 (top-left: Cloud)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "2D Roster Flattener: Flattens a 2D matrix of shift schedules or regional categories into a single column.",
        "task": "Enter a formula using <code>TOCOLS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TOCOLS(A2:B4)",
        "expected": "Cloud",
        "grid": [
          [
            "Tier 1 Services",
            "Tier 2 Services",
            "",
            "Flattened Single Column (TOCOLS)"
          ],
          [
            "Cloud",
            "Security",
            "",
            ""
          ],
          [
            "Hardware",
            "DevOps",
            "",
            ""
          ],
          [
            "Networking",
            "Database",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, flatten the 2D service table in <strong>A2:B4</strong> into a single vertical column.",
        "expectedOutcome": "Spills 6 items vertically at D2 (top-left: Cloud)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TOCOLS.",
        "task": "Enter a formula using <code>TOCOLS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TOCOLS(A2:B4)",
        "expected": "Cloud",
        "grid": [
          [
            "Tier 1 Services",
            "Tier 2 Services",
            "",
            "Flattened Single Column (TOCOLS)"
          ],
          [
            "Cloud",
            "Security",
            "",
            ""
          ],
          [
            "Hardware",
            "DevOps",
            "",
            ""
          ],
          [
            "Networking",
            "Database",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, flatten the 2D service table in <strong>A2:B4</strong> into a single vertical column.",
        "expectedOutcome": "Spills 6 items vertically at D2 (top-left: Cloud)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, flatten the 2D service table in <strong>A2:B4</strong> into a single vertical column.",
    "expectedOutcome": "Spills 6 items vertically at D2 (top-left: Cloud)"
  },
  {
    "id": "TOROWS",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array",
      "[ignore]",
      "[scan_by_column]"
    ],
    "syntax": "=TOROWS(array, [ignore], [scan_by_column])",
    "example": "=TOROWS(A1:B3)",
    "explanation": "Horizontal Tag Header Generator: Transforms a multi-column category table into a single horizontal banner row.",
    "task": "Enter a formula using <code>TOROWS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=TOROWS(A2:B4)",
    "expected": "Q1 Sales",
    "grid": [
      [
        "Segment A",
        "Segment B",
        "",
        "Flattened Row Banner (TOROWS)"
      ],
      [
        "Q1 Sales",
        "Q2 Sales",
        "",
        ""
      ],
      [
        "Q3 Sales",
        "Q4 Sales",
        "",
        ""
      ],
      [
        "Renewals",
        "Expansions",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TOROWS.",
        "task": "Enter a formula using <code>TOROWS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TOROWS(A2:B4)",
        "expected": "Q1 Sales",
        "grid": [
          [
            "Segment A",
            "Segment B",
            "",
            "Flattened Row Banner (TOROWS)"
          ],
          [
            "Q1 Sales",
            "Q2 Sales",
            "",
            ""
          ],
          [
            "Q3 Sales",
            "Q4 Sales",
            "",
            ""
          ],
          [
            "Renewals",
            "Expansions",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, flatten the 2D segment table in <strong>A2:B4</strong> into a single horizontal banner row.",
        "expectedOutcome": "Spills 6 items horizontally at D2 (top-left: Q1 Sales)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Horizontal Tag Header Generator: Transforms a multi-column category table into a single horizontal banner row.",
        "task": "Enter a formula using <code>TOROWS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TOROWS(A2:B4)",
        "expected": "Q1 Sales",
        "grid": [
          [
            "Segment A",
            "Segment B",
            "",
            "Flattened Row Banner (TOROWS)"
          ],
          [
            "Q1 Sales",
            "Q2 Sales",
            "",
            ""
          ],
          [
            "Q3 Sales",
            "Q4 Sales",
            "",
            ""
          ],
          [
            "Renewals",
            "Expansions",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, flatten the 2D segment table in <strong>A2:B4</strong> into a single horizontal banner row.",
        "expectedOutcome": "Spills 6 items horizontally at D2 (top-left: Q1 Sales)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TOROWS.",
        "task": "Enter a formula using <code>TOROWS</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TOROWS(A2:B4)",
        "expected": "Q1 Sales",
        "grid": [
          [
            "Segment A",
            "Segment B",
            "",
            "Flattened Row Banner (TOROWS)"
          ],
          [
            "Q1 Sales",
            "Q2 Sales",
            "",
            ""
          ],
          [
            "Q3 Sales",
            "Q4 Sales",
            "",
            ""
          ],
          [
            "Renewals",
            "Expansions",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, flatten the 2D segment table in <strong>A2:B4</strong> into a single horizontal banner row.",
        "expectedOutcome": "Spills 6 items horizontally at D2 (top-left: Q1 Sales)"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, flatten the 2D segment table in <strong>A2:B4</strong> into a single horizontal banner row.",
    "expectedOutcome": "Spills 6 items horizontally at D2 (top-left: Q1 Sales)"
  },
  {
    "id": "ARRAYTOTEXT",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array",
      "[format]"
    ],
    "syntax": "=ARRAYTOTEXT(array, [format])",
    "example": "=ARRAYTOTEXT(A1:A5)",
    "explanation": "Audit Trail Serializer: Serializes an array of filtered high-value orders into a single summary audit string.",
    "task": "Enter a formula using <code>ARRAYTOTEXT</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=ARRAYTOTEXT(B2:B6)",
    "expected": "North, South, South, West, North",
    "grid": [
      [
        "Order ID",
        "Region",
        "Revenue",
        "Serialized Audit String"
      ],
      [
        "ORD-01",
        "North",
        2000,
        ""
      ],
      [
        "ORD-02",
        "South",
        7500,
        ""
      ],
      [
        "ORD-03",
        "South",
        6000,
        ""
      ],
      [
        "ORD-04",
        "West",
        7500,
        ""
      ],
      [
        "ORD-05",
        "North",
        3000,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ARRAYTOTEXT.",
        "task": "Enter a formula using <code>ARRAYTOTEXT</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=ARRAYTOTEXT(B2:B6)",
        "expected": "North, South, South, West, North",
        "grid": [
          [
            "Order ID",
            "Region",
            "Revenue",
            "Serialized Audit String"
          ],
          [
            "ORD-01",
            "North",
            2000,
            ""
          ],
          [
            "ORD-02",
            "South",
            7500,
            ""
          ],
          [
            "ORD-03",
            "South",
            6000,
            ""
          ],
          [
            "ORD-04",
            "West",
            7500,
            ""
          ],
          [
            "ORD-05",
            "North",
            3000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, serialize the Region range <strong>B2:B6</strong> into a single comma-separated text string.",
        "expectedOutcome": "North, South, South, West, North"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Audit Trail Serializer: Serializes an array of filtered high-value orders into a single summary audit string.",
        "task": "Enter a formula using <code>ARRAYTOTEXT</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=ARRAYTOTEXT(B2:B6)",
        "expected": "North, South, South, West, North",
        "grid": [
          [
            "Order ID",
            "Region",
            "Revenue",
            "Serialized Audit String"
          ],
          [
            "ORD-01",
            "North",
            2000,
            ""
          ],
          [
            "ORD-02",
            "South",
            7500,
            ""
          ],
          [
            "ORD-03",
            "South",
            6000,
            ""
          ],
          [
            "ORD-04",
            "West",
            7500,
            ""
          ],
          [
            "ORD-05",
            "North",
            3000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, serialize the Region range <strong>B2:B6</strong> into a single comma-separated text string.",
        "expectedOutcome": "North, South, South, West, North"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ARRAYTOTEXT.",
        "task": "Enter a formula using <code>ARRAYTOTEXT</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=ARRAYTOTEXT(B2:B6)",
        "expected": "North, South, South, West, North",
        "grid": [
          [
            "Order ID",
            "Region",
            "Revenue",
            "Serialized Audit String"
          ],
          [
            "ORD-01",
            "North",
            2000,
            ""
          ],
          [
            "ORD-02",
            "South",
            7500,
            ""
          ],
          [
            "ORD-03",
            "South",
            6000,
            ""
          ],
          [
            "ORD-04",
            "West",
            7500,
            ""
          ],
          [
            "ORD-05",
            "North",
            3000,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, serialize the Region range <strong>B2:B6</strong> into a single comma-separated text string.",
        "expectedOutcome": "North, South, South, West, North"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, serialize the Region range <strong>B2:B6</strong> into a single comma-separated text string.",
    "expectedOutcome": "North, South, South, West, North"
  },
  {
    "id": "CHOOSE",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "index_num",
      "value1",
      "[value2]",
      "..."
    ],
    "syntax": "=CHOOSE(index_num, value1, [value2], ...)",
    "example": "=CHOOSE(A1, \"Base\", \"Bull\", \"Bear\")",
    "explanation": "Dynamic Scenario Model Switcher: Selects growth projections in financial models based on a scenario index.",
    "task": "Enter a formula using <code>CHOOSE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 2
    },
    "fillRange": {
      "rMin": 1,
      "rMax": 3,
      "cMin": 2,
      "cMax": 2
    },
    "solution": "=A2 * (1 + CHOOSE(B2, 0.08, 0.18, -0.04))",
    "expected": 108000,
    "expectedList": [
      108000,
      236000,
      144000
    ],
    "grid": [
      [
        "Base Revenue ($)",
        "Scenario Index (1=Base, 2=Bull, 3=Bear)",
        "Projected Forecast Revenue"
      ],
      [
        100000,
        1,
        ""
      ],
      [
        200000,
        2,
        ""
      ],
      [
        150000,
        3,
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CHOOSE.",
        "task": "Enter a formula using <code>CHOOSE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=A2 * (1 + CHOOSE(B2, 0.08, 0.18, -0.04))",
        "expected": 108000,
        "expectedList": [
          108000,
          236000,
          144000
        ],
        "grid": [
          [
            "Base Revenue ($)",
            "Scenario Index (1=Base, 2=Bull, 3=Bear)",
            "Projected Forecast Revenue"
          ],
          [
            100000,
            1,
            ""
          ],
          [
            200000,
            2,
            ""
          ],
          [
            150000,
            3,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, project revenue by multiplying Base Revenue (<strong>A2</strong>) by <code>1 + rate</code> selected from Scenario Index (<strong>B2</strong>: <code>1 = 0.08</code>, <code>2 = 0.18</code>, <code>3 = -0.04</code>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "108,000 (C2:C4 → 108,000, 236,000, 144,000)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Scenario Model Switcher: Selects growth projections in financial models based on a scenario index.",
        "task": "Enter a formula using <code>CHOOSE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=A2 * (1 + CHOOSE(B2, 0.08, 0.18, -0.04))",
        "expected": 108000,
        "expectedList": [
          108000,
          236000,
          144000
        ],
        "grid": [
          [
            "Base Revenue ($)",
            "Scenario Index (1=Base, 2=Bull, 3=Bear)",
            "Projected Forecast Revenue"
          ],
          [
            100000,
            1,
            ""
          ],
          [
            200000,
            2,
            ""
          ],
          [
            150000,
            3,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, project revenue by multiplying Base Revenue (<strong>A2</strong>) by <code>1 + rate</code> selected from Scenario Index (<strong>B2</strong>: <code>1 = 0.08</code>, <code>2 = 0.18</code>, <code>3 = -0.04</code>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "108,000 (C2:C4 → 108,000, 236,000, 144,000)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CHOOSE.",
        "task": "Enter a formula using <code>CHOOSE</code> in cell <strong>C2</strong>, drag the fill handle down to <strong>C4</strong>, and click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 2
        },
        "fillRange": {
          "rMin": 1,
          "rMax": 3,
          "cMin": 2,
          "cMax": 2
        },
        "solution": "=A2 * (1 + CHOOSE(B2, 0.08, 0.18, -0.04))",
        "expected": 108000,
        "expectedList": [
          108000,
          236000,
          144000
        ],
        "grid": [
          [
            "Base Revenue ($)",
            "Scenario Index (1=Base, 2=Bull, 3=Bear)",
            "Projected Forecast Revenue"
          ],
          [
            100000,
            1,
            ""
          ],
          [
            200000,
            2,
            ""
          ],
          [
            150000,
            3,
            ""
          ]
        ],
        "problemStatement": "In cell <strong>C2</strong>, project revenue by multiplying Base Revenue (<strong>A2</strong>) by <code>1 + rate</code> selected from Scenario Index (<strong>B2</strong>: <code>1 = 0.08</code>, <code>2 = 0.18</code>, <code>3 = -0.04</code>), then drag down through <strong>C4</strong>.",
        "expectedOutcome": "108,000 (C2:C4 → 108,000, 236,000, 144,000)"
      }
    },
    "problemStatement": "In cell <strong>C2</strong>, project revenue by multiplying Base Revenue (<strong>A2</strong>) by <code>1 + rate</code> selected from Scenario Index (<strong>B2</strong>: <code>1 = 0.08</code>, <code>2 = 0.18</code>, <code>3 = -0.04</code>), then drag down through <strong>C4</strong>.",
    "expectedOutcome": "108,000 (C2:C4 → 108,000, 236,000, 144,000)"
  },
  {
    "id": "CHOOSECOLS",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array",
      "col_num1",
      "[col_num2]",
      "..."
    ],
    "syntax": "=CHOOSECOLS(array, col_num1, [col_num2], ...)",
    "example": "=CHOOSECOLS(A1:F10, 1, 6)",
    "explanation": "Client-Facing Export View: Extracts specified columns (e.g. Order ID 1, Region 2, Revenue 6) from a table.",
    "task": "Enter a formula using <code>CHOOSECOLS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 8,
      "col": 0
    },
    "solution": "=CHOOSECOLS(A2:F6, 1, 6)",
    "expected": "ORD-01",
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CHOOSECOLS.",
        "task": "Enter a formula using <code>CHOOSECOLS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=CHOOSECOLS(A2:F6, 1, 6)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, extract Column <strong>1</strong> (Order ID) and Column <strong>6</strong> (Revenue) from table <strong>A2:F6</strong>.",
        "expectedOutcome": "Spills 5×2 table at A9 (top-left: ORD-01)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Client-Facing Export View: Extracts specified columns (e.g. Order ID 1, Region 2, Revenue 6) from a table.",
        "task": "Enter a formula using <code>CHOOSECOLS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=CHOOSECOLS(A2:F6, 1, 6)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, extract Column <strong>1</strong> (Order ID) and Column <strong>6</strong> (Revenue) from table <strong>A2:F6</strong>.",
        "expectedOutcome": "Spills 5×2 table at A9 (top-left: ORD-01)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CHOOSECOLS.",
        "task": "Enter a formula using <code>CHOOSECOLS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=CHOOSECOLS(A2:F6, 1, 6)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, extract Column <strong>1</strong> (Order ID) and Column <strong>6</strong> (Revenue) from table <strong>A2:F6</strong>.",
        "expectedOutcome": "Spills 5×2 table at A9 (top-left: ORD-01)"
      }
    },
    "problemStatement": "In cell <strong>A9</strong>, extract Column <strong>1</strong> (Order ID) and Column <strong>6</strong> (Revenue) from table <strong>A2:F6</strong>.",
    "expectedOutcome": "Spills 5×2 table at A9 (top-left: ORD-01)"
  },
  {
    "id": "CHOOSEROWS",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array",
      "row_num1",
      "[row_num2]",
      "..."
    ],
    "syntax": "=CHOOSEROWS(array, row_num1, [row_num2], ...)",
    "example": "=CHOOSEROWS(A1:F10, 1, -1)",
    "explanation": "First & Last Record Snapshot: Extracts the first row and last row (-1) from a table to review boundaries.",
    "task": "Enter a formula using <code>CHOOSEROWS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 8,
      "col": 0
    },
    "solution": "=CHOOSEROWS(A2:C6, 1, 5)",
    "expected": "ORD-01",
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CHOOSEROWS.",
        "task": "Enter a formula using <code>CHOOSEROWS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=CHOOSEROWS(A2:C6, 1, 5)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, extract Row <strong>1</strong> and Row <strong>5</strong> from table <strong>A2:C6</strong>.",
        "expectedOutcome": "Spills 2×3 table at A9 (top-left: ORD-01)"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "First & Last Record Snapshot: Extracts the first row and last row (-1) from a table to review boundaries.",
        "task": "Enter a formula using <code>CHOOSEROWS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=CHOOSEROWS(A2:C6, 1, 5)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, extract Row <strong>1</strong> and Row <strong>5</strong> from table <strong>A2:C6</strong>.",
        "expectedOutcome": "Spills 2×3 table at A9 (top-left: ORD-01)"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CHOOSEROWS.",
        "task": "Enter a formula using <code>CHOOSEROWS</code> in cell <strong>A9</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 8,
          "col": 0
        },
        "solution": "=CHOOSEROWS(A2:C6, 1, 5)",
        "expected": "ORD-01",
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>A9</strong>, extract Row <strong>1</strong> and Row <strong>5</strong> from table <strong>A2:C6</strong>.",
        "expectedOutcome": "Spills 2×3 table at A9 (top-left: ORD-01)"
      }
    },
    "problemStatement": "In cell <strong>A9</strong>, extract Row <strong>1</strong> and Row <strong>5</strong> from table <strong>A2:C6</strong>.",
    "expectedOutcome": "Spills 2×3 table at A9 (top-left: ORD-01)"
  },
  {
    "id": "TRANSPOSE",
    "tier": "Advanced",
    "category": "Array",
    "params": [
      "array"
    ],
    "syntax": "=TRANSPOSE(array)",
    "example": "=TRANSPOSE(A1:A5)",
    "explanation": "Cross-Tab Report Orientation: Flips vertical KPI performance metrics into a horizontal columnar presentation.",
    "task": "Enter a formula using <code>TRANSPOSE</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 3
    },
    "solution": "=TRANSPOSE(A2:A4)",
    "expected": "ORD-01",
    "grid": [
      [
        "Vertical Ledger Codes",
        "",
        "",
        "Transposed Horizontal Header Block (TRANSPOSE)"
      ],
      [
        "ORD-01",
        "",
        "",
        ""
      ],
      [
        "ORD-02",
        "",
        "",
        ""
      ],
      [
        "ORD-03",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of TRANSPOSE.",
        "task": "Enter a formula using <code>TRANSPOSE</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TRANSPOSE(A2:A4)",
        "expected": "ORD-01",
        "grid": [
          [
            "Vertical Ledger Codes",
            "",
            "",
            "Transposed Horizontal Header Block (TRANSPOSE)"
          ],
          [
            "ORD-01",
            "",
            "",
            ""
          ],
          [
            "ORD-02",
            "",
            "",
            ""
          ],
          [
            "ORD-03",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, rotate the vertical range <strong>A2:A4</strong> into a horizontal row.",
        "expectedOutcome": "Spills ORD-01, ORD-02, ORD-03 across D2:F2"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Cross-Tab Report Orientation: Flips vertical KPI performance metrics into a horizontal columnar presentation.",
        "task": "Enter a formula using <code>TRANSPOSE</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TRANSPOSE(A2:A4)",
        "expected": "ORD-01",
        "grid": [
          [
            "Vertical Ledger Codes",
            "",
            "",
            "Transposed Horizontal Header Block (TRANSPOSE)"
          ],
          [
            "ORD-01",
            "",
            "",
            ""
          ],
          [
            "ORD-02",
            "",
            "",
            ""
          ],
          [
            "ORD-03",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, rotate the vertical range <strong>A2:A4</strong> into a horizontal row.",
        "expectedOutcome": "Spills ORD-01, ORD-02, ORD-03 across D2:F2"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using TRANSPOSE.",
        "task": "Enter a formula using <code>TRANSPOSE</code> in cell <strong>D2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 3
        },
        "solution": "=TRANSPOSE(A2:A4)",
        "expected": "ORD-01",
        "grid": [
          [
            "Vertical Ledger Codes",
            "",
            "",
            "Transposed Horizontal Header Block (TRANSPOSE)"
          ],
          [
            "ORD-01",
            "",
            "",
            ""
          ],
          [
            "ORD-02",
            "",
            "",
            ""
          ],
          [
            "ORD-03",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D2</strong>, rotate the vertical range <strong>A2:A4</strong> into a horizontal row.",
        "expectedOutcome": "Spills ORD-01, ORD-02, ORD-03 across D2:F2"
      }
    },
    "problemStatement": "In cell <strong>D2</strong>, rotate the vertical range <strong>A2:A4</strong> into a horizontal row.",
    "expectedOutcome": "Spills ORD-01, ORD-02, ORD-03 across D2:F2"
  },
  {
    "id": "ADDRESS",
    "tier": "Advanced",
    "category": "Information",
    "params": [
      "row_num",
      "column_num",
      "[abs_num]",
      "[a1]",
      "[sheet_text]"
    ],
    "syntax": "=ADDRESS(row_num, column_num, [abs_num], ...)",
    "example": "=ADDRESS(2, 4)",
    "explanation": "Dynamic Cell Pointer for INDIRECT: Builds cell coordinates dynamically from MATCH lookups to retrieve values.",
    "task": "Enter a formula using <code>ADDRESS</code> in cell <strong>D8</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 7,
      "col": 3
    },
    "solution": "=INDIRECT(ADDRESS(MATCH(\"ORD-03\", A1:A6, 0), 6))",
    "expected": 6000,
    "grid": [
      [
        "Order ID",
        "Region",
        "Category",
        "Units",
        "Unit Price",
        "Revenue",
        "Status",
        "Notes"
      ],
      [
        "ORD-01",
        "North",
        "Cloud",
        10,
        200,
        2000,
        "Paid",
        "Standard"
      ],
      [
        "ORD-02",
        "South",
        "Cloud",
        25,
        300,
        7500,
        "Paid",
        "Priority"
      ],
      [
        "ORD-03",
        "South",
        "Hardware",
        15,
        400,
        6000,
        "Pending",
        "Follow-up"
      ],
      [
        "ORD-04",
        "West",
        "Cloud",
        30,
        250,
        7500,
        "Paid",
        "VIP"
      ],
      [
        "ORD-05",
        "North",
        "Hardware",
        20,
        150,
        3000,
        "Cancelled",
        "Refund"
      ],
      [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of ADDRESS.",
        "task": "Enter a formula using <code>ADDRESS</code> in cell <strong>D8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 3
        },
        "solution": "=INDIRECT(ADDRESS(MATCH(\"ORD-03\", A1:A6, 0), 6))",
        "expected": 6000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D8</strong>, find the row of <code>\"ORD-03\"</code> in <strong>A1:A6</strong> using <code>MATCH</code>, construct its Revenue address in column <strong>6</strong> with <code>ADDRESS</code>, and retrieve its value via <code>INDIRECT</code>.",
        "expectedOutcome": "6,000"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Cell Pointer for INDIRECT: Builds cell coordinates dynamically from MATCH lookups to retrieve values.",
        "task": "Enter a formula using <code>ADDRESS</code> in cell <strong>D8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 3
        },
        "solution": "=INDIRECT(ADDRESS(MATCH(\"ORD-03\", A1:A6, 0), 6))",
        "expected": 6000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D8</strong>, find the row of <code>\"ORD-03\"</code> in <strong>A1:A6</strong> using <code>MATCH</code>, construct its Revenue address in column <strong>6</strong> with <code>ADDRESS</code>, and retrieve its value via <code>INDIRECT</code>.",
        "expectedOutcome": "6,000"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using ADDRESS.",
        "task": "Enter a formula using <code>ADDRESS</code> in cell <strong>D8</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 7,
          "col": 3
        },
        "solution": "=INDIRECT(ADDRESS(MATCH(\"ORD-03\", A1:A6, 0), 6))",
        "expected": 6000,
        "grid": [
          [
            "Order ID",
            "Region",
            "Category",
            "Units",
            "Unit Price",
            "Revenue",
            "Status",
            "Notes"
          ],
          [
            "ORD-01",
            "North",
            "Cloud",
            10,
            200,
            2000,
            "Paid",
            "Standard"
          ],
          [
            "ORD-02",
            "South",
            "Cloud",
            25,
            300,
            7500,
            "Paid",
            "Priority"
          ],
          [
            "ORD-03",
            "South",
            "Hardware",
            15,
            400,
            6000,
            "Pending",
            "Follow-up"
          ],
          [
            "ORD-04",
            "West",
            "Cloud",
            30,
            250,
            7500,
            "Paid",
            "VIP"
          ],
          [
            "ORD-05",
            "North",
            "Hardware",
            20,
            150,
            3000,
            "Cancelled",
            "Refund"
          ],
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>D8</strong>, find the row of <code>\"ORD-03\"</code> in <strong>A1:A6</strong> using <code>MATCH</code>, construct its Revenue address in column <strong>6</strong> with <code>ADDRESS</code>, and retrieve its value via <code>INDIRECT</code>.",
        "expectedOutcome": "6,000"
      }
    },
    "problemStatement": "In cell <strong>D8</strong>, find the row of <code>\"ORD-03\"</code> in <strong>A1:A6</strong> using <code>MATCH</code>, construct its Revenue address in column <strong>6</strong> with <code>ADDRESS</code>, and retrieve its value via <code>INDIRECT</code>.",
    "expectedOutcome": "6,000"
  },
  {
    "id": "CELL",
    "tier": "Advanced",
    "category": "Information",
    "params": [
      "info_type",
      "[reference]"
    ],
    "syntax": "=CELL(info_type, [reference])",
    "example": "=CELL(\"address\", A1)",
    "explanation": "Dynamic Sheet Audit Header: Returns the absolute cell address of the model Grand Total cell for audits.",
    "task": "Enter a formula using <code>CELL</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "solution": "=CELL(\"address\", F7)",
    "expected": "$F$7",
    "grid": [
      [
        "Audit Field",
        "Audit Inspection Value"
      ],
      [
        "Grand Total Address",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of CELL.",
        "task": "Enter a formula using <code>CELL</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=CELL(\"address\", F7)",
        "expected": "$F$7",
        "grid": [
          [
            "Audit Field",
            "Audit Inspection Value"
          ],
          [
            "Grand Total Address",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, return the absolute cell address string of cell <strong>F7</strong> using info type <code>\"address\"</code>.",
        "expectedOutcome": "$F$7"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Dynamic Sheet Audit Header: Returns the absolute cell address of the model Grand Total cell for audits.",
        "task": "Enter a formula using <code>CELL</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=CELL(\"address\", F7)",
        "expected": "$F$7",
        "grid": [
          [
            "Audit Field",
            "Audit Inspection Value"
          ],
          [
            "Grand Total Address",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, return the absolute cell address string of cell <strong>F7</strong> using info type <code>\"address\"</code>.",
        "expectedOutcome": "$F$7"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using CELL.",
        "task": "Enter a formula using <code>CELL</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=CELL(\"address\", F7)",
        "expected": "$F$7",
        "grid": [
          [
            "Audit Field",
            "Audit Inspection Value"
          ],
          [
            "Grand Total Address",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, return the absolute cell address string of cell <strong>F7</strong> using info type <code>\"address\"</code>.",
        "expectedOutcome": "$F$7"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, return the absolute cell address string of cell <strong>F7</strong> using info type <code>\"address\"</code>.",
    "expectedOutcome": "$F$7"
  },
  {
    "id": "INFO",
    "tier": "Advanced",
    "category": "Information",
    "params": [
      "type_text"
    ],
    "syntax": "=INFO(type_text)",
    "example": "=INFO(\"recalc\")",
    "explanation": "Environment Diagnostic Banner: Displays the active workbook calculation mode for system audits.",
    "task": "Enter a formula using <code>INFO</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
    "target": {
      "row": 1,
      "col": 1
    },
    "solution": "=\"Recalc Mode: \" & INFO(\"recalc\")",
    "expected": "Recalc Mode: Automatic",
    "grid": [
      [
        "System Health Diagnostic",
        "Status Readout"
      ],
      [
        "Engine Status",
        ""
      ]
    ],
    "stages": {
      "1": {
        "title": "Stage 1 — Normal (Straightforward Syntax)",
        "explanation": "Direct, pure single-function usage of INFO.",
        "task": "Enter a formula using <code>INFO</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=\"Recalc Mode: \" & INFO(\"recalc\")",
        "expected": "Recalc Mode: Automatic",
        "grid": [
          [
            "System Health Diagnostic",
            "Status Readout"
          ],
          [
            "Engine Status",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, output the text <code>\"Recalc Mode: \"</code> followed by the workbook recalculation status from <code>INFO(\"recalc\")</code>.",
        "expectedOutcome": "Recalc Mode: Automatic"
      },
      "2": {
        "title": "Stage 2 — Medium (Two-Function Combination)",
        "explanation": "Environment Diagnostic Banner: Displays the active workbook calculation mode for system audits.",
        "task": "Enter a formula using <code>INFO</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=\"Recalc Mode: \" & INFO(\"recalc\")",
        "expected": "Recalc Mode: Automatic",
        "grid": [
          [
            "System Health Diagnostic",
            "Status Readout"
          ],
          [
            "Engine Status",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, output the text <code>\"Recalc Mode: \"</code> followed by the workbook recalculation status from <code>INFO(\"recalc\")</code>.",
        "expectedOutcome": "Recalc Mode: Automatic"
      },
      "3": {
        "title": "Stage 3 — Hard (Multi-Function Real-World Scenario)",
        "explanation": "Multi-function real-world business integration using INFO.",
        "task": "Enter a formula using <code>INFO</code> in cell <strong>B2</strong>, then click <strong>Check Answer</strong>.",
        "target": {
          "row": 1,
          "col": 1
        },
        "solution": "=\"Recalc Mode: \" & INFO(\"recalc\")",
        "expected": "Recalc Mode: Automatic",
        "grid": [
          [
            "System Health Diagnostic",
            "Status Readout"
          ],
          [
            "Engine Status",
            ""
          ]
        ],
        "problemStatement": "In cell <strong>B2</strong>, output the text <code>\"Recalc Mode: \"</code> followed by the workbook recalculation status from <code>INFO(\"recalc\")</code>.",
        "expectedOutcome": "Recalc Mode: Automatic"
      }
    },
    "problemStatement": "In cell <strong>B2</strong>, output the text <code>\"Recalc Mode: \"</code> followed by the workbook recalculation status from <code>INFO(\"recalc\")</code>.",
    "expectedOutcome": "Recalc Mode: Automatic"
  }
];

const SANDBOX_EXERCISE = {
  "id": "Sandbox",
  "tier": "Sandbox",
  "category": "Free Playground",
  "params": [],
  "syntax": "=FORMULA(...)",
  "example": "=SUM(F2:F6) or =IF(F2>=5000, \"High\", \"Standard\")",
  "explanation": "Free Excel Calculation Sandbox: Test any Excel formula, drag ranges, or upload custom .xlsx workbooks.",
  "task": "Click any cell (for example <strong>H2</strong> or <strong>F7</strong>) and write any Excel formula—such as <code>=SUM(F2:F6)</code>, <code>=FILTER(A2:F6, F2:F6>=6000)</code>, or <code>=IF(F2>=5000,\"High\",\"Low\")</code> and drag down!",
  "target": {
    "row": 1,
    "col": 7
  },
  "solution": "=IF(F2>=5000, \"High\", \"Standard\")",
  "expected": null,
  "grid": [
    [
      "Order ID",
      "Region",
      "Category",
      "Units",
      "Unit Price",
      "Revenue",
      "Status",
      "Result"
    ],
    [
      "ORD-01",
      "North",
      "Cloud",
      10,
      200,
      2000,
      "Paid",
      ""
    ],
    [
      "ORD-02",
      "South",
      "Cloud",
      25,
      300,
      7500,
      "Paid",
      ""
    ],
    [
      "ORD-03",
      "South",
      "Hardware",
      15,
      400,
      6000,
      "Pending",
      ""
    ],
    [
      "ORD-04",
      "West",
      "Cloud",
      30,
      250,
      7500,
      "Paid",
      ""
    ],
    [
      "ORD-05",
      "North",
      "Hardware",
      20,
      150,
      3000,
      "Cancelled",
      ""
    ],
    [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
    ]
  ],
  "problemStatement": "Free Excel Calculation Sandbox: Click any empty cell (such as <strong>H2</strong> or <strong>F7</strong>) and experiment with any formula—or upload your own <code>.xlsx</code> workbook.",
  "expectedOutcome": "Live evaluated result in any cell"
};

const TIER_DEFINITIONS = [
  {
    "id": "Basic",
    "label": "Basic (36)"
  },
  {
    "id": "Mid",
    "label": "Mid / Intermediate (34)"
  },
  {
    "id": "Advanced",
    "label": "Advanced (20)"
  }
];

const REF_HIGHLIGHT_PALETTE = [
  {
    "border": "#2563eb",
    "bg": "rgba(37, 99, 235, 0.12)"
  },
  {
    "border": "#dc2626",
    "bg": "rgba(220, 38, 38, 0.12)"
  },
  {
    "border": "#7c3aed",
    "bg": "rgba(124, 58, 237, 0.12)"
  },
  {
    "border": "#d97706",
    "bg": "rgba(217, 119, 6, 0.12)"
  },
  {
    "border": "#059669",
    "bg": "rgba(5, 150, 105, 0.12)"
  }
];
