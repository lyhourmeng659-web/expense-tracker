// Sample income and expense transactions; amounts are stored in cents, dates as 'YYYY-MM-DD'.
let transactions = [
  {
    id: 1,
    note: 'Salary',
    date: '2026-11-01',
    category: 'Income',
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

// Formats an amount in cents as a dollar value with two decimal places.
function formatMoney(cents) {
  const sign = cents < 0 ? '-' : '';
  return sign + '$' + (Math.abs(cents) / 100).toFixed(2);
}

// Returns the sum of the amountCents values for all transactions in the list.
function totalCents(list) {
  return list.reduce((sum, tx) => sum + tx.amountCents, 0);
}

// Returns all transactions that match the specified category.
function filterByCategory(list, category) {
  return list.filter((tx) => tx.category === category);
}

// Return all transactions that match the specified type
function filterByType(list, type) {
  return list.filter((tx) => tx.type === type);
}

// Returns the largest expense transaction, or null if there are no expenses.
function biggestExpense(list) {
  const expenses = filterByType(list, 'expense');
  if (expenses.length === 0) return null;
  return expenses.reduce((max, tx) =>
    tx.amountCents > max.amountCents ? tx : max,
  );
}

// Returns an object mapping each expense category to its total amountCents.
function totalByCategory(list) {
  const expenses = filterByType(list, 'expense');
  return expenses.reduce((totals, tx) => {
    totals[tx.category] = (totals[tx.category] || 0) + tx.amountCents;
    return totals;
  }, {});
}

// Returns the total amount of all expense transactions in the list.
function totalExpense(list) {
  return totalCents(filterByType(list, 'expense'));
}

// Returns a new transaction list with the transaction added.
function addTransaction(list, tx) {
  return [...list, tx];
}

// Returns the total income, total expenses, remaining balance, and transaction count.
function summarize(list) {
  const incomeCents = totalCents(filterByType(list, 'income'));
  const expenseCents = totalCents(filterByType(list, 'expense'));
  return {
    incomeCents: incomeCents,
    expenseCents: expenseCents,
    balanceCents: incomeCents - expenseCents,
    transactionCount: transactions.length,
  };
}

// Returns income, expense, and balance totals plus the transaction count for one month.
// month is 1-12 (1 = January); year is a four-digit number.
function monthlySummary(list, month, year) {
  const monthly = list.filter((tx) => {
    const [txYear, txMonth] = tx.date.split('-').map(Number);
    return txYear === year && txMonth === month;
  });
  const incomeCents = totalCents(filterByType(monthly, 'income'));
  const expensesCents = totalCents(filterByType(monthly, 'expense'));
  return {
    incomeCents: incomeCents,
    expensesCents: expensesCents,
    balanceCents: incomeCents - expensesCents,
    transactionCount: monthly.length,
  };
}

let selectedCategory = 'All';
let selectedType = 'All';

// Renders the transactions in the list with their category and formatted amount.
function renderTransactions(category = selectedCategory, type = selectedType) {
  const transactionList = document.querySelector('#transaction-list');

  // Clear old row out of list
  transactionList.replaceChildren();

  let visibleTransactions = transactions;

  if (category != 'All') {
    visibleTransactions = filterByCategory(visibleTransactions, category);
  }

  if (type != 'All') {
    visibleTransactions = filterByType(visibleTransactions, type);
  }

  const categoryColors = {
    Food: 'bg-red-200',
    Transport: 'bg-yellow-200',
    Study: 'bg-blue-200',
    Other: 'bg-neutral-200',
  };

  visibleTransactions.forEach((tx) => {
    // Create <li>
    const li = document.createElement('li');
    li.className =
      'mb-2 flex flex-col gap-1 border-2 border-black bg-white px-4 py-3 sm:flex-row sm:justify-between sm:gap-3';
    // Create <span> for tx.note
    const span = document.createElement('span');
    span.className = 'flex-1 font-semibold';
    const categorySpan = document.createElement('span');
    categorySpan.className =
      'self-center border-2 border-black px-2 py-0.5 text-xs font-bold text-neutral-900';
    categorySpan.classList.add(categoryColors[tx.category] || 'bg-neutral-200');
    const amountSpan = document.createElement('span');
    amountSpan.className = 'font-bold';
    // Put tx.note into span by textContent
    span.textContent = tx.note;
    categorySpan.textContent = tx.category;
    const amount = formatMoney(Math.abs(tx.amountCents));
    amountSpan.textContent = tx.type === 'income' ? `+${amount}` : `-${amount}`;
    amountSpan.classList.add(
      tx.type === 'income' ? 'text-green-700' : 'text-red-700',
    );
    // Put span into li.......
    li.appendChild(span);
    li.appendChild(categorySpan);
    li.appendChild(amountSpan);
    // Put li into list
    transactionList.appendChild(li);
  });
}

// Filter transactions by type and update the active type button styles.
const typeFilter = document.querySelector('#type-filter');
typeFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-type]');

  if (!button) {
    return;
  }

  selectedType = button.dataset.type;

  // Update active button
  typeFilter.querySelectorAll('button').forEach((btn) => {
    const isActive = btn === button;

    btn.setAttribute('aria-pressed', String(isActive));

    // Reset active styles
    btn.classList.remove('bg-neutral-900', 'text-white');

    if (isActive) {
      btn.classList.add('bg-neutral-900', 'text-white');
    } else {
      btn.classList.add('text-neutral-900');

      if (btn.dataset.type === 'income') {
        btn.classList.add('bg-green-200');
      } else if (btn.dataset.type === 'expense') {
        btn.classList.add('bg-red-200');
      }
    }
  });

  renderTransactions(selectedCategory, selectedType);
});

