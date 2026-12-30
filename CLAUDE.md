# Expense Tracker — Project Context

> This file is the central project context and instruction guide for AI coding assistants. Always read this file before making project changes. Verify its information against the actual source code when necessary.

---

# 0. Project Overview

## 0.1 Project Name

Expense Tracker

## 0.2 Project Purpose

Expense Tracker is a personal finance tracking application that helps users manage their income and expenses.

The application currently allows users to:

- Add income and expense transactions.
- Categorize transactions.
- View balance, total income, and total expenses.
- View the biggest expense.
- Filter transactions by type and category.
- Visualize spending trends by category using a Doughnut Chart.

## 0.3 Project Background

This project originally started as a Vanilla JavaScript application.

The current development goal is to migrate the existing Vanilla JavaScript application to Vue 3 while preserving its original features, business logic, and user experience.

The original Vanilla JavaScript implementation is located in the `vanilla/` directory:

- `vanilla/index.html`
- `vanilla/app.js`

Treat the Vanilla implementation as a reference when reviewing existing functionality and checking feature parity.

Do not assume that every Vanilla JavaScript feature has already been migrated to Vue 3. Known differences are listed in Section 8.

## 0.4 Current Development Status

- Current phase: Vue 3 Frontend Development
- Frontend framework: Vue 3
- Build tool: Vite
- Styling: Tailwind CSS v4
- Chart visualization: Chart.js with vue-chartjs
- Package manager: pnpm
- Language: JavaScript

The Vue 3 frontend currently includes:

- Transaction Management
- Summary Dashboard
- Transaction Filtering
- Add Transaction Form
- Spending Trends Chart
- Responsive Layout
- Header and Footer

## 0.5 Current Application Limitations

The following limitations have been confirmed in the current implementation:

- No backend API.
- No database integration.
- No persistent data storage.
- Transactions are stored in an in-memory Vue `ref`.
- The application starts with seven hardcoded sample transactions in `App.vue`.
- Transaction data resets when the page reloads.
- Users cannot delete transactions through the UI.
- Users cannot edit transactions through the UI.
- Users cannot manually select a transaction date through the form.
- No Vue Router is currently configured.
- No Pinia store is currently configured.
- No dedicated linter is currently configured.
- No automated test runner is currently configured.

Do not describe these capabilities as implemented unless the actual source code confirms that they have been added.

## 0.6 Development Direction

Continue developing this project step by step.

Future development may expand toward a full-stack architecture, including:

- Backend APIs
- Database integration
- Authentication
- Persistent transaction storage
- Additional transaction management features
- Testing and code quality tools
- Docker and CI/CD
- Deployment

These are future development possibilities, not confirmed current features.

Do not introduce future technologies or architecture without explaining the reason and receiving approval.

Always inspect the actual project files before making changes.

---

# 1. Project Structure

## 1.1 Top-Level Directory Structure

Abbreviated tree (generated/installed folders such as `node_modules/` and `.git/` are omitted):

```text
expense-tracker/
├── CLAUDE.md
├── frontend/
│   ├── .vscode/
│   │   └── extensions.json
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppFooter.vue
│   │   │   ├── AppHeader.vue
│   │   │   ├── SpendingChart.vue
│   │   │   ├── SummaryCard.vue
│   │   │   ├── TransactionForm.vue
│   │   │   ├── TransactionItem.vue
│   │   │   └── TransactionList.vue
│   │   ├── utils/
│   │   │   ├── categories.js
│   │   │   ├── date.js
│   │   │   ├── money.js
│   │   │   ├── transactions.js
│   │   │   └── transactions.check.js
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── .gitignore
│   ├── .prettierrc.json
│   ├── index.html
│   ├── jsconfig.json
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── README.md
│   └── vite.config.js
├── vanilla/
│   ├── index.html
│   └── app.js
├── playground/
├── .github/
│   └── modernize/
└── .vscode/
    └── settings.json

```

Important directory responsibilities:

- `frontend/`: Current Vue 3 application. Run frontend commands from this directory.
- `vanilla/`: Original Vanilla JavaScript implementation and migration reference.
- `playground/`: Vue introduction and practice HTML files.
- `.github/modernize/`: Agent hook scripts.
- `.vscode/`: Editor and workspace settings.
- `CLAUDE.md`: Central project context and instructions for AI coding assistants.

Note: `frontend/README.md` is the default Vue + Vite template README and does not contain project-specific documentation.

Always inspect the actual directory structure before assuming that a file or directory exists.

## 1.2 Frontend Source Structure

The main Vue application is located in `frontend/src/`.

Application entry points:

- `frontend/index.html`: HTML shell. Provides the `#app` mount element and loads `/src/main.js` as a module.
- `src/main.js`: Imports `style.css`, creates the Vue app from `App.vue`, and mounts it on `#app`.

Important source files:

- `App.vue`: Main application component.
- `components/`: Vue components.
- `utils/`: Shared utility functions and the manual check script.
- `style.css`: Global Tailwind CSS entry point.

Follow the existing structure when adding new components or utilities.

---

# 2. Component Tree

## 2.1 Application Structure

`App.vue` is the main Parent Component. It owns the application's primary transaction state, filtering state, derived data, and communication with child components.

```text
App.vue
├── AppHeader.vue
├── SummaryCard.vue × 4
├── TransactionList.vue
│   └── TransactionItem.vue
├── TransactionForm.vue
├── SpendingChart.vue
└── AppFooter.vue

```

Important notes:

- `SummaryCard.vue` is rendered multiple times using `v-for`.
- Type and category filter controls are implemented directly in `App.vue`.
- Filters are not separate Vue components in the current implementation.
- `App.vue` owns the main transaction state.

## 2.2 Component Responsibilities

- **App.vue**: Manages transactions, filtering state, derived data, and coordinates child components.
- **AppHeader.vue**: Displays the application title and subtitle.
- **SummaryCard.vue**: Displays financial summary information such as balance, income, expenses, and biggest expense.
- **TransactionList.vue**: Displays the transaction list based on the selected filters and handles empty states.
- **TransactionItem.vue**: Displays an individual transaction.
- **TransactionForm.vue**: Handles transaction input, validation, and emits new transaction data to `App.vue`.
- **SpendingChart.vue**: Displays spending trends by category using a Doughnut Chart.
- **AppFooter.vue**: Displays copyright information and a GitHub link.

---

# 3. Component Contracts

Component contracts define the expected Props, Emits, data structures, and responsibilities.

Do not change an existing contract without checking its dependencies and explaining the impact.

Known issues for each component are described once in Section 7 and referenced here.

## 3.1 TransactionForm.vue

**Purpose:**

Handles transaction input, validation, and submission.

**Props:**

None.

**Emits:**

- `add-transaction`

**Payload Structure:**

| Property      | Data Type        | Description                             |
| :------------ | :--------------- | :-------------------------------------- |
| `note`        | String           | Trimmed transaction description         |
| `amountCents` | Number (Integer) | Transaction amount in cents             |
| `category`    | String           | Transaction category                    |
| `type`        | String           | `income` or `expense`                   |
| `date`        | String           | Transaction date in `YYYY-MM-DD` format |

The payload does not include an `id`. `App.vue` generates the ID.

**Validation Rules:**

- Note must not be empty after trimming whitespace.
- Convert the entered amount into integer cents **before** validating it.
- The entered amount must be a finite number, and the converted `amountCents` must be greater than zero.
- Emit `add-transaction` exactly once after valid submission.
- Clear the form after successful submission.

**Validation Flow (current implementation):**

1. `handleSubmit()` computes `const amountCents = Math.round(Number(amount.value) * 100)`.
2. It calls `validateForm(amountCents)`:
   - Returns `Please enter a note.` if `note.value.trim()` is empty.
   - Returns `Please enter a valid amount.` if `Number(amount.value)` is not finite (`Number.isFinite`) or `amountCents <= 0`.
3. On success, the **same** `amountCents` value is reused in the emitted payload (no second conversion).

This replaces the earlier raw-decimal check. See Section 14.1.

**Default Form State:**

- `type`: `expense`
- `category`: `Food`
- `note` and `amount`: empty strings

**Validation Messages (current Vue text):**

- `Please enter a note.`
- `Please enter a valid amount.`

Validation errors are shown in a `role="status"` / `aria-live="polite"` paragraph styled with red text.

**After Successful Submission:**

- Emits `add-transaction` with the payload above.
- Clears `formMessage`.
- Resets `note` and `amount` to empty strings.
- Resets `type` to `expense` and `category` to `Food`.
- The reset uses separate assignment statements (no Comma Operator).
- No success message is shown. See Section 8.3.

**Current Implementation Details:**

- Uses Vue `ref()` for form state.
- Supports income and expense transaction types.
- Uses a computed property (`availableCategories`) to determine the category options.
- Uses a watcher on `type` to reset the selected category: `Salary` for income, `Food` for expense.
- The amount is converted once in `handleSubmit()` with `Math.round(Number(amount.value) * 100)` and passed to `validateForm(amountCents)`.
- The date is generated automatically; there is no date input in the UI. See Section 4.4.

**Related Known Issues:** 7.9, 7.10. (7.1, 7.2, 7.3, 7.4, and 7.5 are resolved; see Sections 14.1–14.4 and 14.9.)

Do not preserve these known bugs when modifying the form. Fix them only when the relevant task is approved.

## 3.2 TransactionList.vue

**Purpose:**

Displays a list of transactions and handles empty states.

**Props:**

| Property             | Data Type | Required | Description                                                               |
| :------------------- | :-------- | :------- | :------------------------------------------------------------------------ |
| `transactions`       | Array     | Yes      | Transactions to display                                                   |
| `hasAnyTransactions` | Boolean   | Yes      | Indicates whether any transactions exist in the original unfiltered state |

**Emits:**

None.

**Child Components:**

- Uses `TransactionItem.vue` to display each transaction.
- Passes each transaction through the `transaction` prop.
- Uses `tx.id` as the unique key in `v-for`.

**Display Rules:**

- Display transaction items when `transactions.length > 0`.
- Show a first-time empty state (`No transactions found.`) when `hasAnyTransactions` is false.
- Show a no-matching-results state (`No matching transactions`) when transactions exist but the filtered list is empty.

## 3.3 TransactionItem.vue

**Purpose:**

Displays an individual transaction, including its description, category, type, date, and amount.

**Props:**

| Property      | Data Type | Required | Description                 |
| :------------ | :-------- | :------- | :-------------------------- |
| `transaction` | Object    | Yes      | Transaction data to display |

**Expected Transaction Object Structure:**

