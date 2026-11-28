// =========================================================================
// 10. UI NAVIGATION & EXERCISE LOADING
// =========================================================================
function getFilteredExercises() {
  if (state.activeTier === 'Sandbox') return [SANDBOX_EXERCISE];
  return ALL_EXERCISES.filter((ex) => {
    const matchTier = ex.tier === state.activeTier;
    const matchCat = state.activeCategory === 'All' || ex.category === state.activeCategory;
    const q = state.searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      ex.id.toLowerCase().includes(q) ||
      ex.category.toLowerCase().includes(q) ||
      ex.explanation.toLowerCase().includes(q);
    return matchTier && matchCat && matchSearch;
  });
}

function renderTierTabs() {
  el.tierTabsNav.innerHTML = TIER_DEFINITIONS.map((t) => {
    const active = t.id === state.activeTier;
    const cls = active
      ? 'bg-white dark:bg-slate-900 text-excel-700 dark:text-emerald-400 shadow-xs font-bold'
      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold';
    return `<button type="button" data-tier="${t.id}" class="px-3 py-1.5 rounded-lg text-xs transition-all whitespace-nowrap ${cls}">${t.label}</button>`;
  }).join('');

  el.tierTabsNav.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTier = btn.getAttribute('data-tier');
      state.activeCategory = 'All';
      state.searchQuery = '';
      if (el.formulaSearchInput) el.formulaSearchInput.value = '';
      const list = getFilteredExercises();
      if (list.length > 0) state.activeExerciseId = list[0].id;
      loadCurrentExercise();
    });
  });
}

function renderFormulaChipsAndDropdown() {
  const filtered = getFilteredExercises();
  const current = getCurrentExercise();

  if (el.categorySelect) {
    const tierExercises =
      state.activeTier === 'Sandbox'
        ? [SANDBOX_EXERCISE]
        : ALL_EXERCISES.filter((ex) => ex.tier === state.activeTier);
    const categories = ['All', ...new Set(tierExercises.map((e) => e.category))];

    el.categorySelect.innerHTML = categories
      .map(
        (c) =>
          `<option value="${c}" ${c === state.activeCategory ? 'selected' : ''}>${
            c === 'All' ? `All Categories (${tierExercises.length})` : c
          }</option>`
      )
      .join('');
  }

  if (el.formulaChipsContainer) {
    el.formulaChipsContainer.innerHTML = filtered
      .map((ex) => {
        const isCurrent = ex.id === current.id;
        const isDone = state.completedIds.has(ex.id);
        let cls =
          'px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-all ';
        if (isCurrent) {
          cls += 'bg-excel-600 text-white border-excel-600 shadow-xs';
        } else if (isDone) {
          cls += 'bg-emerald-50 dark:bg-emerald-950/60 text-excel-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
        } else {
          cls += 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-excel-500';
        }
        return `<button type="button" data-ex-id="${ex.id}" class="${cls}">${ex.id}${isDone ? ' ✓' : ''}</button>`;
      })
      .join('');

    el.formulaChipsContainer.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeExerciseId = btn.getAttribute('data-ex-id');
        loadCurrentExercise();
      });
    });
  }

  const curIdx = filtered.findIndex((e) => e.id === current.id);
  if (el.formulaIndexCounter) {
    el.formulaIndexCounter.textContent =
      filtered.length > 0 ? `Formula ${Math.max(1, curIdx + 1)} of ${filtered.length}` : '0 of 0';
  }
  if (el.prevFormulaBtn) el.prevFormulaBtn.disabled = curIdx <= 0;
  if (el.nextFormulaBtn) el.nextFormulaBtn.disabled = curIdx === -1 || curIdx >= filtered.length - 1;
}

