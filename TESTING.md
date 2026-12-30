# Expense Tracker — QA Testing Checklist

This document is used to verify issue-cleanup changes in the Expense Tracker project before committing them.

## 1. Purpose

- Confirm that the updated Vue components behave as expected.
- Check that accessibility, validation, feedback, and chart behavior remain correct.
- Run regression checks to make sure existing features were not broken.
- Record the test outcome before creating a commit.

## 2. Test Environment

| Item                       | Value                        |
| -------------------------- | ---------------------------- |
| Project                    | Expense Tracker              |
| Test type                  | Manual QA + production build |
| Browser                    | ********\_\_********         |
| Operating system           | ********\_\_********         |
| Branch / commit under test | ********\_\_********         |
| Tester                     | ********\_\_********         |
| Date                       | ********\_\_********         |

## 3. Test Cases

### App.vue — Transaction Filters and Accessibility

| Test ID | Test Case                     | Steps                                            | Expected Result                                                         | Result                | Notes |
| ------- | ----------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------- | --------------------- | ----- |
| APP-01  | Filter All                    | Select `All`.                                    | All income and expense transactions are displayed.                      | PASS / FAIL / BLOCKED |       |
| APP-02  | Filter Income                 | Select `Income`.                                 | Only income transactions are displayed.                                 | PASS / FAIL / BLOCKED |       |
| APP-03  | Filter Expense                | Select `Expense`.                                | Only expense transactions are displayed.                                | PASS / FAIL / BLOCKED |       |
| APP-04  | Category filter compatibility | Select a category, then change transaction type. | An unavailable category resets to `all`.                                | PASS / FAIL / BLOCKED |       |
| APP-05  | Filter button state           | Select `Income`, `Expense`, and `All` in turn.   | The selected button has `aria-pressed="true"`; other buttons are false. | PASS / FAIL / BLOCKED |       |
| APP-06  | Accessible filter labels      | Inspect the filter group and its labels.         | `aria-labelledby` references valid label IDs.                           | PASS / FAIL / BLOCKED |       |

### TransactionForm.vue — Validation and Feedback

| Test ID | Test Case                 | Steps                                                       | Expected Result                                                               | Result                | Notes |
| ------- | ------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------- | ----- |
| FORM-01 | Default form values       | Open the form.                                              | Default type is Expense and category is Food.                                 | PASS / FAIL / BLOCKED |       |
| FORM-02 | Select Income             | Select `Income`.                                            | Income is active and the category changes to Salary.                          | PASS / FAIL / BLOCKED |       |
| FORM-03 | Select Expense            | Select `Expense`.                                           | Expense is active and the category changes to Food.                           | PASS / FAIL / BLOCKED |       |
| FORM-04 | Empty note validation     | Leave note empty, enter an amount, and submit.              | `Please enter a note.` is shown in red; no transaction is added.              | PASS / FAIL / BLOCKED |       |
| FORM-05 | Empty amount validation   | Enter a note, leave amount empty, and submit.               | `Please enter a valid amount.` is shown.                                      | PASS / FAIL / BLOCKED |       |
| FORM-06 | Invalid amount validation | Enter 0 or a negative amount and submit.                    | An error is shown and no transaction is added.                                | PASS / FAIL / BLOCKED |       |
| FORM-07 | Add valid expense         | Enter note `Lunch`, amount `4.50`, choose Food, and submit. | Expense is added; transaction list and summary update.                        | PASS / FAIL / BLOCKED |       |
| FORM-08 | Add valid income          | Select Income, enter a valid note and amount, and submit.   | Income is added; transaction list, income, and balance update.                | PASS / FAIL / BLOCKED |       |
| FORM-09 | Amount conversion         | Submit amount `4.50`.                                       | Stored amount is 450 cents and displayed as `$4.50`.                          | PASS / FAIL / BLOCKED |       |
| FORM-10 | Trim note whitespace      | Enter `  Lunch  ` and submit.                               | Saved note is `Lunch`, without leading or trailing spaces.                    | PASS / FAIL / BLOCKED |       |
| FORM-11 | Success feedback          | Submit a valid transaction.                                 | `Transaction added successfully.` appears in green.                           | PASS / FAIL / BLOCKED |       |
| FORM-12 | Form reset after submit   | Submit a valid transaction.                                 | Note and amount clear; type resets to Expense and category to Food.           | PASS / FAIL / BLOCKED |       |
| FORM-13 | Accessible feedback       | Inspect the feedback message element.                       | It has `role="status"` and `aria-live="polite"`.                              | PASS / FAIL / BLOCKED |       |
| FORM-14 | Accessible type selector  | Inspect the type selector group.                            | It uses `aria-labelledby="form-type-label"` and button `aria-pressed` states. | PASS / FAIL / BLOCKED |       |

### SpendingChart.vue — Accessibility, Colors, and Motion