| Property      | Expected Data Type | Description                   |
| :------------ | :----------------- | :---------------------------- |
| `id`          | Number             | Unique transaction identifier |
| `note`        | String             | Transaction description       |
| `category`    | String             | Transaction category          |
| `type`        | String             | `income` or `expense`         |
| `date`        | String             | Transaction date              |
| `amountCents` | Number (Integer)   | Transaction amount in cents   |

**Emits:**

None.

**Dependencies:**

- `formatMoney()` from `@/utils/money`.
- `formatDate()` from `@/utils/date`.

**Display Rules:**

- Display the transaction note and category.
- Use green styling for income.
- Use red styling for expenses.
- Format the transaction date using `formatDate()`.
- Display the amount using `formatMoney(Math.abs(amountCents))`.
- Show `+` for income and `-` for expenses.

**Related Known Issue:** none open. (7.8 is resolved; see Section 14.10.)

## 3.4 SummaryCard.vue

**Purpose:**

Displays a financial summary card with a title, formatted amount, and an icon based on the card type.

**Props:**

| Property | Data Type | Required | Description                                   |
| :------- | :-------- | :------- | :-------------------------------------------- |
| `title`  | String    | Yes      | Label displayed on the card                   |
| `amount` | String    | Yes      | Formatted monetary amount                     |
| `type`   | String    | Yes      | Determines the card's icon and visual styling |

`id` is **not** a `SummaryCard` prop. Each entry in the parent's `summaryCards` data still has an `id` field (`balance`, `income`, `expense`, `biggestExpense`), but `App.vue` uses it only as the `v-for` `:key`, which Vue handles internally and does not pass to the component. See Sections 4.6 and 14.6.

**Expected Type Values:**

- `balance`
- `income`
- `expense`
- `biggestExpense`

**Emits:**

None.

**Display Rules:**

- Display the card title and formatted amount.
- Display a different SVG icon based on `type`.
- Use teal styling for balance.
- Use green styling for income.
- Use red styling for expense.
- Use yellow styling for biggest expense.
- Apply responsive Tailwind CSS classes for different screen sizes.

The card list and its order are built in `App.vue`. See Section 4.6.

**Related Known Issues:** 7.7 and 7.11 are resolved; see Sections 14.8 and 14.6, respectively.

## 3.5 SpendingChart.vue

**Purpose:**

Displays spending trends by category using a Doughnut Chart.

**Props:**

| Property         | Data Type | Required | Description                                         |
| :--------------- | :-------- | :------- | :-------------------------------------------------- |
| `categoryTotals` | Object    | Yes      | Expense totals grouped by category, stored in cents |

**Expected Data Structure:**

```js
{
  Food: 15000,
  Transport: 5000,
  Study: 10000,
  Other: 8000
}

```

- Object keys represent category names.
- Object values represent expense totals in integer cents.

**Emits:**

None.

**Dependencies:**

- `Doughnut` from `vue-chartjs`.
- Chart.js for chart rendering.
- Registers `ArcElement`, `Tooltip`, and `Legend`.
- Uses `computed()` from Vue to prepare reactive chart data.
- `formatMoney()` from `@/utils/money` for tooltip amounts.

**Chart Display Rules (current Vue implementation):**

- Use category names as chart labels.
- Use category totals (in cents) as chart dataset values.
- Display the chart legend at the bottom. No other legend options are configured.
- The tooltip label callback returns `` ` ${context.label}: ${formatMoney(context.raw)}` ``, i.e. `Category: $X.XX` (with a leading space). `context.raw` is the category total in cents; `formatMoney()` performs the cents-to-dollars formatting.
- The chart is responsive with `maintainAspectRatio: false`.
- Each segment uses a black (`#000000`) 2px border.

**Current Color Map (Vue):**

| Category    | Color     | Notes                                                     |
| :---------- | :-------- | :-------------------------------------------------------- |
| `Food`      | `#0f766e` | Matches Vanilla                                           |
| `Transport` | `#facc15` | Matches Vanilla                                           |
| `Study`     | `#57534e` | Matches Vanilla                                           |
| `Utilities` | `#3b82f6` | Unused: `Utilities` is not a current expense category     |
| (fallback)  | `#a3a3a3` | Used for any category without an entry, including `Other` |

- The Vue color map has no `Other` entry, so `Other` renders with the fallback gray `#a3a3a3`.
- The Vanilla implementation used `Other: '#D6D3D1'`.
- The missing `Other` color is a **migration regression**. See Section 8.4.

**Empty State:**

- Show `No expenses yet` when `categoryTotals` is empty.
- Display the Doughnut Chart when category data exists.

**Related Known Issues and Gaps:** 8.1, 8.4. (7.6 is resolved; see Section 14.5.)

Do not assume the chart has full accessibility or reduced-motion support until these gaps are addressed.

## 3.6 App.vue

**Purpose:**

Main Parent Component. Manages the application's transaction data, filtering state, derived data, and communication with child components.

### State Management

- `transactions`: Ref Array containing all income and expense transactions. Currently seeded with seven hardcoded transactions (IDs `1`–`6` and `8`).
- `selectedType`: Ref String (`'all'`, `'income'`, or `'expense'`). Initial value `'all'`.
- `selectedCategory`: Ref String (`'all'` or a category name). Initial value `'all'`.

### Computed Properties

- `summary`: Calculates balance, income, expenses, and transaction count using `summarize()`.
- `biggestExpenseTransaction`: Finds the largest expense using `biggestExpense()`.
- `summaryCards`: Builds the data required by SummaryCard components. See Section 4.6.
- `availableCategories`: Returns categories based on the selected transaction type.
- `filteredTransactions`: Filters transactions by selected type and category.
- `spendingCategoryTotals`: Calculates expense totals grouped by category using `categoryTotals()`.

### Watchers

- Watches `selectedType`.
- Checks whether the selected category remains in `availableCategories` when the transaction type changes; resets `selectedCategory` to `'all'` only if it is no longer available. See Section 14.11.
- The watcher callback takes no parameters and contains no logging. (The former debug logs were removed; see Section 14.4.)

### Functions

- `addTransaction(newTx)`: Generates a new ID, combines it with the transaction payload, and pushes the new transaction onto `transactions.value`.

ID generation: the highest existing `id` plus one. The sample data contains non-sequential IDs, so do not assume that IDs are consecutive.

**Spread order:**

The transaction is built as `{ ...newTx, id: nextId }`. Because `id` comes after the spread, the generated ID always takes precedence over any `id` supplied in the payload. Keep this order when modifying `addTransaction()`.

History: up to and including commit `93c4423`, the order was `{ id: nextId, ...newTx }`, which would have let a payload `id` override the generated ID. The fix was committed in `cbae9a4` (`Finalize Vue migration documentation`).

### Child Components and Contracts

- `AppHeader.vue`: No props are passed and no events are listened to by `App.vue`.
- `SummaryCard.vue`: Props: `title`, `amount`, `type`. Rendered multiple times using `v-for` with `:key="card.id"`.
- `TransactionList.vue`: Props: `transactions`, `hasAnyTransactions` (passed as `transactions.length > 0`).
- `TransactionForm.vue`: No props; emits `add-transaction` with `{ note, amountCents, category, type, date }`.
- `SpendingChart.vue`: Props: `categoryTotals`.
- `AppFooter.vue`: No props are passed and no events are listened to by `App.vue`.

### Data Flow Rules

- `App.vue` owns the main transaction state.
- Parent-to-child communication uses Props.
- Child-to-parent communication uses Emits.
- Derived UI data should be calculated using computed properties.
- Keep transaction amounts as integer cents in the data layer.
- Do not duplicate the existing TransactionForm or replace its event name and payload contract without an approved migration.

**Related Known Issues:** 7.9. (7.2 and 7.5 are resolved; see Sections 14.2 and 14.4.) **Related Migration Gap:** 8.2 is resolved; see Section 14.11.

---

# 4. Data Model and Business Logic

## 4.1 Transaction Data Model

The current transaction data structure is:

```js
{
  id: 1,
  note: 'Example transaction',
  amountCents: 15000,
  category: 'Food',
  type: 'expense',
  date: '2026-01-01'
}

```

Expected fields:

- `id`: Unique transaction identifier (Number).
- `note`: Transaction description.
- `amountCents`: Integer amount in cents.
- `category`: Transaction category.
- `type`: `income` or `expense`.
- `date`: Date string in `YYYY-MM-DD` format.

Preserve this data structure unless a deliberate and approved migration is required.

**ID generation — Vue vs Vanilla:**

- Vue: highest existing `id` plus one (`App.vue` → `addTransaction`).
- Vanilla: `Date.now()`.

## 4.2 Financial Data Rules

- Store transaction amounts as integer cents using `amountCents`.
- Never use floating-point dollar values as the source of truth for financial calculations.
- Convert cents to formatted currency only when displaying amounts.
- Validate user input before adding transactions.
- Ensure that the final stored amount is a positive integer number of cents.
- Reuse existing money utilities when appropriate.

**Chart amounts — Vue vs Vanilla:**

- Vue passes category totals to the chart in **cents**; the tooltip callback formats them with `formatMoney()`.
- Vanilla passed **dollar** values (`total / 100`) to the chart.

## 4.3 Transaction Categories

Category lists are defined once in `frontend/src/utils/categories.js` (see Section 4.7). The values and order are identical to Vanilla's `categoriesByType`:

**Income categories:**

- Salary
- Freelance
- Business
- Gift

**Expense categories:**

- Food
- Transport
- Study
- Other

Important notes:

- `Utilities` is not a current category, even though it appears in the SpendingChart color map. See Section 3.5.
- `App.vue` and `TransactionForm.vue` both import `incomeCategories` and `expenseCategories` from `@/utils/categories`. Neither component defines its own category arrays.
  - `App.vue` uses them in its `availableCategories` computed property for the category filter (income list, expense list, or `[...incomeCategories, ...expenseCategories]` for `'all'`).
  - `TransactionForm.vue` uses them in its `availableCategories` computed property for the category `<select>` (income list for `income`, otherwise the expense list).
- The default/reset category values in `TransactionForm.vue` (`'Food'` and `'Salary'`) are still hardcoded strings, not read from the shared arrays. They currently match the first item of each list; keep them in sync if the lists change.
- Vanilla also defines both lists once, but as a single `categoriesByType` object with `income` and `expense` keys. The Vue module uses two named arrays instead.
- Add or rename categories only in `utils/categories.js`. Existing transactions store the category as a plain string, so renaming a category does not update existing data.

## 4.4 Date Handling

The form does not currently provide a date input.

**Date creation** (`TransactionForm.vue`):

```js
date: getLocalDateString(),

```