function renderStageSwitcher() {
  if (!el.stageSwitcherNav) return;
  const switcherWrap = el.stageSwitcherNav.closest('.space-y-1\\.5') || el.stageSwitcherNav.parentElement;
  if (state.activeTier === 'Sandbox') {
    if (switcherWrap) switcherWrap.classList.add('hidden');
    if (el.stageProgressBadge) el.stageProgressBadge.classList.add('hidden');
    return;
  }
  if (switcherWrap) switcherWrap.classList.remove('hidden');
  if (el.stageProgressBadge) el.stageProgressBadge.classList.remove('hidden');

  const ex = getCurrentExercise();
  const curStage = state.activeStage || 1;
  const stageLabels = { 1: '1: Normal', 2: '2: Medium', 3: '3: Hard' };

  if (el.stageProgressBadge) {
    el.stageProgressBadge.textContent = `Stage ${curStage} of 3`;
  }
  if (el.stageStatusText) {
    const isStageDone = state.completedStages.has(`${ex.id}_${curStage}`);
    el.stageStatusText.textContent = isStageDone ? `Stage ${curStage}: Solved ✓` : `Stage ${curStage}: ${stageLabels[curStage].split(': ')[1]}`;
  }

  [1, 2, 3].forEach((s) => {
    const btn = el[`stageBtn${s}`];
    if (!btn) return;
    const isCurrent = s === curStage;
    const isDone = state.completedStages.has(`${ex.id}_${s}`);
    const checkmark = isDone ? ' ✓' : '';

    if (isCurrent) {
      btn.className = 'py-1.5 px-2 rounded-lg text-xs font-bold transition-all text-center bg-excel-600 text-white shadow-xs';
    } else if (isDone) {
      btn.className = 'py-1.5 px-2 rounded-lg text-xs font-bold transition-all text-center bg-emerald-50 dark:bg-emerald-950/60 text-excel-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:border-excel-500';
    } else {
      btn.className = 'py-1.5 px-2 rounded-lg text-xs font-bold transition-all text-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50';
    }
    btn.textContent = `${s}: ${['Normal', 'Medium', 'Hard'][s - 1]}${checkmark}`;
  });
}

function setDifficultyStage(stageNum) {
  if (state.activeTier === 'Sandbox') return;
  state.activeStage = Math.max(1, Math.min(3, stageNum));
  loadCurrentExercise();
}

function updateProgressAndBadges() {
  const totalFormulas = ALL_EXERCISES.length;
  const doneFormulas = state.completedIds.size;
  const totalStages = totalFormulas * 3;
  const doneStages = state.completedStages.size;
  el.progressCountText.textContent = `${doneFormulas} / ${totalFormulas} Mastered (${doneStages}/${totalStages} Stages)`;
  el.progressBarFill.style.width = `${Math.round((doneStages / totalStages) * 100)}%`;

  const ex = getCurrentExercise();
  const curStage = state.activeStage || 1;
  const stageSolved = state.completedStages.has(`${ex.id}_${curStage}`);
  el.solvedStatusBadge.textContent = stageSolved ? `Stage ${curStage} Solved ✓` : `Stage ${curStage} In Progress`;
  el.solvedStatusBadge.className = stageSolved
    ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
    : 'text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400';
}