// Filter transactions by category and update the active category button styles.
const categoryFilter = document.querySelector('#category-filter');
categoryFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');

  if (!button) {
    return;
  }

  selectedCategory = button.dataset.category;

  // Update active button
  categoryFilter.querySelectorAll('button').forEach((btn) => {
    const isActive = btn === button;
    btn.setAttribute('aria-pressed', String(isActive));

    const inactiveColors = [
      'bg-red-200',
      'bg-yellow-200',
      'bg-blue-200',
      'bg-neutral-200',
    ];
    btn.classList.remove(...inactiveColors, 'bg-neutral-900', 'text-white');

    if (isActive) {
      btn.classList.add('bg-neutral-900', 'text-white');
    } else {
      const colors = {
        All: 'bg-neutral-200',
        Food: 'bg-red-200',
        Transport: 'bg-yellow-200',
        Study: 'bg-blue-200',
        Other: 'bg-neutral-200',
      };
      btn.classList.add(colors[btn.dataset.category], 'text-neutral-900');
    }
  });
  renderTransactions(selectedCategory, selectedType);
});
renderTransactions(selectedCategory, selectedType);

// Updates the income, expense, balance, and biggest-expense summary values.
function renderSummary() {
  const incomeCents = totalCents(filterByType(transactions, 'income'));
  const expenseCents = totalCents(filterByType(transactions, 'expense'));

  const biggestExpenseCents = biggestExpense(transactions);

  document.querySelector('#income').textContent = formatMoney(incomeCents);

  document.querySelector('#expense').textContent = formatMoney(expenseCents);

  document.querySelector('#balance').textContent = formatMoney(
    incomeCents - expenseCents,
  );

  document.querySelector('#biggest-expense').textContent =
    biggestExpenseCents === null
      ? formatMoney(0)
      : formatMoney(biggestExpenseCents.amountCents);
}
renderSummary();

// Show total expense group by category
let categoryChart;

function renderCategoryChart() {
  const totalsByCategory = totalByCategory(transactions);

  const labels = Object.keys(totalsByCategory);

  const data = labels.map((category) => totalsByCategory[category] / 100);

  const colorsByCategory = {
    Food: '#ef4444',
    Transport: '#facc15',
    Study: '#3b82f6',
    Other: '#a3a3a3',
  };

  const backgroundColor = labels.map(
    (category) => colorsByCategory[category] || '#a3a3a3',
  );

  if (!categoryChart) {
    const canvas = document.querySelector('#categoryChart');

    categoryChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [
          {
            data: data,
            backgroundColor: backgroundColor,
            borderColor: '#000',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right' },
        },
      },
    });

    return;
  }

  categoryChart.data.labels = labels;
  categoryChart.data.datasets[0].data = data;
  categoryChart.data.datasets[0].backgroundColor = backgroundColor;
  categoryChart.update();
}
renderCategoryChart();