- `getLocalDateString()` (from `utils/date.js`) returns the user's **local** calendar date as `YYYY-MM-DD`.
- Previously the form used `new Date().toISOString().slice(0, 10)`, which returns the **UTC** date and could differ from the local calendar date by one day. Vanilla still uses that UTC expression; the Vue fix is described in Section 14.9.

**Date display** (`formatDate()` in `utils/date.js`):

- Splits the `YYYY-MM-DD` string and builds the date with `new Date(year, month - 1, day)`, i.e. as a **local** date.
- Formats it with `Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })`, e.g. `Nov 1, 2026`.

Date creation and date display now both use the local calendar date.

Consider local date handling when improving transaction date behavior. Do not introduce a date picker unless explicitly requested.

## 4.5 Filtering Logic

- Filter state values in Vue use lowercase `'all'`. Vanilla used `'All'`.
- `filteredTransactions` applies `filterByType()` when `selectedType !== 'all'`, then `filterByCategory()` when `selectedCategory !== 'all'`.
- `availableCategories` returns the income list, the expense list, or both combined when the type is `'all'`.
- Changing the type preserves the selected category when it remains available; otherwise it resets to `'all'`, matching Vanilla behavior. See Section 14.11.

## 4.6 Summary Cards

`App.vue` builds four summary cards, in this order:

| Order | `id` / `type`    | Title           | Amount source                                                            |
| :---- | :--------------- | :-------------- | :----------------------------------------------------------------------- |
| 1     | `balance`        | Balance         | `formatMoney(summary.balanceCents)`                                      |
| 2     | `income`         | Income          | `formatMoney(summary.incomeCents)`                                       |
| 3     | `expense`        | Expense         | `formatMoney(summary.expensesCents)`                                     |
| 4     | `biggestExpense` | Biggest Expense | `formatMoney(biggestExpenseTransaction.amountCents)` or `formatMoney(0)` |

When there is no expense transaction (`biggestExpense()` returns `null`), the Biggest Expense card uses `formatMoney(0)`, which displays `$0.00`. All four card amounts are produced by the shared `formatMoney()` utility. See Section 14.7.

## 4.7 Utility Functions

### `categories.js`

The **single source of truth** for income and expense category definitions.

- `incomeCategories`: Named export. `Object.freeze(['Salary', 'Freelance', 'Business', 'Gift'])`.
- `expenseCategories`: Named export. `Object.freeze(['Food', 'Transport', 'Study', 'Other'])`.

Important notes:

- Both arrays are frozen. Mutating them (for example `push` or `sort`) throws a `TypeError` in module (strict-mode) code. Copy the array first (`[...incomeCategories]`) if a modified list is needed.
- Imported by `App.vue` and `TransactionForm.vue` via `@/utils/categories`.
- Do not redefine category arrays inside components.

### `money.js`

- `formatMoney(cents)`: Formats cents as a dollar string with two decimals, e.g. `450` → `$4.50`. Negative values are prefixed with `-`.

### `date.js`

- `formatDate(dateString)`: Formats a `YYYY-MM-DD` string for display. See Section 4.4.
- `getLocalDateString(date = new Date())`: Returns the **local** calendar date of `date` as `YYYY-MM-DD` (using `getFullYear()`, `getMonth()`, and `getDate()` with zero-padding). Used by `TransactionForm.vue` to set the date of new transactions. Do not replace it with `toISOString()`, which returns the UTC date. See Section 14.9.

### `transactions.js`

- `totalCents()`
- `filterByCategory()`
- `filterByType()`
- `summarize()`: Returns `incomeCents`, `expensesCents`, `balanceCents`, and `transactionCount`.
- `removeTransaction()`
- `biggestExpense()`: Returns the largest expense transaction, or `null` if there are no expenses.
- `categoryTotals()`: Returns expense totals grouped by category, in cents. Income is excluded.

Important notes:

- `summarize()` returns `transactionCount`, but the UI does not currently display it.
- `removeTransaction()` exists but is not used by the UI. It is only exercised by `transactions.check.js`.
- Do not describe Delete Transaction as an implemented UI feature just because the utility exists.

Always inspect the actual utility implementation before changing or relying on its behavior.

---

# 5. Technology Stack and Configuration

## 5.1 Technology Stack

Version ranges from `frontend/package.json`, and resolved versions from `frontend/pnpm-lock.yaml` (`lockfileVersion: '9.0'`) at the time of the last audit:

| Package                    | Range in `package.json` | Resolved in lockfile |
| :------------------------- | :---------------------- | :------------------- |
| `vue`                      | `^3.5.46`               | `3.5.47`             |
| `chart.js`                 | `^4.6.3`                | `4.6.3`              |
| `vue-chartjs`              | `^5.3.7`                | `5.3.7`              |
| `vite` (dev)               | `^8.4.0`                | `8.4.1`              |
| `@vitejs/plugin-vue` (dev) | `^6.0.11`               | `6.1.1`              |
| `tailwindcss` (dev)        | `^4.3.5`                | `4.3.5`              |
| `@tailwindcss/vite` (dev)  | `^4.3.5`                | `4.3.5`              |
| `prettier` (dev)           | `^3.10.2`               | `3.10.2`             |

- Language: JavaScript (ES modules; `"type": "module"`).
- Package manager: pnpm.

Do not assume these versions are still current after dependency changes. Check `package.json` and the lockfile before making dependency decisions.

## 5.2 Package Scripts

`frontend/package.json` scripts:

| Script    | Command        |
| :-------- | :------------- |
| `dev`     | `vite`         |
| `build`   | `vite build`   |
| `preview` | `vite preview` |

There is no `test`, `lint`, or `format` script. Note that `build` writes a `dist/` folder.

## 5.3 Vite and Path Alias

`frontend/vite.config.js` registers the `vue()` and `tailwindcss()` plugins and defines the `@` alias pointing to `frontend/src/`.

The alias is configured in:

- `frontend/vite.config.js` (`resolve.alias`)
- `frontend/jsconfig.json` (`compilerOptions.paths` for editor support)

Example:

```js
import SomeComponent from '@/components/SomeComponent.vue';
```

Use the existing alias convention instead of introducing different import styles unnecessarily. (Currently `TransactionList.vue` imports `TransactionItem.vue` with a relative path, and `transactions.check.js` uses relative imports so it can run directly under Node.)

## 5.4 Tailwind CSS

Tailwind CSS v4 is integrated using the `@tailwindcss/vite` plugin. There is no `tailwind.config.js`.

The global stylesheet `frontend/src/style.css` loads Tailwind using:

```css
@import 'tailwindcss';
```

Use Tailwind utility classes for component styling and follow the existing design conventions (black 2px borders, offset black box shadows such as `shadow-[4px_4px_0_#000]`, neutral palette).

## 5.5 Prettier and Editor Settings

Prettier configuration file: `frontend/.prettierrc.json`

- `singleQuote: true`
- `semi: true`
- `tabWidth: 2`
- `useTabs: false`
- `trailingComma: "all"`

The root `.vscode/settings.json` enables `editor.formatOnSave` and sets Prettier (`esbenp.prettier-vscode`) as the default formatter for HTML, CSS, JavaScript, Vue, and JSON files.

Follow the existing formatting configuration when editing files.

---

# 6. Project Rules

## 6.1 Coding Standards

- Use Vue 3 Composition API with `<script setup>`.
- Use JavaScript, not TypeScript, unless explicitly requested.
- Use `ref()` for reactive state.
- Use `computed()` for derived state.
- Use `watch()` when side effects are needed in response to reactive state changes.
- Use Vue Props for parent-to-child communication.
- Use Vue Emits for child-to-parent communication.
- Use Tailwind CSS utility classes for styling.
- Follow the existing project structure and coding conventions.
- Reuse existing components and utilities whenever possible.
- Avoid unnecessary code duplication.
- Keep components focused on their responsibilities.
- Use meaningful variable and function names.
- Remove unused imports and debugging logs when appropriate.

## 6.2 Component and Architecture Rules

- Keep `App.vue` responsible for the main application state.
- Preserve existing Props and Emits contracts.
- Do not create duplicate components when an existing component can be reused.
- Do not move state between components without considering data flow.
- Do not introduce a global store or router unless the task requires it and approval is obtained.
- Keep reusable business logic in appropriate utility files.
- Inspect existing code before deciding where new functionality belongs.

## 6.3 Data and Financial Rules

- Store transaction amounts as integer cents using `amountCents`.
- Never use floating-point dollar values as the source of truth for financial calculations.
- Convert cents to formatted currency only when displaying amounts.
- Preserve the existing transaction data structure and component contracts.
- Validate user input before adding new transactions.
- Ensure that rounding cannot produce a stored transaction amount of zero cents.
- Avoid duplicating category definitions.
- Reuse existing formatting utilities where appropriate.

## 6.4 UI and UX Rules

- Preserve the existing visual design unless a redesign is explicitly requested.
- Preserve responsive behavior across mobile, tablet, and desktop.
- Preserve existing functionality during migration.
- Consider accessibility when modifying interactive elements.
- Use appropriate HTML semantic elements and attributes.
- Support reduced-motion preferences for animated visualizations.
- Provide meaningful descriptions for screen readers where visual content conveys important information.
- Do not introduce unnecessary UI changes.

## 6.5 Dependency Rules

- Do not introduce new libraries, frameworks, or tools without explaining why and receiving approval.
- Prefer existing dependencies and utilities when they satisfy the requirement.
- Remove unused dependencies only after checking whether they are used elsewhere.
- Use pnpm for package management.

---

# 7. Known Issues and Technical Debt

The following issues were identified during source-code reviews and re-verified in the second documentation audit. Unless marked **RESOLVED**, they **still exist** in the current source code. Resolved issues keep their number here as a short stub so references stay stable; full details are in Section 14.

They describe the current implementation and are not intended behavior. Do not silently ignore them when working on related features. Fix them only when the relevant task is approved, and update this section afterwards.

Classification legend:

- **Migration regression**: Vanilla behaved correctly; the Vue version lost that behavior.
- **Inherited from Vanilla**: The same issue exists in the Vanilla implementation.
- **Code quality / maintainability issue**: Introduced in or specific to the Vue code, with no user-facing parity loss.
- **Existing issue**: Present in the Vue code; no Vanilla counterpart was compared.

Line numbers are approximate and may shift as files change.

## 7.1 Transaction Amount Validation — RESOLVED (`e974b01`)

Former migration regression: the form validated the raw decimal amount before converting it to cents, so `0.004` could produce `amountCents: 0`. Fixed in commit `e974b01`. See Section 14.1.

## 7.2 Category Definition Duplication — RESOLVED (`a239b2a`)

Former code maintainability issue: the income and expense category arrays were defined separately in `App.vue` and `TransactionForm.vue`. They are now defined once in `frontend/src/utils/categories.js`. See Section 14.2.

