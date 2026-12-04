// Sample income and expense transactions; amounts are stored in cents, dates as 'YYYY-MM-DD'.
let transactions = [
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

// Categories available for each transaction type.
const categoriesByType = {
  income: ['Salary', 'Freelance', 'Business', 'Gift'],
  expense: ['Food', 'Transport', 'Study', 'Other'],
};

// Renders transactions with note, category, type, date, and amount.
function renderTransactions(category = selectedCategory, type = selectedType) {
  const transactionList = document.querySelector('#transaction-list');

  // Remove previously rendered transactions.
  transactionList.replaceChildren();

  let visibleTransactions = transactions;

  // Apply category filter.
  if (category !== 'All') {
    visibleTransactions = filterByCategory(visibleTransactions, category);
  }

  // Apply type filter.
  if (type !== 'All') {
    visibleTransactions = filterByType(visibleTransactions, type);
  }

  // Show an empty state when there are no matching transactions.
  if (visibleTransactions.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'py-10 text-center';

    const emptyTitle = document.createElement('p');
    emptyTitle.className = 'font-bold text-neutral-900';

    const emptyDescription = document.createElement('p');
    emptyDescription.className = 'mt-1 text-sm text-neutral-600';

    if (transactions.length === 0) {
      emptyTitle.textContent = 'No transactions yet';
      emptyDescription.textContent =
        'Start tracking your money by adding your first transaction.';
    } else {
      emptyTitle.textContent = 'No matching transactions';
      emptyDescription.textContent =
        'Try changing your filters to see more transactions.';
    }

    emptyItem.append(emptyTitle, emptyDescription);
    transactionList.appendChild(emptyItem);
    return;
  }

  // Category badge colors.
  const categoryColors = {
    Food: 'bg-red-200',
    Transport: 'bg-yellow-200',
    Study: 'bg-blue-200',
    Other: 'bg-neutral-200',
    Income: 'bg-green-200',
  };

  visibleTransactions.forEach((tx) => {
    const li = document.createElement('li');
    li.className =
      'flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between';

    // Left side: note, category, and type.
    const details = document.createElement('div');
    details.className = 'min-w-0 flex-1';

    const note = document.createElement('p');
    note.className = 'break-words font-bold text-neutral-900';
    note.textContent = tx.note;

    const labels = document.createElement('div');
    labels.className = 'mt-2 flex flex-wrap items-center gap-2';

    const categoryBadge = document.createElement('span');
    categoryBadge.className =
      'border border-black px-2 py-0.5 text-xs font-bold text-neutral-900';
    categoryBadge.classList.add(
      categoryColors[tx.category] || 'bg-neutral-200',
    );
    categoryBadge.textContent = tx.category;

    const typeBadge = document.createElement('span');
    typeBadge.className = 'border border-black px-2 py-0.5 text-xs font-bold';

    if (tx.type === 'income') {
      typeBadge.classList.add('bg-green-100', 'text-green-800');
      typeBadge.textContent = 'Income';
    } else {
      typeBadge.classList.add('bg-red-100', 'text-red-800');
      typeBadge.textContent = 'Expense';
    }

    labels.append(categoryBadge, typeBadge);
    details.append(note, labels);

    // Middle: transaction date.
    const date = document.createElement('time');
    date.className = 'text-sm text-neutral-500 sm:min-w-24';

    const dateValue = new Date(`${tx.date}T00:00:00`);
    date.dateTime = tx.date;
    date.textContent = Number.isNaN(dateValue.getTime())
      ? tx.date
      : dateValue.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });

    // Right side: transaction amount.
    const amount = document.createElement('p');
    amount.className = 'shrink-0 font-extrabold sm:text-right';

    const formattedAmount = formatMoney(Math.abs(tx.amountCents));

    if (tx.type === 'income') {
      amount.textContent = `+${formattedAmount}`;
      amount.classList.add('text-green-700');
    } else {
      amount.textContent = `-${formattedAmount}`;
      amount.classList.add('text-red-700');
    }

    li.append(details, date, amount);
    transactionList.appendChild(li);
  });
}

// Filter transactions by type and update the active type button styles.
const typeFilter = document.querySelector('#type-filter');
typeFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-type]');

  if (!button) return;

  selectedType = button.dataset.type;

  typeFilter.querySelectorAll('button').forEach((btn) => {
    const isActive = btn === button;

    btn.setAttribute('aria-pressed', String(isActive));

    // Reset all color styles so only one background/text class is ever applied
    btn.classList.remove(
      'bg-neutral-900',
      'text-white',
      'bg-green-200',
      'bg-red-200',
      'text-neutral-900',
    );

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

  renderCategoryFilter();
  renderTransactions(selectedCategory, selectedType);
});

