import {
  totalCents,
  filterByType,
  summarize,
  removeTransaction,
  biggestExpense,
  categoryTotals,
} from './transactions.js';

import { formatMoney } from './money.js';
import { getLocalDateString } from './date.js';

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

// --- getLocalDateString(): local calendar date in specific time zones ---
// Each case uses a constant UTC instant (Date.UTC) and the local date expected in
// that zone. Most instants are chosen so the UTC date differs from the local
// date, so a UTC-based implementation (toISOString) would fail these checks.
// Node applies process.env.TZ changes at runtime; the zone check confirms the
// offset really switched before the cases run.

// Runs the checks for one time zone, then restores the original TZ.
function checkInTimeZone(timeZone, expectedOffsetMinutes, cases) {
  const originalTimeZone = process.env.TZ;
  process.env.TZ = timeZone;

  // getTimezoneOffset() is UTC minus local time, in minutes (December, no DST).
  const offset = new Date(Date.UTC(2026, 11, 15, 12, 0)).getTimezoneOffset();
  check(`${timeZone} zone active`, offset, expectedOffsetMinutes);

  for (const [name, utcInstant, expected] of cases) {
    check(
      `${timeZone} ${name}`,
      getLocalDateString(new Date(utcInstant)),
      expected,
    );
  }

  if (originalTimeZone === undefined) {
    delete process.env.TZ;
  } else {
    process.env.TZ = originalTimeZone;
  }
}

// UTC+7: 06:30 local on Dec 15 is still Dec 14 in UTC.
checkInTimeZone('Asia/Bangkok', -420, [
  ['morning 06:30', Date.UTC(2026, 11, 14, 23, 30), '2026-12-15'],
  ['evening 21:30', Date.UTC(2026, 11, 15, 14, 30), '2026-12-15'],
  ['month boundary 03:00', Date.UTC(2026, 10, 30, 20, 0), '2026-12-01'],
  ['year boundary 03:00', Date.UTC(2026, 11, 31, 20, 0), '2027-01-01'],
]);

// UTC+9: 06:30 local on Dec 15 is still Dec 14 in UTC.
checkInTimeZone('Asia/Tokyo', -540, [
  ['morning 06:30', Date.UTC(2026, 11, 14, 21, 30), '2026-12-15'],
  ['evening 21:30', Date.UTC(2026, 11, 15, 12, 30), '2026-12-15'],
  ['zero-padding 08:00', Date.UTC(2026, 2, 4, 23, 0), '2026-03-05'],
]);

// UTC+0 in December: local and UTC dates match (control case).
checkInTimeZone('Europe/London', 0, [
  ['morning 06:30', Date.UTC(2026, 11, 15, 6, 30), '2026-12-15'],
  ['evening 21:30', Date.UTC(2026, 11, 15, 21, 30), '2026-12-15'],
]);

// UTC-5: 21:30 local on Dec 15 is already Dec 16 in UTC.
checkInTimeZone('America/New_York', 300, [
  ['morning 06:30', Date.UTC(2026, 11, 15, 11, 30), '2026-12-15'],
  ['evening 21:30', Date.UTC(2026, 11, 16, 2, 30), '2026-12-15'],
  ['month boundary 22:00', Date.UTC(2026, 11, 1, 3, 0), '2026-11-30'],
]);

// UTC-8: 21:30 local on Dec 15 is already Dec 16 in UTC.
checkInTimeZone('America/Los_Angeles', 480, [
  ['morning 06:30', Date.UTC(2026, 11, 15, 14, 30), '2026-12-15'],
  ['evening 21:30', Date.UTC(2026, 11, 16, 5, 30), '2026-12-15'],
  ['year boundary 22:00', Date.UTC(2027, 0, 1, 6, 0), '2026-12-31'],
]);

// The default argument (current time) returns the YYYY-MM-DD format.
check(
  'default date format',
  /^\d{4}-\d{2}-\d{2}$/.test(getLocalDateString()),
  true,
);