## 7.3 Category Variable Typo — RESOLVED (`a239b2a`)

Former code quality issue: `TransactionForm.vue` named its expense array `expenseCateogries`. The local array was removed and the component now uses the shared `expenseCategories` export. See Section 14.3.

## 7.4 UTC Date Generation — RESOLVED (`320e68d`)

Former runtime bug, inherited from Vanilla. `TransactionForm.vue` created the transaction date with `new Date().toISOString().slice(0, 10)`, which returns the **UTC** calendar date. Near midnight it could store the wrong local day (for example, 00:00–06:59 local in UTC+7 was stored as the previous day). The form now uses `getLocalDateString()` from `frontend/src/utils/date.js`, which returns the local calendar date as `YYYY-MM-DD`. 21 new time-zone checks pass (33/33 in total), the old UTC expression fails 9 of the 15 date cases, the production build passes, and browser verification passed (confirmed by the developer). The Vanilla implementation is unchanged and keeps the old UTC behavior. Fixed in commit `320e68d`. See Section 14.9.

## 7.5 Debugging Logs — RESOLVED (`7936c47`)

Former code quality issue: debug `console.log` calls in the `App.vue` and `TransactionForm.vue` watchers, one of which wrapped the form's category reset assignment. The logs were removed and the reset is now a standalone statement. See Section 14.4.

## 7.6 SpendingChart Tooltip Formatting and Unused Import — RESOLVED (`152a847`)

Former code quality issue in `frontend/src/components/SpendingChart.vue`: the unused `plugins` import from `chart.js` was removed, and the tooltip now reuses `formatMoney()` instead of formatting with `/ 100` and `toFixed(2)`. See Section 14.5.

Accessibility, reduced-motion, color, and legend differences remain open migration gaps; see Sections 8.1 and 8.4.

## 7.7 SummaryCard Static/Dynamic Color Conflict — RESOLVED (`50ba190`)

Former migration regression in `frontend/src/components/SummaryCard.vue`: the amount `<p>` combined a static `text-teal-700` class with the dynamic color class, so the Income and Expense amounts rendered teal instead of green and red. The static class was removed; the dynamic `:class` logic is unchanged. Automated checks and browser verification passed. See Section 14.8.

## 7.8 TransactionItem `:class="transaction.date"` Binding — RESOLVED (`1061434`)

Former binding error in `frontend/src/components/TransactionItem.vue`: the `<time>` element used `:class="transaction.date"`, which added the `YYYY-MM-DD` date string as a CSS class token and left the element without a `datetime` attribute. Vanilla sets `date.dateTime = tx.date`, so this was a migration regression. The binding is now `:datetime="transaction.date"`; the static classes, the visible date text, and `formatDate()` are unchanged. Server-side rendering confirms all 7 seed `<time>` elements now have the correct `datetime` and no date class (7/7), the 33 existing checks pass, the build passes with unchanged CSS, and browser verification passed (4/4). Fixed in commit `1061434`. See Section 14.10.

## 7.9 Missing ARIA Target IDs — Migration regression

These `aria-labelledby` attributes reference IDs that do not exist in the Vue templates:

- `type-filter-label` (`App.vue`, type filter group)
- `category-filter-label` (`App.vue`, category filter group)
- `form-type-label` (`TransactionForm.vue`, type selector group)

The only `id` attributes in the Vue templates are `note`, `amount`, and `category`. Vanilla's `index.html` defines all three label IDs on the corresponding `<p>` elements.

Expected improvement:

- Add matching IDs to the appropriate label elements or update the references.
- Verify that interactive controls have accessible names.

## 7.10 TransactionForm Copy and `Luch` Typo — Inherited from Vanilla

File: `frontend/src/components/TransactionForm.vue`

- The heading `Add an expense` and description `Record a new expense` refer only to expenses, although the form supports income as well.
- The note placeholder is `Luch or Monthly salary` (typo for `Lunch`).

Both texts are identical in `vanilla/index.html`.

Expected improvement:

- Use wording that accurately describes both transaction types.
- Correct the placeholder typo.

## 7.11 Unused SummaryCard `id` Prop — RESOLVED (`25f47fd`)

Former existing issue: `SummaryCard.vue` declared a required `id` prop that it never used. The unused prop declaration was removed from `SummaryCard.vue`, and `:id="card.id"` was removed from the `<SummaryCard>` usage in `App.vue`. `:key="card.id"` and all four `id` fields in `summaryCards` were retained; `:key` is Vue's list identity, not a component prop, so it did not need to be removed. See Section 14.6.

## 7.12 Hardcoded `'$0.00'` Fallback — RESOLVED (`c9cdfda`)

Former code quality issue in `frontend/src/App.vue` (`summaryCards`): the Biggest Expense card used the literal string `'$0.00'` when there was no expense. It now uses `formatMoney(0)`. `formatMoney` was already imported in `App.vue`, so no import was added. The visible output is unchanged (`$0.00`). See Section 14.7.

---

# 8. Migration Gaps: Vanilla JavaScript vs Vue 3

The Vanilla implementation is the reference for checking whether the migration preserves the original functionality and user experience.

The following differences were verified by comparing `vanilla/app.js` and `vanilla/index.html` with the current Vue source. Migration regressions that are code-level bugs (7.7 SummaryCard amount colors, 7.8 TransactionItem `datetime` binding, 7.9 ARIA IDs) are described in Section 7. The former 7.1 amount-validation regression is resolved; see Section 14.1.

## 8.1 Chart Accessibility and Reduced Motion

Vanilla chart (`renderCategoryChart()` in `vanilla/app.js`):

- Sets `role="img"` on the chart canvas.
- Sets a computed `aria-label` in the format `Expenses by category: <Category>: <formatMoney(total)>, ...` (one entry per category, joined with `, `), or `Expenses by category: no expense data yet.` when there are no expenses.
- Reads `window.matchMedia('(prefers-reduced-motion: reduce)')` and sets `animation.duration` to `0` when reduced motion is preferred (otherwise `1000`, the Chart.js default).

Current Vue chart (`SpendingChart.vue`):

- No `role` or `aria-label` on the chart.
- No `animation` option and no reduced-motion handling.

## 8.2 Category Filter Reset Behavior — RESOLVED (see Section 14.11)

- Original Vanilla behavior: when the transaction type changes, keep the selected category if it is still available for the new type; otherwise reset it to `'All'`.
- Original Vue behavior reset `selectedCategory` to `'all'` on every `selectedType` change, even when the category remained valid. This was a migration behavior gap.
- Vue now checks `availableCategories.value.includes(selectedCategory.value)` and resets to `'all'` only when the selected category is unavailable. See Section 14.11 for the fix and reported verification.

## 8.3 Transaction Success Feedback

- Vanilla displays a green `Transaction added successfully.` message after a successful submission (it switches the message element from `text-red-700` to `text-green-700`).
- Vue does not provide equivalent success feedback. `TransactionForm.vue` clears `formMessage` after submission, and the message element always uses red styling (`text-red-700`).

## 8.4 Chart Colors and Legend Styling

Colors:

- Vanilla color map: `Food`, `Transport`, `Study`, and `Other: '#D6D3D1'`.
- Vue color map: `Food`, `Transport`, `Study`, and an unused `Utilities: '#3b82f6'`. `Other` falls back to `#a3a3a3`. See Section 3.5.

Legend:

- Vanilla customizes legend labels: text color `#171717`, Tailwind's default sans-serif font family stack, font size `13`, font weight `600`, and `boxWidth` / `boxHeight` of `12`.
- Vue only configures `legend.position: 'bottom'`.

## 8.5 Closed: `monthlySummary`

`monthlySummary` (and `totalExpense`) are defined in `vanilla/app.js`, but their only other references are in **commented-out** check code. They are not used by the Vanilla UI.

Therefore `monthlySummary` is **not** a user-facing migration gap and should not be described as a missing Vue feature. Implement a monthly summary only if it is explicitly requested as a new feature.

## 8.6 General Migration Rule

When migrating or modifying functionality:

1. Inspect the corresponding Vanilla implementation.
2. Inspect the current Vue implementation.
3. Identify differences in behavior and user experience.
4. Determine whether each difference is intentional or an accidental regression.
5. Explain proposed changes before modifying important behavior.
6. Verify the result after implementation.

Do not blindly copy Vanilla JavaScript code into Vue components. Adapt the behavior to Vue 3 Composition API and the existing project architecture.

---

# 9. Testing and Verification

## 9.1 Current Testing Status

The project does not currently have a configured automated test runner, and no `package.json` script runs tests.

### Manual check script: `frontend/src/utils/transactions.check.js`

- Imports `totalCents`, `filterByType`, `summarize`, `removeTransaction`, `biggestExpense`, `categoryTotals`, `formatMoney`, and `getLocalDateString` using relative paths.
- Runs 33 checks and prints `✓` or `✗` with the check name for each:
  - 12 transaction and money checks against a 4-item sample list.
  - 21 `getLocalDateString()` checks in five time zones (Section 14.9). The script switches `process.env.TZ` at runtime, checks that each zone's offset is active, and restores the original `TZ` afterwards.

Run it from the `frontend/` directory:

```powershell
node src/utils/transactions.check.js

```

Verified (second audit; check count updated with Issue 7.4):

- Node v22.21.1 runs the script successfully.
- All 33 checks pass.
- The process exits with code `0`.
- Results are printed to the console only; the script writes no files.

Limitations:

- It is a manually written check script, not a formal test framework.
- A failing check only prints `✗`; the script does not set a non-zero exit code.
- It is therefore not CI-ready.

Do not describe the project as having an automated testing framework unless one is actually configured.

## 9.2 Verification Rules

After implementing a change:

- Inspect the modified source files.
- Verify that existing component contracts remain correct.
- Check for console errors.
- Run the relevant development or build commands.
- Run `transactions.check.js` when utility logic in `utils/` changes.
- Test the affected UI behavior manually when appropriate.
- Check responsive behavior if UI layout is affected.
- Compare against the Vanilla implementation when migration behavior is involved.
- Update this file when the actual project structure or implementation changes.

Current frontend commands should be verified from `frontend/package.json`.

The project uses pnpm and PowerShell.

---

# 10. Git and Repository Rules

- Keep project changes organized and focused.
- Use meaningful commit messages.
- Review `git status` before committing.
- Review changed files before committing.
- After staging, run `git diff --cached --stat` and check that the list of files and the number of changed lines match the intended task.
- Then review the full staged diff with `git diff --cached`, line by line.
- Confirm that every staged change belongs to the intended task. Unstage or remove anything else (for example temporary test edits or commented-out code) before committing.
- Never rely on the diff summary alone. A one-line fix that shows dozens of changed lines in `--stat` must be investigated before committing.
- Do not commit generated files or unrelated changes unless intentionally required.
- Keep `CLAUDE.md` synchronized with the actual project.
- Do not assume that a file has been committed or pushed without checking Git status and command results.

