import {
  totalCents,
  filterByType,
  summarize,
  addTransaction,
  removeTransaction,
} from './transactions.js';

import { formatMoney } from './money.js';

const sampleTransactions = [
  {
    id: 1,
    note: 'Salary',
    category: 'Income',
    type: 'income',
    amountCents: 30000,
  },
  { id: 2, note: 'Lunch', category: 'Food', type: 'expense', amountCents: 450 },
  {
    id: 3,
    note: 'Bus',
    category: 'Transport',
    type: 'expense',
    amountCents: 150,
  },
  {
    id: 4,
    note: 'Notebook',
    category: 'Study',
    type: 'expense',
    amountCents: 300,
  },
];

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
check('add gives 5', addTransaction(sampleTransactions, { id: 5 }).length, 5);
check('original not changed', sampleTransactions.length, 4);
check('remove gives 3', removeTransaction(sampleTransactions, 2).length, 3);
check('format 450', formatMoney(450), '$4.50');