function renderStepByStepExplanation(ex) {
  if (!el.exerciseStepExplanation) return;
  const stageNum = state.activeStage || 1;
  const sol = ex.solution || '';
  const targetA1 = ex.target ? cellCoordsToA1(ex.target.row, ex.target.col) : 'target cell';
  const expectedVal = formatDisplayValue(ex.expected !== undefined ? ex.expected : '');

  if (el.stepFormulaBadge) {
    el.stepFormulaBadge.textContent = sol;
  }

  let steps = [];

  // Check if explicit custom steps are defined
  if (ex.steps && Array.isArray(ex.steps) && ex.steps.length > 0) {
    steps = ex.steps;
  } else if (ex.stages && ex.stages[stageNum] && ex.stages[stageNum].steps) {
    steps = ex.stages[stageNum].steps;
  } else {
    // Structural pattern analysis
    const fnId = ex.id;
    const cleanTask = ex.task ? ex.task.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';

    if (stageNum === 1) {
      steps = [
        {
          title: 'Step 1: Select Target & Initialize Formula',
          desc: `Click target cell <strong>${targetA1}</strong> and begin your formula with <code>${escapeHtml(sol)}</code> to execute the canonical <strong>${fnId}</strong> function.`
        },
        {
          title: 'Step 2: Parse Arguments & Cell References',
          desc: `The function reads data directly from the specified parameters: ${cleanTask.slice(0, 160)}${cleanTask.length > 160 ? '...' : ''}`
        },
        {
          title: 'Step 3: Execute Calculation & Output Value',
          desc: `The formula engine computes the operation and evaluates cell <strong>${targetA1}</strong> to <strong>${escapeHtml(expectedVal)}</strong>.`
        }
      ];
    } else if (stageNum === 2) {
      steps = [
        {
          title: 'Step 1: Two-Function Combination Architecture',
          desc: `In target cell <strong>${targetA1}</strong>, combine <strong>${fnId}</strong> with an operational helper function: <code>${escapeHtml(sol)}</code>.`
        },
        {
          title: 'Step 2: Sub-Calculation & Data Transformation',
          desc: `The helper function or inner expression evaluates first to filter, transform, or calculate intermediate values before passing results to <strong>${fnId}</strong>.`
        },
        {
          title: 'Step 3: Multi-Operation Execution & Final Net Value',
          desc: `The combined arithmetic/logical operations evaluate seamlessly to deliver the target scenario metric: <strong>${escapeHtml(expectedVal)}</strong> in cell <strong>${targetA1}</strong>.`
        }
      ];
    } else {
      steps = [
        {
          title: 'Step 1: Dynamic Multi-Function Business Architecture',
          desc: `In target cell <strong>${targetA1}</strong>, orchestrate dynamic multi-function logic using <code>${escapeHtml(sol)}</code>.`
        },
        {
          title: 'Step 2: Dynamic Parameter & Coordinate Resolution',
          desc: `Inner functions dynamically resolve row offsets, lookup indices, or criteria arrays directly from the live spreadsheet layout.`
        },
        {
          title: 'Step 3: Core Scenario Engine Processing',
          desc: `<strong>${fnId}</strong> processes the dynamically resolved parameters across the spreadsheet data array.`
        },
        {
          title: 'Step 4: Live Business Result & Validation',
          desc: `The multi-stage calculation pipeline evaluates cell <strong>${targetA1}</strong> to the verified business output: <strong>${escapeHtml(expectedVal)}</strong>.`
        }
      ];
    }

    // High-precision custom step templates for core business formulas
    if (fnId === 'SUM') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Target Cell Selection', desc: `Select cell <strong>F7</strong> to place the total revenue summary.` },
          { title: 'Step 2: Range Reference', desc: `Enter <code>=SUM(F2:F6)</code>. The range <strong>F2:F6</strong> targets the 5 revenue numbers: <code>2,000</code>, <code>7,500</code>, <code>6,000</code>, <code>7,500</code>, and <code>3,000</code>.` },
          { title: 'Step 3: Arithmetic Summation', desc: `The engine sums the numbers: <code>2,000 + 7,500 + 6,000 + 7,500 + 3,000 = 26,000</code>.` },
          { title: 'Step 4: Final Output', desc: `Cell <strong>F7</strong> outputs <strong>26,000</strong>.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Gross Revenue Sum', desc: `The first term <code>SUM(D2:D6)</code> calculates total gross orders: <code>26,000</code>.` },
          { title: 'Step 2: Returns Deduction Sum', desc: `The second term <code>SUM(E2:E6)</code> sums return deductions (150 + 500 + 200 + 300 + 100): <code>1,250</code>.` },
          { title: 'Step 3: Net Revenue Subtraction', desc: `The subtraction operator <code>-</code> subtracts returns from gross revenue: <code>26,000 - 1,250 = 24,750</code>.` },
          { title: 'Step 4: Final Net Rollup', desc: `Cell <strong>F7</strong> outputs the net business total: <strong>24,750</strong>.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Dynamic Row Counter (COUNTA)', desc: `<code>COUNTA(B2:B7)</code> counts the 6 recorded months (Jan-Jun) &rarr; 6. Subtracting 2 yields a row offset of <strong>4</strong>.` },
          { title: 'Step 2: Dynamic Range Construction (OFFSET)', desc: `<code>OFFSET(B1, 4, 0, 3, 1)</code> anchors at <strong>B1</strong>, shifts down 4 rows to <strong>B5</strong> (Apr), spanning 3 rows high and 1 column wide &rarr; selects <strong>B5:B7</strong> (Apr, May, Jun).` },
          { title: 'Step 3: Extract Trailing 3-Month Sales', desc: `The dynamic range holds April (<code>20,000</code>), May (<code>22,000</code>), and June (<code>24,000</code>).` },
          { title: 'Step 4: Execute SUM & Final Output', desc: `<code>=SUM(B5:B7)</code> calculates <code>20,000 + 22,000 + 24,000 = 66,000</code> in cell <strong>E2</strong>.` }
        ];
      }
    } else if (fnId === 'VLOOKUP') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Lookup Search Key', desc: `Select cell <strong>D2</strong>. <strong>B2</strong> is the lookup SKU/product to search in the catalog.` },
          { title: 'Step 2: Table Array & Column Index', desc: `Table <code>$A$10:$D$14</code> holds the catalog. Index <code>3</code> directs the lookup to return Column 3 (Unit Price).` },
          { title: 'Step 3: Exact Match Mode', desc: `<code>FALSE</code> guarantees exact matching, returning the exact mapped unit price from the table.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Lookup Unit Rate', desc: `<code>VLOOKUP(B2, $A$10:$D$14, 3, FALSE)</code> looks up the item price from the rate card.` },
          { title: 'Step 2: Multiply by Quantity', desc: `Multiplies the retrieved rate by quantity ordered in column C: <code>* C2</code>.` },
          { title: 'Step 3: Auto-Fill Order Total', desc: `Drag-fill the formula down across all order lines to calculate total line item billing.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Order Valuation Lookup', desc: `<code>VLOOKUP(B2, $A$10:$D$14, 3, FALSE) * C2</code> calculates the order subtotal for recognized SKUs.` },
          { title: 'Step 2: Error Shielding with IFNA', desc: `Wrap in <code>IFNA(..., 0)</code> to catch missing, decommissioned, or unrecognized SKUs without raising an <code>#N/A</code> error.` },
          { title: 'Step 3: Clean Audit Output', desc: `Valid items output their total amount; missing items safely evaluate to <strong>0</strong>.` }
        ];
      }
    } else if (fnId === 'IF') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Logical Condition Test', desc: `Tests the logical expression to determine whether it evaluates to TRUE or FALSE.` },
          { title: 'Step 2: Value if TRUE Execution', desc: `If the condition is met, the formula outputs the first branch value.` },
          { title: 'Step 3: Value if FALSE Execution', desc: `If the condition fails, the formula outputs the alternative fallback value.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Performance Target Comparison', desc: `Compares actual sales against target quota: <code>C2 > B2</code>.` },
          { title: 'Step 2: Calculate Commission Bonus', desc: `If quota is exceeded, calculates a 10% bonus on actual sales: <code>C2 * 0.10</code>.` },
          { title: 'Step 3: Zero Out Non-Achievers', desc: `If target is not met, the FALSE branch outputs <strong>0</strong>.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Dual-Criteria Underwriting (AND)', desc: `<code>AND(B2>=720, C2<0.35)</code> tests both Credit Score &ge; 720 AND Debt-to-Income &lt; 35%.` },
          { title: 'Step 2: Boolean Intersection Evaluation', desc: `Both conditions must be TRUE simultaneously for <code>AND</code> to return TRUE.` },
          { title: 'Step 3: Underwriting Decision Routing', desc: `Outputs <strong>"Approved"</strong> when both requirements pass, otherwise routes to <strong>"Review"</strong>.` }
        ];
      }
    } else if (fnId === 'FILTER') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Source Data Array', desc: `<code>A2:C6</code> specifies the data table rows and columns to filter.` },
          { title: 'Step 2: Filter Condition', desc: `<code>F2:F6 >= 6000</code> builds a boolean mask checking each row for revenue &ge; 6,000.` },
          { title: 'Step 3: Dynamic Array Spill', desc: `The engine spills all qualifying rows dynamically into the target cells.` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Data & Criteria Definition', desc: `Selects source range <code>A2:C6</code> and condition <code>F2:F6 >= 6000</code>.` },
          { title: 'Step 2: Empty Result Shield', desc: `Passes <code>"No Matches"</code> as the 3rd argument to prevent <code>#CALC!</code> errors when no records match.` },
          { title: 'Step 3: Live Filter Execution', desc: `Outputs matching rows, or displays <strong>"No Matches"</strong> if no row meets the threshold.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Multi-Condition Array Multiplication', desc: `<code>(G2:G6="Paid") * (F2:F6>=6000)</code> multiplies two boolean masks, enforcing a logical AND.` },
          { title: 'Step 2: Row-by-Row Mask Evaluation', desc: `A row is retained only when Status is <code>"Paid"</code> (1) AND Revenue is &ge; 6,000 (1) &rarr; 1 &times; 1 = 1.` },
          { title: 'Step 3: Filtered Record Spill', desc: `Spills all high-value paid records (<code>ORD-02</code>, <code>ORD-04</code>), or outputs <strong>"No Matches"</strong>.` }
        ];
      }
    } else if (fnId === 'INDIRECT') {
      if (stageNum === 1) {
        steps = [
          { title: 'Step 1: Read Pointer Cell', desc: `Cell <strong>B2</strong> contains text coordinate <code>"F2"</code>.` },
          { title: 'Step 2: Dereference Address', desc: `<code>=INDIRECT(B2)</code> converts text coordinate <code>"F2"</code> into an active Excel cell reference.` },
          { title: 'Step 3: Fetch Target Value', desc: `Retrieves the value located in cell <strong>F2</strong> (<code>2,000</code>).` }
        ];
      } else if (stageNum === 2) {
        steps = [
          { title: 'Step 1: Read Dynamic Range String', desc: `Cell <strong>B2</strong> contains range text <code>"F2:F6"</code>.` },
          { title: 'Step 2: Resolve Range Pointer', desc: `<code>INDIRECT(B2)</code> resolves the string into live reference range <strong>F2:F6</strong>.` },
          { title: 'Step 3: Calculate Aggregate Sum', desc: `<code>=SUM(F2:F6)</code> sums the resolved range to return <strong>26,000</strong>.` }
        ];
      } else if (stageNum === 3) {
        steps = [
          { title: 'Step 1: Locate Order Row with MATCH', desc: `<code>MATCH("ORD-03", A1:A6, 0)</code> finds order <code>ORD-03</code> at row <strong>4</strong>.` },
          { title: 'Step 2: Generate Cell Coordinate with ADDRESS', desc: `<code>ADDRESS(4, 6)</code> converts row 4 and column 6 (Revenue) into text address <code>"$F$4"</code>.` },
          { title: 'Step 3: Dereference with INDIRECT', desc: `<code>INDIRECT("$F$4")</code> fetches the Revenue value stored in cell <strong>F4</strong> (<code>6,000</code>).` }
        ];
      }
    }
  }

  el.exerciseStepExplanation.innerHTML = steps
    .map((st, i) => `
      <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <span class="flex items-center justify-center w-5 h-5 rounded-full bg-excel-600 text-white font-bold text-[10px] shrink-0 mt-0.5">
          ${i + 1}
        </span>
        <div class="space-y-0.5 min-w-0 flex-1">
          <div class="font-bold text-slate-800 dark:text-slate-100 text-xs">${st.title}</div>
          <div class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">${st.desc}</div>
        </div>
      </div>
    `)
    .join('');
}

function loadCurrentExercise() {
  state.isCustomWorkbookMode = false;
  state.customWorkbook = null;
  state.clipboardRange = null;
  state.undoStack = [];
  state.redoStack = [];
  el.uploadedSheetTabsBar.classList.add('hidden');
  hideFeedback();

  el.solutionRevealBox.classList.add('hidden');
  el.revealSolutionLabel.textContent = 'Reveal Answer Formula';

  renderTierTabs();
  renderFormulaChipsAndDropdown();
  renderStageSwitcher();
  updateProgressAndBadges();

  const ex = getCurrentExercise();
  el.tierPillBadge.textContent = ex.tier.toUpperCase();
  el.categoryPillBadge.textContent = ex.category;
  el.exerciseHeading.textContent = ex.id;
  el.exerciseExplanation.textContent = ex.explanation;
  el.exerciseSyntaxCode.textContent = ex.syntax;
  el.exerciseExampleCode.textContent = ex.example;
  el.targetCellBadge.textContent =
    ex.tier === 'Sandbox'
      ? 'Open Grid'
      : ex.fillRange
      ? `Target: ${cellCoordsToA1(ex.fillRange.rMin, ex.fillRange.cMin)}:${cellCoordsToA1(ex.fillRange.rMax, ex.fillRange.cMax)}`
      : `Target: ${cellCoordsToA1(ex.target.row, ex.target.col)}`;
  el.exerciseTaskHtml.innerHTML = ex.task;
  el.solutionFormulaText.textContent = ex.solution;
  el.workbookTitleBadge.textContent = `${ex.tier}_${ex.id}_Stage${state.activeStage || 1}.xlsx`;

  renderStepByStepExplanation(ex);

  // Prepare clean dataset and ensure target cell / fill column is empty
  const exerciseGrid = cloneGridMatrix(ex.grid);
  if (ex.fillRange) {
    for (let r = ex.fillRange.rMin; r <= ex.fillRange.rMax; r++) {
      for (let c = ex.fillRange.cMin; c <= ex.fillRange.cMax; c++) {
        while (exerciseGrid.length <= r) exerciseGrid.push([]);
        while (exerciseGrid[r].length <= c) exerciseGrid[r].push('');
        exerciseGrid[r][c] = '';
      }
    }
  } else if (ex.target) {
    while (exerciseGrid.length <= ex.target.row) exerciseGrid.push([]);
    while (exerciseGrid[ex.target.row].length <= ex.target.col) exerciseGrid[ex.target.row].push('');
    exerciseGrid[ex.target.row][ex.target.col] = '';
  }

  initHyperFormulaWithData(exerciseGrid);
  setSingleCellSelection(ex.target.row, ex.target.col);
  renderSpreadsheetGrid();
  lucide.createIcons();
}