The repository state can change between sessions. Always inspect the current Git state instead of relying on an old status report.

---

# 11. AI Development Rules

AI coding assistants must follow these instructions when working on this project.

## 11.1 Before Making Changes

1. Read this `CLAUDE.md` file.
2. Inspect the relevant project directories and source files.
3. Understand the existing component tree and contracts.
4. Identify existing components, utilities, and logic that can be reused.
5. Check whether the requested functionality already exists.
6. Explain the proposed approach before making significant architectural changes.

## 11.2 While Making Changes

- Do not replace existing working features with simplified implementations.
- Do not create duplicate components or unnecessary dependencies.
- Do not change Props, Emits, or data structures without checking their dependencies.
- Do not introduce new libraries, frameworks, or tools without explaining why and receiving approval.
- Preserve existing UI, responsive behavior, functionality, and component contracts unless a change is explicitly requested.
- Follow Vue 3 Composition API with `<script setup>`.
- Follow the existing JavaScript and Tailwind CSS conventions.
- Keep financial values in integer cents.
- Do not invent project details or assume unverified implementations.

## 11.3 After Making Changes

1. Explain the important changes and their purpose.
2. Verify the implementation against the existing project.
3. Check for regressions in related components.
4. Run appropriate build or verification commands.
5. Report any remaining issues or unverified behavior.
6. Update `CLAUDE.md` to reflect the actual implementation.
7. Keep the project documentation consistent with the current codebase.

## 11.4 Teaching and Explanation

When explaining code or helping with development:

- Explain important concepts step by step.
- Preserve English technical terms where appropriate.
- Explain why a change is necessary, not just what code to paste.
- Avoid unnecessary complexity.
- Do not skip important implementation steps.
- Help the developer understand and verify the code rather than blindly copying AI-generated solutions.

## 11.5 AI Agent Working Protocol

This protocol applies to **every** task in this project: bug fixes, refactoring, documentation updates, and new features. It extends Sections 11.1–11.3 and Section 10.

### C1. Always Read Project Context First

At the beginning of every task:

1. Read `CLAUDE.md`.
2. Inspect the relevant source files.
3. Check `git status` and the current branch.
4. Review relevant recent commits when necessary.
5. Understand the existing architecture and conventions before changing code.
6. Do not assume previous task results are still accurate without checking the current source.

### C2. Understand Before Implementing

Before editing:

1. Identify the actual problem or feature requirement.
2. Trace the relevant data flow and component relationships.
3. Explain the proposed change briefly.
4. Identify possible regression risks.
5. Keep changes minimal and within the approved scope.

Do not refactor unrelated code or silently change existing behavior.

### C3. Mandatory Verification After Every Fix or Feature

After implementing any bug fix or feature:

1. Run the relevant automated checks (currently `node src/utils/transactions.check.js` from `frontend/`; see Section 9).
2. Run `pnpm build` from `frontend/`.
3. Start the local development server (`pnpm dev`) when browser testing is applicable.
4. Use Claude in Chrome through the Claude Code browser integration to test the actual running application.
5. Test the affected functionality and relevant regression scenarios.
6. Inspect the rendered UI.
7. Check the browser Console for errors and warnings.
8. Check relevant interactions, form validation, and responsive behavior when applicable.
9. Compare the actual behavior with the expected result.

Browser testing is a required part of the normal workflow, not an optional step to skip merely because the build passes.

### C4. Claude in Chrome Browser Testing

Use the official Claude in Chrome browser extension for real browser verification.

When working in Claude Code:

- Check whether the Chrome integration is available in the current session.
- Use `/chrome` to inspect or establish the connection if needed.
- Use the connected Chrome browser to open the local application.
- Navigate and interact with the actual rendered application.
- Read Console errors and inspect DOM state when useful.
- Verify the affected UI and user flow.
- Capture or describe visual evidence where possible.

If the Chrome integration is unavailable:

- Explain why it is unavailable.
- Do not claim that browser testing was completed.
- Complete all available automated checks and build verification.
- Report Browser Verification as `NOT PERFORMED`.
- Explain exactly which manual test remains.

Never fabricate screenshots, browser results, Console output, or successful interactions.

Server-side rendering checks (Vite `ssrLoadModule` + `vue/server-renderer`) are useful automated evidence of rendered markup, but they are **not** browser verification: they do not show computed styles, interactions, or Console output.

### C5. Test Quality and Safety

- Use realistic test data.
- Avoid destructive actions on real user data.
- Do not submit external forms, make purchases, or publish information.
- Use local development data for CRUD testing.
- Clean up temporary test data and temporary test edits after verification.
- Do not leave temporary changes in the project (for example commented-out seed data; see Section 14.7).
- Distinguish automated tests, browser tests, and manual tests in the report.

### C6. Git and Change Control

Before and after every task:

1. Check `git status`.
2. Identify exactly which files are expected to change.
3. Inspect `git diff --stat`.
4. Inspect the full `git diff`.
5. Investigate unexpectedly large diffs.
6. Remove unintended changes and temporary test edits.
7. Never stage unrelated files.

Never commit, push, reset, revert, amend, or force-push unless the developer explicitly authorizes that specific Git operation.

Do not overwrite the developer's changes.

### C7. Documentation and Project History

After completing a task:

- Update the relevant section in `CLAUDE.md`.
- Record the actual implementation and verification results.
- Record unresolved issues and limitations honestly.
- Record commit hashes only after the commits exist.
- Keep the project file tree and technical documentation accurate.
- Do not mark an issue as resolved until the required verification is complete.

### C8. Required Completion Report

At the end of every task, provide:

1. **Task Summary** — what was fixed or implemented.
2. **Files Changed** — exact file paths and purpose.
3. **Implementation Details** — what changed and why.
4. **Automated Verification** — commands and actual results.
5. **Production Build** — actual result.
6. **Browser Verification** — browser used, tested flows, visual results, and Console results.
7. **Regression Checks** — what existing behavior was checked.
8. **Documentation** — which sections of `CLAUDE.md` were updated.
9. **Git Status** — staged, unstaged, committed, and pushed status.
10. **Remaining Issues** — anything not verified or still unresolved.

Use these status labels accurately:

- `PASS`
- `FAIL`
- `NOT PERFORMED`
- `NEEDS REVIEW`

Do not claim a task is fully complete if a required verification step has not been performed.

---

# 12. Development Environment

- Operating System: Windows
- Terminal: PowerShell
- Package Manager: pnpm
- Node.js: v22.21.1 was used during the last audit (no version is pinned in the project)
- Frontend Project Directory: `frontend/`
- Use pnpm for package management.
- Run commands from the appropriate project directory.
- Follow the existing project configuration and conventions.

---

# 13. Context Maintenance

`CLAUDE.md` is the living source of project context for AI coding assistants.

Whenever a new feature, component, utility, dependency, configuration, or architectural change is added or modified:

1. Inspect the actual project files to understand what changed.
2. Update the relevant section of this file.
3. Add new component responsibilities, Props, Emits, data structures, and dependencies when applicable.
4. Update the Component Tree if components are added, removed, or reorganized.
5. Update Technology Stack and Coding Standards if new tools or conventions are introduced.
6. Update Known Issues when issues are fixed or newly discovered. When an issue is fixed, reduce its Section 7 entry to a `RESOLVED` stub and record the details in Section 14.
7. Update Migration Gaps when feature parity changes.
8. Remove or revise outdated information.
9. Never document code that has not been verified.

**The actual source code is the authority for implementation details.**

When this document conflicts with the current source code, inspect the source, identify the discrepancy, and update the documentation rather than blindly following outdated information.

Keep this file accurate, concise where possible, and useful for future development sessions.

---

# 14. Resolved Issues and Lessons Learned

Issues that were previously listed in Section 7 and have since been fixed. Keep these entries so future changes do not reintroduce the same bugs.

## 14.1 TransactionForm Amount Validation — RESOLVED

- **Former Known Issue:** 7.1 (classified as a migration regression)
- **File:** `frontend/src/components/TransactionForm.vue`
- **Commit:** `e974b01` — `Fix transaction amount validation` (pushed to `origin/master`)

**Original problem:**

- `validateForm()` checked the raw decimal input (`Number(amount.value) <= 0`) **before** converting it to cents.
- `handleSubmit()` then converted separately with `Math.round(Number(amount.value) * 100)`.
- A small positive value such as `0.004` passed validation but rounded to `0` cents, so a transaction with `amountCents: 0` could be emitted.
- The Vanilla implementation did not have this bug: it computed `amountCents` first and rejected `amountCents <= 0`.

**Fix:**

- `handleSubmit()` calculates `amountCents` **before** validation.
- `validateForm(amountCents)` rejects the amount unless `Number(amount.value)` is finite (`Number.isFinite`) and `amountCents > 0`.
- The same converted `amountCents` value is reused in the emitted `add-transaction` payload, so validation and the payload can no longer disagree.
- The form reset after submission now uses separate assignment statements instead of a Comma Operator expression.
- The user-facing error message is unchanged: `Please enter a valid amount.`

**Verification:**

- `git diff --check` passed for the fix commit.
- The developer ran `pnpm dev` and completed manual UI testing of the form. (Reported by the developer; there are no automated UI tests.)

**Lessons learned:**

- Validate the value that will actually be stored, not an intermediate representation. For money, that means validating integer cents after rounding.
- Convert user input once and reuse the result; do not repeat the conversion in validation and in the payload.
- Compare with the Vanilla implementation when touching migrated logic. This regression would have been caught by checking how Vanilla validated amounts.
- Prefer separate, explicit assignment statements over the Comma Operator for readability.

## 14.2 Category Definition Duplication — RESOLVED

- **Former Known Issue:** 7.2 (classified as a code maintainability issue)
- **Files:** `frontend/src/utils/categories.js` (new), `frontend/src/App.vue`, `frontend/src/components/TransactionForm.vue`
- **Commit:** COMMITTED — `a239b2a` (`Extract shared category constants`)

**Original problem:**

- `App.vue` and `TransactionForm.vue` each defined their own `incomeCategories` and expense category arrays.
- The values and order happened to match, but nothing enforced it. A change in one file could silently diverge from the other.
- Vanilla defined the lists once, in `categoriesByType`, so this duplication was introduced during the Vue migration.

**Fix:**