// Listen for expense form submissions and add the new expense to the transaction list.
const expenseForm = document.querySelector('#expense-form');
const messageEl = document.querySelector('#form-message');
expenseForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const note = document.querySelector('#note').value.trim();
  if (!note) {
    messageEl.textContent = 'Please write a note.';
    return;
  }

  const amount = document.querySelector('#amount').value;
  const amountCents = Math.round(Number(amount) * 100);
  if (amount === '') {
    messageEl.textContent = 'Amount must be greater than 0';
    return;
  }
  if (amountCents <= 0) {
    messageEl.textContent = 'Amount must be greater than 0';
    return;
  }

  const category = document.querySelector('#category').value;

  const date = new Date().toISOString().slice(0, 10);

  const newTransaction = {
    id: Date.now(),
    note: note,
    date: date,
    category: category,
    type: 'expense',
    amountCents: amountCents,
  };

  // Clear message after successfull validation
  messageEl.textContent = '';

  transactions = addTransaction(transactions, newTransaction);
  renderTransactions(selectedCategory, selectedType);
  renderSummary();
  renderCategoryChart();
  expenseForm.reset();
});

// Checks whether the actual value matches the expected value and logs the result.
function check(name, actual, expected) {
  const ok = actual === expected;
  console.log(
    ok ? '✓' : '✗',
    name,
    ok ? '' : `(expected ${expected}, got ${actual})`,
  );
}

// Check that 450 cents are formatted as $4.50.
// check('Format 450', formatMoney(450), '$4.50');

// Check that the total for all transactions is calculated correctly.
// check('Total of all', totalCents(transactions), 30900);
// Check that an empty transaction list has a total of zero.
// check('Total of empty list', totalCents([]), 0);

// Check that exactly one transaction belongs to the Food category.
// check('Food count', filterByCategory(transactions, 'Food').length, 1);

// Check that exactly one transaction belongs to the expense type.
// check('Expense Count', filterByType(transactions, 'expense').length, 3);
// console.log(filterByType(transactions, 'income'));
// console.log(filterByType(transactions, 'expense'));

// Check that the summary returns the correct remaining balance.
// check('Balance', summarize(transactions).balanceCents, 29100);
// console.log(summarize(transactions));

// Check that adding a transaction increases the list length to five.
// check(
//   'new length',
//   addTransaction(transactions, {
//     id: 5,
//     note: 'Notebook',
//     category: 'Study',
//     type: 'expense',
//     amountCents: 300,
//   }).length,
//   5,
// );

// Check that adding a transaction does not modify the original transaction list.
// check('original length', transactions.length, 4);

// Check that the notes list contains all transaction notes in the original order.
// check('notes', notes.join(','), 'Salary,Lunch,Bus,Notebook');

// Check that the largest expense transaction is Lunch.
// check('biggest expense', biggestExpense(transactions).note, 'Lunch');

// Check that there is no biggest expense in an empty transaction list.
// check('biggest expense empty', biggestExpense([]), null);

// Check that food expenses total 450 cents.
// check('food total', totalByCategory(transactions).Food, 450);

// check('total expense', totalExpense(transactions), 900);

// Check the November 2026 summary (Salary, Lunch, Bus; Notebook is in October).
// const before = JSON.stringify(transactions);
// const november = monthlySummary(transactions, 11, 2026);
// check('nov income', november.incomeCents, 30000);
// check('nov expenses', november.expensesCents, 600);
// check('nov balance', november.balanceCents, 29400);
// check('nov count', november.transactionCount, 3);

// Check that a month with no transactions returns zero values.
// const empty = monthlySummary(transactions, 1, 2025);
// check('empty income', empty.incomeCents, 0);
// check('empty expenses', empty.expensesCents, 0);
// check('empty balance', empty.balanceCents, 0);
// check('empty count', empty.transactionCount, 0);

// Check that monthlySummary does not change the original transactions.
// check('original unchanged', JSON.stringify(transactions), before);

// Check that November 2025 has no transactions, even though November 2026 does.
// check(
//   'different year',
//   monthlySummary(transactions, 11, 2025).transactionCount,
//   0,
// );

// console.log(transactions.sum()); // Fake
// console.log(transactions.reduce()); // Reak
// console.log(transactions.sortBy()); // Fake
// console.log(transactions.toSorted()); // Real
// console.log(transactions.last()); // Fake
// console.log(transactions.at(-1)); // Real
// console.log(transactions.groupBy()); // Fake
// console.log(Math.sum(1, 2, 3)); // Fake

// console.log(document.querySelectorAll('#transaction-list li'));
// console.log(document.querySelector('#transaction-list').textContent);