| Test ID  | Test Case                 | Steps                                                                   | Expected Result                                                              | Result                | Notes |
| -------- | ------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------- | ----- |
| CHART-01 | Chart with expense data   | Open the dashboard with expense records.                                | Doughnut chart displays expense totals by category.                          | PASS / FAIL / BLOCKED |       |
| CHART-02 | Empty chart state         | Test with no expense records.                                           | Empty-state message `No expenses yet` and its guidance are displayed.        | PASS / FAIL / BLOCKED |       |
| CHART-03 | Accessible chart          | Inspect the chart container.                                            | It has `role="img"` and a computed `aria-label` describing expense totals.   | PASS / FAIL / BLOCKED |       |
| CHART-04 | Chart description         | Check the chart's accessible label.                                     | It describes the available categories and amounts.                           | PASS / FAIL / BLOCKED |       |
| CHART-05 | Food color                | Inspect the Food chart segment.                                         | Food color is `#0F766E`.                                                     | PASS / FAIL / BLOCKED |       |
| CHART-06 | Transport color           | Inspect the Transport chart segment.                                    | Transport color is `#FACC15`.                                                | PASS / FAIL / BLOCKED |       |
| CHART-07 | Study color               | Inspect the Study chart segment.                                        | Study color is `#57534E`.                                                    | PASS / FAIL / BLOCKED |       |
| CHART-08 | Other color               | Inspect the Other chart segment.                                        | Other color is `#D6D3D1`.                                                    | PASS / FAIL / BLOCKED |       |
| CHART-09 | Legend appearance         | Inspect the chart legend.                                               | Legend text is dark; font size is 13px, weight 600; color boxes are 12 × 12. | PASS / FAIL / BLOCKED |       |
| CHART-10 | Chart tooltip             | Hover over a chart segment.                                             | Tooltip shows the category and formatted amount.                             | PASS / FAIL / BLOCKED |       |
| CHART-11 | Reduced-motion preference | Enable `prefers-reduced-motion: reduce` in browser DevTools and reload. | Chart animation duration is 0.                                               | PASS / FAIL / BLOCKED |       |
| CHART-12 | Normal animation          | Disable reduced-motion emulation and reload.                            | Chart animation duration is 1000ms.                                          | PASS / FAIL / BLOCKED |       |

### Regression Testing — Existing Behavior

| Test ID | Test Case                  | Steps                                                      | Expected Result                                                          | Result                | Notes |
| ------- | -------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------- | ----- |
| REG-01  | App loads                  | Open the application.                                      | App loads without Vue or JavaScript errors.                              | PASS / FAIL / BLOCKED |       |
| REG-02  | Summary cards              | Check Balance, Income, Expense, and Biggest Expense cards. | Values are displayed correctly.                                          | PASS / FAIL / BLOCKED |       |
| REG-03  | Add transaction regression | Add a valid transaction.                                   | Transaction appears in the list and summary values update.               | PASS / FAIL / BLOCKED |       |
| REG-04  | Filter regression          | Change type and category filters.                          | Transaction list is filtered correctly.                                  | PASS / FAIL / BLOCKED |       |
| REG-05  | Form category options      | Change transaction type in the form.                       | Available categories match the selected type.                            | PASS / FAIL / BLOCKED |       |
| REG-06  | Responsive layout          | Check the app at mobile and desktop viewport sizes.        | Form, chart, and transaction list remain usable without layout breakage. | PASS / FAIL / BLOCKED |       |
| REG-07  | Keyboard accessibility     | Navigate using Tab and keyboard activation.                | Buttons, inputs, and selects are reachable and focus is visible.         | PASS / FAIL / BLOCKED |       |

## 4. Build Verification

Run from the project root:

```powershell
pnpm build
```

| Test ID  | Test Case            | Expected Result                               | Result                | Notes |
| -------- | -------------------- | --------------------------------------------- | --------------------- | ----- |
| BUILD-01 | Production build     | Build completes without errors.               | PASS / FAIL / BLOCKED |       |
| BUILD-02 | Browser console      | No errors related to the changes are present. | PASS / FAIL / BLOCKED |       |
| BUILD-03 | Built app smoke test | Main dashboard loads and key features work.   | PASS / FAIL / BLOCKED |       |

## 5. Quick Test Result Summary

Use this table to record the key tests completed for the current issue-cleanup batch.

| Test ID  | Result | Notes |
| -------- | ------ | ----- |
| APP-01   | PASS   |       |
| APP-02   | PASS   |       |
| FORM-01  | PASS   |       |
| FORM-04  | PASS   |       |
| FORM-07  | PASS   |       |
| FORM-11  | PASS   |       |
| CHART-01 | PASS   |       |
| CHART-03 | PASS   |       |
| CHART-11 | PASS   |       |
| REG-01   | PASS   |       |
| REG-03   | PASS   |       |
| REG-07   | PASS   |       |
| Build    | PASS   |       |

> **Recordkeeping note:** The PASS values in the Quick Test Result Summary are the results supplied for this test run. Change them to FAIL or BLOCKED if a later run produces a different result. The detailed test cases above are available for fuller verification.

## 6. Issue Cleanup Sign-off

- [ ] Relevant test cases executed
- [ ] Failed tests investigated or documented
- [ ] Production build completed
- [ ] Browser smoke test completed
- [ ] Changes reviewed
- [ ] Documentation updated
- [ ] Ready to commit

**Overall status:** PASS / FAIL / BLOCKED

**Issues found / follow-up notes:**

## Verification Record — 2026-12-30

### Code Changes

- **Commit:** `38fec42`
- **Message:** `fix: improve transaction form and chart accessibility`
- **Files:**
  - `frontend/src/App.vue`
  - `frontend/src/components/TransactionForm.vue`
  - `frontend/src/components/SpendingChart.vue`

### Automated Verification

- `node src/utils/transactions.check.js` — PASS (32/32 checks)
- `pnpm build` — PASS

### Browser QA

- Browser Verification Checklist — PASS (all items)
- App filters — PASS
- Transaction form validation and success feedback — PASS
- Spending chart rendering and accessibility — PASS
- Regression checks — PASS
- Responsive behavior and keyboard accessibility — PASS

### Git

- Code commit: `38fec42`
- Pushed to `origin/master` — PASS

**Overall Result: PASS**

---

---

**Verified by:** ********\_\_********

**Date:** ********\_\_********