- Created `frontend/src/utils/categories.js` with two frozen named exports: `incomeCategories` and `expenseCategories`.
- `App.vue` and `TransactionForm.vue` import both arrays from `@/utils/categories` and no longer define local arrays.
- Both `availableCategories` computed properties, all templates, Props, Emits, the transaction data structure, the `'Salary'` / `'Food'` defaults, and both category reset behaviors are unchanged.

**Verification:**

- A source search found no category array definitions outside `utils/categories.js`, and both components import from it.
- A Node check confirmed both arrays match `vanilla/app.js` `categoriesByType` in values and order, and that both are frozen (`push` throws a `TypeError`).
- `node src/utils/transactions.check.js`: all 12 checks passed, exit code `0`.
- `pnpm build`: succeeded (`vite v8.4.1`, 27 modules transformed).
- A server-side render of `App.vue` (Vite `ssrLoadModule` + `vue/server-renderer`) showed:
  - Form `<select>` options: `Food`, `Transport`, `Study`, `Other` (selected: `Food`).
  - App.vue category filter chips (type `all`): `All`, `Salary`, `Freelance`, `Business`, `Gift`, `Food`, `Transport`, `Study`, `Other`.
- `git diff --check` passed.
- **NOT VERIFIED (no browser testing performed):** switching the form type in the UI, adding income and expense transactions, the income/expense filter chip lists after clicking, and the filter reset to `'all'`. The code for these behaviors was not changed.

**Lessons learned:**

- When migrating, extract shared data into a module instead of copying it into each component.
- Freeze shared constant arrays so accidental in-place mutation fails loudly instead of affecting every importer.
- Keep a single definition per concept; duplicated literals tend to hide typos and drift apart.

## 14.3 Category Variable Typo — RESOLVED

- **Former Known Issue:** 7.3 (classified as a code quality issue)
- **File:** `frontend/src/components/TransactionForm.vue`
- **Commit:** COMMITTED — `a239b2a` (`Extract shared category constants`; same change as Section 14.2)

**Original problem:**

- The local expense array was named `expenseCateogries`. It worked only because the declaration and its single use in `availableCategories` shared the same misspelling.

**Fix:**

- Resolved as part of Section 14.2. The misspelled local array was deleted, and `availableCategories` now returns the imported `expenseCategories`.

**Verification:**

- A source search of `frontend/src` and `vanilla/` found no remaining `expenseCateogries` references.
- The build and checks listed in Section 14.2 passed.

**Lessons learned:**

- Removing duplication can also remove the places where typos hide. A shared, imported name is checked by the module system: a misspelled import fails the build instead of silently working.

## 14.4 Debugging Logs — RESOLVED

- **Former Known Issue:** 7.5 (classified as a code quality issue)
- **Files:** `frontend/src/App.vue`, `frontend/src/components/TransactionForm.vue`
- **Commit:** COMMITTED — `7936c47` (`Remove debugging logs from watchers`)

**Original problem:**

- `App.vue`: the `selectedType` watcher logged `Changed from:` / `Changed to:` with `oldType` and `newType` on every filter type change. Debug output only; it had no effect on behavior.
- `TransactionForm.vue`: the `type` watcher was written as `console.log((category.value = newType === 'income' ? 'Salary' : 'Food'))`. The category reset assignment was embedded inside the log call, so deleting the line would have silently removed the reset (leaving, for example, `category: 'Food'` on an income transaction).
- Both logs were shipped in the production bundle; Vite does not strip `console` calls by default.
- Vanilla had no equivalent live logs. Its form reset happens implicitly: rebuilding the `<option>` list makes the `<select>` fall back to its first option (`Salary` / `Food`).

**Fix:**

- `App.vue`: removed both logs and simplified the callback to `watch(selectedType, () => { selectedCategory.value = 'all'; })`.
- `TransactionForm.vue`: replaced the log with the standalone assignment `category.value = newType === 'income' ? 'Salary' : 'Food';`. The comment, watch source, reset values, and timing are unchanged.
- `transactions.check.js` was intentionally left unchanged; its `console.log` is the script's purpose.

**Verification:**

- `grep -rn "console\." frontend/src`: the only remaining match is `src/utils/transactions.check.js:52`.
- `node src/utils/transactions.check.js`: all 12 checks passed, exit code `0`.
- `pnpm build`: succeeded (`vite v8.4.1`, 27 modules transformed), exit code `0`.
- Production bundle (`dist/assets/index-*.js`): `Changed from:` and `Changed to:` no longer appear; there is no `console.log` wrapping the category assignment; the reset still appears as ``i.value=e===`income`?`Salary`:`Food` ``(minified). The remaining `console.error` / `console.warn` calls in the bundle come from libraries (Vue runtime `logError`, Chart.js warnings), not application code.
- `git diff --check` passed; only the two planned source files changed.
- **Manual browser testing: 6/6 passed** (performed and confirmed by the developer using `pnpm dev` with the browser Console open):
  1. Switching Expense → Income resets the category to `Salary`.
  2. Switching Income → Expense resets the category to `Food`.
  3. After selecting `Transport`, switching types resets the category correctly (`Salary` for income, `Food` for expense).
  4. Submitting a valid income transaction resets the form to `Expense` / `Food`.
  5. Changing the filter type resets the category filter to `'all'` (All).
  6. The browser Console shows no debug logs and no unexpected errors.

**Lessons learned:**

- Never put state changes inside logging calls. Logging should be removable without changing behavior.
- Before deleting a debug line, check whether it contains side effects (assignments, function calls).
- Remove temporary debug logs before committing; the build does not remove them automatically.

## 14.5 SpendingChart Tooltip Formatting and Unused Import — RESOLVED

- **Former Known Issue:** 7.6 (classified as a code quality issue)
- **File:** `frontend/src/components/SpendingChart.vue`
- **Commit:** COMMITTED — `152a847` (`refactor: reuse money formatter in spending chart`)

**Original problem:**

- `plugins` was imported from `chart.js` but never used. Chart.js 4.6.3 does export `plugins`, so the import was valid but dead code. The `plugins:` key in `chartOptions` is an options property name, not a use of the import.
- The tooltip label callback formatted money by hand (`const amount = context.raw / 100;` and `` `$${amount.toFixed(2)}` ``), duplicating the logic of `formatMoney()`. It was the only place in the app that did not use the shared money utility.

**Fix:**

- Removed `plugins` from the `chart.js` import. `Chart as ChartJS`, `ArcElement`, `Tooltip`, and `Legend` are still imported; the import now fits on one line.
- Added `import { formatMoney } from '@/utils/money';`.
- The tooltip label callback is now:

  ```js
  label(context) {
    return ` ${context.label}: ${formatMoney(context.raw)}`;
  },

  ```

- Unchanged: the `plugins:` options key, `ChartJS.register(ArcElement, Tooltip, Legend)`, chart data, colors and fallback color, legend configuration, responsive settings, empty state, Props, and the template. `money.js` was not modified.

**Behavior note:**

- For zero and positive cents the tooltip text is identical to the previous output (compared in Node for the sample values `0`, `1`, `150`, `450`, `1300`, `15000`, `123456`, and `99999999`).
- Only negative values would differ (`$-1.50` before, `-$1.50` with `formatMoney()`). The chart only receives expense totals, and the form rejects non-positive amounts (Section 14.1), so negative values do not occur in practice.

**Verification:**

- `node src/utils/transactions.check.js`: all 12 checks passed.
- `pnpm build`: passed. The built bundle's tooltip callback calls the minified `formatMoney`.
- `git diff --check`: clean. Only `SpendingChart.vue` was modified by the source change.
- **Manual browser testing: passed** (performed and confirmed by the developer):
  - Tooltips with the sample data: Food `$13.00`, Transport `$1.50`, Study `$3.00`.
  - After adding a `$4.50` Food expense, the Food tooltip shows `$17.50`.
  - Chart appearance unchanged.
  - No errors in the browser Console.

**Lessons learned:**

- Reuse shared utility functions instead of duplicating formatting logic. Display formatting for money belongs in `formatMoney()`, so future format changes apply everywhere at once.
- Remove unused imports; they suggest dependencies that do not exist and make the code harder to read.
- Do not confuse a configuration key with an imported identifier of the same name (`plugins:` vs. `import { plugins }`).

## 14.6 Unused SummaryCard `id` Prop — RESOLVED

- **Former Known Issue:** 7.11 (classified as an existing issue)
- **Files:** `frontend/src/components/SummaryCard.vue`, `frontend/src/App.vue`
- **Commit:** COMMITTED — `25f47fd` (`refactor: remove unused SummaryCard id prop`; pushed to `origin/master`)

**Original problem:**

- `SummaryCard.vue` declared `id: { type: String, required: true }`, but nothing in the component read it: no `props.id`, no template reference, no `$attrs` use.
- `App.vue` passed `:id="card.id"` on every `<SummaryCard>` in addition to `:key="card.id"`.
- No CSS selector, DOM query, label, ARIA reference, or test depended on it. Because it was a declared prop, it was not rendered as an HTML `id` attribute either.

**Fix (2 files, 5 lines removed, no additions):**

- `SummaryCard.vue`: removed the `id` prop declaration (4 lines). The props are now `title`, `amount`, and `type`, unchanged.
- `App.vue`: removed `:id="card.id"` from the `<SummaryCard>` usage (1 line).
- Retained `:key="card.id"` (Vue list identity) and all four `summaryCards` IDs: `balance`, `income`, `expense`, `biggestExpense`.
- Card order, content, styling, icons, colors, and calculations are unchanged.

**Why both lines were removed together:**

- An attribute passed to a component that does not declare it as a prop falls through to the component's root element (Vue attribute inheritance).
- Removing only the prop declaration would have added new HTML `id` attributes (`id="balance"`, `id="income"`, ...) to the card root `<div>`s. An in-memory render test confirmed this.
- Removing the declaration and the parent binding together keeps the rendered DOM identical.

**Verification:**

- Source: `SummaryCard.vue` contains no `id`; `App.vue` keeps `:key="card.id"` with no `:id`; all four `summaryCards` IDs remain.
- `node src/utils/transactions.check.js`: all 12 checks passed.
- `pnpm build`: passed.
- Server-side render of `App.vue`:
  - All four summary card root elements have no `id` attribute.
  - The existing form IDs (`note`, `amount`, `category`) are unchanged and are the only HTML `id` attributes.
  - No Vue warnings during render.
- **Manual browser testing: 4/4 passed** (performed and confirmed by the developer):
  1. The four cards look unchanged (titles, amounts, icons, colors, order).
  2. Adding a transaction updates the cards.
  3. DevTools Elements shows no `id` on the card `<div>`s.
  4. The browser Console shows no Vue warnings or errors.
- `git diff --check`: clean.

**Lessons learned:**