// Filter transactions by category and update the active category button styles.
const categoryFilter = document.querySelector('#category-filter');
function renderCategoryFilter() {
  const incomeCategories = categoriesByType.income;
  const expenseCategories = categoriesByType.expense;

  let categories = [];

  if (selectedType === 'income') {
    categories = incomeCategories;
  } else if (selectedType === 'expense') {
    categories = expenseCategories;
  } else {
    categories = [...new Set([...incomeCategories, ...expenseCategories])];
  }

  // If the current category is unavailable for this type, reset to All.
  if (selectedCategory !== 'All' && !categories.includes(selectedCategory)) {
    selectedCategory = 'All';
  }

  categoryFilter.replaceChildren();

  const categoryOptions = ['All', ...categories];

  const categoryColors = {
    Food: 'bg-red-200',
    Transport: 'bg-yellow-200',
    Study: 'bg-blue-200',
    Salary: 'bg-green-200',
    Freelance: 'bg-green-200',
    Business: 'bg-green-200',
    Gift: 'bg-green-200',
    Other: 'bg-neutral-200',
  };

  categoryOptions.forEach((category) => {
    const button = document.createElement('button');
    const isActive = category === selectedCategory;

    button.type = 'button';
    button.dataset.category = category;
    button.setAttribute('aria-pressed', String(isActive));
    button.textContent = category;

    button.className =
      'cursor-pointer border-2 border-black px-3 py-1.5 text-sm font-bold shadow-[3px_3px_0_#000]';

    if (isActive) {
      button.classList.add('bg-neutral-900', 'text-white');
    } else {
      button.classList.add(
        categoryColors[category] || 'bg-neutral-200',
        'text-neutral-900',
      );
    }

    categoryFilter.appendChild(button);
  });
}

// Handle clicks on category buttons.
categoryFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');

  if (!button) {
    return;
  }

  selectedCategory = button.dataset.category;

  renderCategoryFilter();
  renderTransactions(selectedCategory, selectedType);
});

// Create the initial category buttons.
renderCategoryFilter();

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

// Render expense totals by cateogry using a doughnut chart.
let categoryChart;

function renderCategoryChart() {
  const totalsByCategory = totalByCategory(transactions);

  const labels = Object.keys(totalsByCategory);

  const data = labels.map((category) => totalsByCategory[category] / 100);

  const chartContainer = document.querySelector('#category-chart-container');
  const emptyState = document.querySelector('#category-chart-empty');

  // Show an empty state when there are no expenses.
  if (labels.length === 0) {
    chartContainer.classList.add('hidden');
    emptyState.classList.remove('hidden');
    emptyState.classList.add('flex');

    // Clear existing chart data if a chart already exists.
    if (categoryChart) {
      categoryChart.data.labels = [];
      categoryChart.data.datasets[0].data = [];
      categoryChart.update();
    }
    return;
  }

  // Show the chart when expenses data is available.
  emptyState.classList.add('hidden');
  emptyState.classList.remove('flex');
  chartContainer.classList.remove('hidden');

  const colorsByCategory = {
    Food: '#ef4444',
    Transport: '#facc15',
    Study: '#3b82f6',
    Other: '#a3a3a3',
  };

  const backgroundColor = labels.map(
    (category) => colorsByCategory[category] || '#a3a3a3',
  );

  // Create the chart only once.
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
          legend: { position: 'bottom' },
        },
      },
    });

    return;
  }

  // Update the existing chart instead of creating another one.
  categoryChart.data.labels = labels;
  categoryChart.data.datasets[0].data = data;
  categoryChart.data.datasets[0].backgroundColor = backgroundColor;
  categoryChart.update();
}
renderCategoryChart();

// Form type is separate from the transaction list filter.
let formTransactionType = 'expense';

const formTypeSelector = document.querySelector('#form-type-selector');
const categorySelect = document.querySelector('#category');

// Updates the selected type button and the available categories
function setFormTransactionType(type) {
  formTransactionType = type;

  // Update selected button styles and accessibility state.
  formTypeSelector
    .querySelectorAll('button[data-form-type]')
    .forEach((button) => {
      const isActive = button.dataset.formType === type;

      button.setAttribute('aria-pressed', String(isActive));

      button.classList.remove(
        'bg-green-600',
        'bg-green-100',
        'text-green-900',
        'bg-red-600',
        'bg-red-100',
        'text-red-900',
        'text-white',
      );

      if (isActive && type === 'income') {
        button.classList.add('bg-green-600', 'text-white');
      } else if (isActive && type === 'expense') {
        button.classList.add('bg-red-600', 'text-white');
      } else if (type === 'income') {
        button.classList.add('bg-green-100', 'text-green-900');
      } else {
        button.classList.add('bg-red-100', 'text-red-900');
      }
    });

  // Replace the category options for the selected type.
  categorySelect.replaceChildren();

  categoriesByType[type].forEach((category) => {
    const options = document.createElement('option');
    options.value = category;
    options.textContent = category;
    categorySelect.appendChild(options);
  });
}

// Handle clicks on the Income / Expense buttons.
formTypeSelector.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-form-type]');
  if (!button) {
    return;
  }
  setFormTransactionType(button.dataset.formType);
});

// Initialize the form with Expense selected.
setFormTransactionType(formTransactionType);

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
    messageEl.textContent = 'Please write a amount.';
    return;
  }
  if (amountCents <= 0) {
    messageEl.textContent = 'Amount must be greater than 0.';
    return;
  }

  const category = categorySelect.value;
  const date = new Date().toISOString().slice(0, 10);

  const newTransaction = {
    id: Date.now(),
    note: note,
    date: date,
    category: category,
    type: formTransactionType,
    amountCents: amountCents,
  };

  // Clear the message after successfull validation.
  messageEl.textContent = '';

  transactions = addTransaction(transactions, newTransaction);

  // Re-render the list, summary, and chart.
  renderTransactions(selectedCategory, selectedType);
  renderSummary();
  renderCategoryChart();

  // Clear the form and return it to its default Expense state.
  expenseForm.reset();
  setFormTransactionType('expense');
});

renderTransactions(selectedCategory, selectedType);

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
