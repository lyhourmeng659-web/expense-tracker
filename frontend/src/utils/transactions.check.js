import {
  totalCents,
  filterByType,
  summarize,
  removeTransaction,
  biggestExpense,
  categoryTotals,
} from './transactions.js';

import { formatMoney } from './money.js';

const sampleTransactions = [
  {
    id: 1,
    note: 'Salary',
    date: '2026-11-01',
    category: 'Salary',
    type: 'income',
    amountCents: 30000,
  },
  {
    id: 2,
    note: 'Lunch',
    date: '2026-11-05',
    category: 'Food',
    type: 'expense',
    amountCents: 450,
  },
  {
    id: 3,
    note: 'Bus',
    date: '2026-11-12',
    category: 'Transport',
    type: 'expense',
    amountCents: 150,
  },
  {
    id: 4,
    note: 'Notebook',
    date: '2026-10-28',
    category: 'Study',
    type: 'expense',
    amountCents: 300,
  },
];

const totals = categoryTotals(sampleTransactions);

// Checks whether the actual value matches the expected value and logs the result.
function check(name, actual, expected) {
  const ok = actual === expected;
  console.log(
    ok ? '✓' : '✗',
    name,
    ok ? '' : `(expected ${expected}, got ${actual})`,
  );
}

check('total of all', totalCents(sampleTransactions), 30900);
check('expense count', filterByType(sampleTransactions, 'expense').length, 3);
check('balance', summarize(sampleTransactions).balanceCents, 29100);
check('original not changed', sampleTransactions.length, 4);
check('remove gives 3', removeTransaction(sampleTransactions, 2).length, 3);
check('format 450', formatMoney(450), '$4.50');
check('biggest expense', biggestExpense(sampleTransactions).note, 'Lunch');
check('empty expense', biggestExpense([]), null);
check('Food total', totals.Food, 450);
check('Transport total', totals.Transport, 150);
check('Study total', totals.Study, 300);
check('income excluded', totals.Salary, undefined);