- Distinguish a component prop named `id`, a data object's `id` field, Vue's `:key`, and an HTML `id` attribute. They are separate concepts.
- When removing a prop, also remove the parent bindings for it; otherwise the value falls through to the root element as an HTML attribute.
- `:key` is handled by Vue itself and is never a prop, so it stays when a same-named prop is removed.

## 14.7 Hardcoded `'$0.00'` Fallback — RESOLVED

- **Former Known Issue:** 7.12 (classified as a code quality issue)
- **File:** `frontend/src/App.vue`
- **Commit:** `c9cdfda` (`refactor: use money formatter for empty expense`)

**Original problem:**

- In `summaryCards`, the Biggest Expense card's fallback for "no expense transactions" was the hardcoded string `'$0.00'`.
- The other three cards, and the non-empty Biggest Expense branch, already used `formatMoney()`. This fallback was the only card amount that bypassed the shared money utility (Section 6.3).
- The output was identical, so this was not a runtime bug. The risk was drift: a future change to `formatMoney()` (for example currency symbol or locale) would not have applied to this one value.

**Fix (1 file, 1 line replaced: 1 insertion, 1 deletion):**

```diff
     amount: biggestExpenseTransaction.value
       ? formatMoney(biggestExpenseTransaction.value.amountCents)
-      : '$0.00',
+      : formatMoney(0),

```

- No new imports: `formatMoney` was already imported in `App.vue`.
- No new dependencies.
- The condition, card structure, and `SummaryCard` props are unchanged.

**Verification history:**

- `formatMoney(0)` returns `"$0.00"` (checked in Node).
- `node src/utils/transactions.check.js`: 12/12 checks passed, exit code `0`.
- `pnpm build`: passed (`vite v8.4.1`, 27 modules transformed), exit code `0`.
- Server-side render of `App.vue` (Vite `ssrLoadModule` + `vue/server-renderer`):
  - Normal seed data: Biggest Expense displays `$8.50` (Groceries, 850 cents).
  - No expense transactions: Biggest Expense displays `$0.00`. This case was produced by an in-memory Vite transform that converted the four seed expenses to income for the render only; no file was modified.
- `git diff --check`: clean. Only `frontend/src/App.vue` was modified by the source change.
- **Browser verification: NOT PERFORMED.**

**Lessons learned:**

- Route every displayed money value, including empty-state fallbacks, through `formatMoney()`. A literal that happens to match the formatter's output today can silently drift later.
- Check whether a helper is already imported before proposing a fix; here it was, so the fix needed no new imports.

### Follow-up Correction — Restore Initial Seed Transactions

**Problem:**

- Commit `c9cdfda` was intended to change one line (`'$0.00'` → `formatMoney(0)`), but it also accidentally commented out all seven seed transactions in `frontend/src/App.vue`.
- The commit changed 114 lines of `App.vue` (57 insertions, 57 deletions) instead of 1, and was pushed to `origin/master`.
- As a result, the application started with an empty `transactions` array: the "No transactions found." empty state, `$0.00` on every summary card, and the "No expenses yet" chart.
- The commented-out block was most likely left over from manually testing the empty state.

**Correction:**

- The original seed transactions were recovered from Git history with `git show c9cdfda^:frontend/src/App.vue`. No transaction data was retyped or reconstructed by hand.
- Restored IDs: `1`, `2`, `3`, `4`, `5`, `6`, and `8` (seven transactions; ID `7` does not exist in the original data). IDs, notes, dates, categories, types, and amounts are identical to the pre-`c9cdfda` version.
- Each changed line differs only by the removed `//` comment marker and the space after it (56 insertions, 56 deletions, all within the seed block).
- The intended Issue 7.12 fix was preserved: `: formatMoney(0),` remains in place. Compared with `c9cdfda^`, the restored `App.vue` differs only by that one line.
- **Commit:** `3dcedc0` (`fix: restore initial seed transactions`; pushed to `origin/master`).
- History was not rewritten: no reset, amend, revert, or force-push. The mistake was corrected with a new commit added later in the history (`c9cdfda` → `05af816` → `3dcedc0`).

**Verification:**

- `node src/utils/transactions.check.js`: 12/12 checks passed, exit code `0`.
- `pnpm build`: passed (`vite v8.4.1`, 27 modules transformed), exit code `0`.
- `git diff --check`: clean. Only `frontend/src/App.vue` was modified by the restoration.
- **Browser verification: NOT PERFORMED for the restoration.**

**Lessons learned:**

- Review the full staged diff (`git diff --cached`), not just the summary, before every commit. A one-line fix that shows 114 changed lines is a warning sign. See Section 10.
- Recover lost or damaged data from Git history (`git show <commit>^:<path>`) instead of recreating it from memory.
- When correcting a bad commit, preserve the intended fix it contained. Compare the result with the parent commit to confirm that only the intended change remains.
- Use a new corrective commit instead of rewriting shared history (no `reset`, `amend`, or force-push on pushed commits).
- Remove temporary test edits, such as commented-out data, before staging.

## 14.8 SummaryCard Amount Color Cascade — RESOLVED

- **Former Known Issue:** 7.7 (classified as a migration regression)
- **File:** `frontend/src/components/SummaryCard.vue`
- **Commit:** COMMITTED — `50ba190` (`fix: resolve summary card amount colors`). Local commit; not yet pushed to `origin/master` at the time of writing.

**Original problem:**

- The amount `<p>` had a static `text-teal-700` class together with a dynamic `:class` that adds `text-teal-700`, `text-green-700`, `text-red-700`, or `text-yellow-700`. Non-balance cards therefore carried two text color classes.
- Root cause (color cascade): in the built CSS, all four rules have the same form (`.text-X-700{color:var(--color-X-700)}`) and the same specificity, and they are all in `@layer utilities`. Their order in the stylesheet is green → red → teal → yellow. With equal specificity, the rule that appears later in the stylesheet wins, regardless of the order of the classes in the `class` attribute:
  | Card | Intended | Rendered before fix |
  | :-------------- | :------- | :------------------ |
  | Balance | teal | teal |
  | Income | green | **teal** (wrong) |
  | Expense | red | **teal** (wrong) |
  | Biggest Expense | yellow | yellow |
- This was a **migration regression**: `vanilla/index.html` gives each amount element exactly one color class (`text-teal-700`, `text-green-700`, `text-red-700`, `text-yellow-700` on `#balance`, `#income`, `#expense`, `#biggest-expense`).
- The icon boxes were not affected; they have no static color class.

**Fix (1 line):**

```diff
-        class="mt-1 wrap-break-word text-lg font-extrabold text-teal-700 sm:text-2xl"
+        class="mt-1 wrap-break-word text-lg font-extrabold sm:text-2xl"

```

- Only the static `text-teal-700` was removed. The dynamic `:class` object (including `'text-teal-700': type === 'balance'`), layout, icons, typography, and spacing are unchanged.
- The remaining classes now match the Vanilla amount elements.

**Automated verification (performed in the session that made the fix):**

- `node src/utils/transactions.check.js`: 12/12 checks passed, exit code `0`.
- `pnpm build`: passed (`vite v8.4.1`, 27 modules transformed), exit code `0`. The CSS output is unchanged (`text-teal-700` is still used by the balance card).
- Server-side render of `App.vue` (Vite `ssrLoadModule` + `vue/server-renderer`): each amount `<p>` has exactly one color class — Balance `text-teal-700` (`$457.50`), Income `text-green-700` (`$475.00`), Expense `text-red-700` (`$17.50`), Biggest Expense `text-yellow-700` (`$8.50`). All other amount classes and the four icon box classes are unchanged. No Vue warnings during render.

**Browser verification: PASS (reported).**

Claude in Chrome was not connected to the session in which the fix was made. Browser verification was performed afterwards in a separate session; its results are recorded here as reported:

- Browser: Google Chrome via Claude in Chrome.
- App: `pnpm dev` (Vite development server) at `http://localhost:5173/`; the server returned HTTP 200 and the app loaded successfully.
- Desktop viewport: 1536×730.

Computed `color` of each amount `<p>`:

| Summary Card    | Amount    | Expected class    | Computed color               | Result |
| :-------------- | :-------- | :---------------- | :--------------------------- | :----- |
| Balance         | `$457.50` | `text-teal-700`   | `oklch(0.511 0.096 186.391)` | PASS   |
| Income          | `$475.00` | `text-green-700`  | `oklch(0.527 0.154 150.069)` | PASS   |
| Expense         | `$17.50`  | `text-red-700`    | `oklch(0.505 0.213 27.518)`  | PASS   |
| Biggest Expense | `$8.50`   | `text-yellow-700` | `oklch(0.554 0.135 66.442)`  | PASS   |

- All four amount colors visually matched their intended colors (Balance teal, Income green, Expense red, Biggest Expense yellow). Income and Expense no longer render teal.
- Desktop layout: PASS.
- Browser Console: no errors or unexpected warnings. PASS.

Mobile-width check (**iframe only**):

- Tested at approximately 370–375px width by loading the app in a temporary same-origin `<iframe>` inside the page. The iframe was removed after the test; no project file was changed.
- Result: the summary cards rendered as a 2×2 grid without horizontal scrolling.
- **Actual Chrome window resizing: NOT PERFORMED.** The resize command was ignored, so the mobile result comes only from the iframe test, not from a resized Chrome window.
- Responsive observations from this test that are unrelated to the color cascade are outside the scope of this issue.

**Lessons learned:**

- Never combine a static and a dynamic class that set the same CSS property. With equal specificity, the stylesheet order decides the winner, not the order of the classes in the `class` attribute.
- Compare migrated markup with the Vanilla implementation: each Vanilla amount element had exactly one color class.
- Server-side rendering confirms which classes are rendered, but only a real browser shows the computed styles. Verify visual fixes in the browser (Section 11.5, C3–C4).

## 14.9 UTC Date Generation — RESOLVED

- **Former Known Issue:** 7.4 (classified as inherited from Vanilla; runtime bug)
- **Files:** `frontend/src/utils/date.js`, `frontend/src/components/TransactionForm.vue`, `frontend/src/utils/transactions.check.js`
- **Commit:** `320e68d` — `fix: use local date when creating transactions`

**Original problem (root cause):**

- `TransactionForm.vue` created the transaction date with `new Date().toISOString().slice(0, 10)`. `toISOString()` always converts to **UTC**, so the stored `YYYY-MM-DD` was the UTC calendar date, which can differ from the user's local calendar date.
- `formatDate()` displays that string as a local date, so the wrong day was stored and then shown faithfully.
- Affected time window (examples for a transaction added on local 2026-12-15):
  - UTC+7 (Asia/Bangkok): 00:00–06:59 local was stored as the **previous** day (06:30 → `2026-12-14`).
  - UTC−5 (America/New_York): 19:00–23:59 local was stored as the **next** day (21:30 → `2026-12-16`).
  - Worst case: 03:00 on 2027-01-01 in Bangkok was stored as `2026-12-31` (wrong day, month, and year).
- The date is not used for sorting, filtering, or totals; only for storage and display.
- Vanilla uses the same expression (`vanilla/app.js`, form submit handler), so this was an **inherited issue**, not a migration regression.

**Fix:**

- Added `getLocalDateString(date = new Date())` to `frontend/src/utils/date.js`:

  ```js
  // Returns the local calendar date as "YYYY-MM-DD".
  export function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  ```

- `TransactionForm.vue` imports it (`import { getLocalDateString } from '@/utils/date';`) and sets `date: getLocalDateString()` instead of the UTC expression.
- Unchanged: the `YYYY-MM-DD` format, the `add-transaction` payload structure, Props, Emits, `formatDate()`, the seed data, and all other form behavior.
- The Vanilla implementation was intentionally left unchanged and keeps the old UTC behavior; the fix applies to the Vue app only.

**Permanent checks (`frontend/src/utils/transactions.check.js`, 21 new checks):**

- Each case uses a constant UTC instant (`Date.UTC(...)`) and the local date expected in that zone. The script sets `process.env.TZ` at runtime, checks that the zone's offset is active (`getTimezoneOffset()`), and restores the original `TZ` afterwards. All checks call the real exported `getLocalDateString`.
  | Time zone (December offset) | Cases |
  | :-------------------------- | :--------------------------------------------------------------------------------------------------------- |
  | Asia/Bangkok (UTC+7) | zone active, morning 06:30, evening 21:30, month boundary (→ `2026-12-01`), year boundary (→ `2027-01-01`) |
  | Asia/Tokyo (UTC+9) | zone active, morning 06:30, evening 21:30, zero-padding (→ `2026-03-05`) |
  | Europe/London (UTC+0) | zone active, morning 06:30, evening 21:30 (control: UTC and local dates match) |
  | America/New_York (UTC−5) | zone active, morning 06:30, evening 21:30, month boundary (→ `2026-11-30`) |
  | America/Los_Angeles (UTC−8) | zone active, morning 06:30, evening 21:30, year boundary (→ `2026-12-31`) |
- Plus one check that the default call (`getLocalDateString()`) returns the `YYYY-MM-DD` format.
- **Old implementation comparison:** the same 15 date cases run against the old `toISOString().slice(0, 10)` expression fail 9 of 15, as expected: every case where the UTC and local dates differ. The remaining 6 are controls where they match. The checks therefore detect the original bug.

**Verification:**

- `node frontend/src/utils/transactions.check.js`: 33/33 checks passed (12 original + 21 new), exit code `0`. `process.env.TZ` is restored after the run.
- `pnpm build`: passed (`vite v8.4.1`, 27 modules transformed), exit code `0`. The built JavaScript contains the helper and no longer contains `toISOString().slice(0,10)`. The test code is not part of the app bundle.
- The CSS output is unchanged (`index-BOiak5fl.css`). An earlier wording of a test comment contained the word `fixed`, which Tailwind picked up as a utility class (`.fixed{position:fixed}`); the comment was reworded so no extra CSS is generated.
- Prettier: the three changed source files pass `prettier --check` (with LF line endings, as committed).
- `git diff --check`: clean.
- **Browser verification: PASS** (confirmed by the developer). No further browser test details were reported.
- Note: during the day in UTC+7, the old and new code produce the same date (the bug only appears between 00:00 and 06:59 local), so a daytime browser test confirms the app works but cannot reproduce the original bug. The deterministic time-zone checks are the primary evidence for the fix.

**Lessons learned:**

- `toISOString()` is a UTC timestamp format, not a local date formatter. Build calendar dates from `getFullYear()`, `getMonth()`, and `getDate()`.
- Make date helpers accept a `Date` argument so they can be tested with constant instants.
- Test time-zone behavior in several zones on both sides of UTC, including month and year boundaries, and confirm that the tests fail against the old implementation.
- Tailwind v4 scans every file under `src/`, including comments in non-UI files. Avoid words that are also utility class names (such as `fixed`) in source comments, or check the CSS output after the build.

## 14.10 TransactionItem `datetime` Binding — RESOLVED

- **Former Known Issue:** 7.8 (re-classified from "Existing issue" to **migration regression**)
- **File:** `frontend/src/components/TransactionItem.vue`
- **Status:** RESOLVED. Automated verification and browser verification (4/4) passed.
- **Commit:** `1061434` — `fix: bind transaction date to time datetime attribute`

**Original problem:**

- The `<time>` element used `:class="transaction.date"` instead of a `datetime` binding. It was introduced in commit `c38a26c` (`Add transaction filtering and empty states`); a `datetime` binding never existed in the Vue file.
- Rendered output before the fix: `<time class="2026-11-01 text-sm text-neutral-500 sm:min-w-24">Nov 1, 2026</time>`. All 7 seed `<time>` elements carried a `YYYY-MM-DD` class token and had no `datetime` attribute.
- Impact:
  - Visible UI: none. No CSS rule or script targets the date tokens, and the built CSS contains no date strings.
  - HTML semantics: without `datetime`, the `<time>` element's text must itself be a valid date string, and `Nov 1, 2026` is not. The element therefore had no machine-readable date and was non-conforming HTML.
  - Accessibility: minimal. Screen readers generally announce the visible text.
  - Maintainability: meaningless class tokens and a misleading binding.
- Vanilla (`vanilla/app.js`, `renderTransactions()`) sets `date.className = 'text-sm text-neutral-500 sm:min-w-24'` and `date.dateTime = tx.date`, so this was a **migration regression**. The Vanilla implementation was not changed.

**Fix (1 line):**

```diff
     <time
       class="text-sm text-neutral-500 sm:min-w-24"
-      :class="transaction.date"
+      :datetime="transaction.date"
       >{{ formatDate(transaction.date) }}</time
     >

```

- Unchanged: the static classes, the visible date text, `formatDate()`, the transaction data and payload, and all other component behavior.
- The `datetime` value is always a valid `YYYY-MM-DD` date string: the seed data uses that format, and new transactions get it from `getLocalDateString()` (Section 14.9).

**Verification:**

- Server-side render of `App.vue` (Vite `ssrLoadModule` + `vue/server-renderer`; one-off, no permanent script): 7/7 PASS. Each seed `<time>` element has `datetime` equal to its transaction date (read from the `App.vue` seed data), `class="text-sm text-neutral-500 sm:min-w-24"` with no date token, and visible text equal to `formatDate()` of the date (`Nov 1, 2026`, `Nov 5, 2026`, …). Example: `<time class="text-sm text-neutral-500 sm:min-w-24" datetime="2026-11-01">Nov 1, 2026</time>`. No Vue warnings.
- `node frontend/src/utils/transactions.check.js`: 33/33 checks passed, exit code `0`.
- `pnpm build`: passed (`vite v8.4.1`, 27 modules transformed), exit code `0`. The CSS output is identical to the baseline (`index-BOiak5fl.css`, content-hashed) and contains no date strings.
- `git diff --check`: clean.
- No permanent automated check was added: the existing check script tests pure functions only, and a component render check would require new test infrastructure.
- **Browser verification: PASS (4/4)** (performed and confirmed by the developer; Claude in Chrome was not connected to the session in which the fix was made):
  1. Existing transaction `<time>` elements have the correct `datetime="YYYY-MM-DD"` attribute.
  2. Date values no longer appear as CSS classes.
  3. The displayed date is visually unchanged.
  4. Newly added transactions use today's local date, and the browser Console shows no errors.

**Lessons learned:**

- In Vue templates, check that each binding targets the intended attribute: `:class` and `:datetime` are both valid syntax, so this mistake produced no error or warning.
- Use the `datetime` attribute whenever `<time>` displays a human-formatted date.
- Inspect the rendered HTML, not only the visible UI: this regression had no visual effect.

## 14.11 Category Filter Reset Behavior — RESOLVED

- **Former Migration Gap:** 8.2
- **File:** `frontend/src/App.vue`
- **Status:** RESOLVED. The developer reported that the automated test run and browser behavior verification both passed.

**Original behavior and problem:**

- Vanilla's `renderCategoryFilter()` only reset `selectedCategory` to `'All'` when the current category was not included in the categories available for the newly selected transaction type.
- Vue's `watch(selectedType, ...)` unconditionally reset `selectedCategory.value` to `'all'` whenever the type changed. This discarded a still-valid category when switching to a broader type filter (for example, Income / Salary to All Types).

**Fix:**

- The `selectedType` watcher now checks `availableCategories.value.includes(selectedCategory.value)`.
- It resets the category to `'all'` only when the selected category is unavailable for the newly selected type; otherwise, it preserves the user's category selection.
- Vue's lowercase `'all'` filter value is retained; Vanilla's `'All'` is not copied into the Vue state.

**Verification:**

- **Automated test run: PASS** (reported by the developer; individual command and check count were not provided in this issue report).
- **Browser behavior verification: PASS** (reported by the developer; detailed scenario list and browser Console result were not provided).
- **Production build:** NOT REPORTED for this issue.
- **Git status / commit / push:** NOT PERFORMED by the assistant; no commit hash is recorded.

**Lessons learned:**

- When migrating UI state logic, compare behavior in the original implementation, not just the rendered UI or the new framework's convenient defaults.
- A watcher should enforce the actual condition required by the behavior; unconditional resets can silently discard valid user filter state.
- When using Vue `ref` or `computed` values in JavaScript, access their underlying values through `.value`.

## 14.11 Transaction Form and Spending Chart Accessibility Improvements — VERIFIED

- **Date:** 2026-12-30
- **Files:**
  - `frontend/src/App.vue`
  - `frontend/src/components/TransactionForm.vue`
  - `frontend/src/components/SpendingChart.vue`
- **Commit:** `38fec42` — `fix: improve transaction form and chart accessibility`
- **Status:** VERIFIED

### Changes

- Added IDs to filter labels to support their `aria-labelledby` references.
- Improved TransactionForm feedback for validation errors and successful submissions.
- Added accessible status feedback using `role="status"` and `aria-live="polite"`.
- Improved SpendingChart accessibility with `role="img"` and a computed `aria-label`.
- Added reduced-motion support for chart animation.
- Improved chart legend typography and colors.

### Verification

- Automated checks: PASS (32/32)
- Production build (`pnpm build`): PASS
- Browser QA: PASS (all checklist items)
- Git commit: `38fec42`
- Pushed to `origin/master`

### Notes

- These changes improve accessibility, feedback clarity, and chart presentation.
- Browser QA results are recorded based on the developer's reported verification.
