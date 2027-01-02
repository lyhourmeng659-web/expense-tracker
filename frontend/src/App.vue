<script setup>
import { computed, ref, watch } from 'vue';
import TransactionList from '@/components/TransactionList.vue';
import { formatMoney } from '@/utils/money';
import { incomeCategories, expenseCategories } from '@/utils/categories';
import {
  summarize,
  biggestExpense,
  filterByType,
  filterByCategory,
  categoryTotals,
  removeTransaction,
} from '@/utils/transactions';
import SummaryCard from '@/components/SummaryCard.vue';
import TransactionForm from '@/components/TransactionForm.vue';
import SpendingChart from '@/components/SpendingChart.vue';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';

// Stores the list of income and expense transactions.
const transactions = ref([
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
  {
    id: 5,
    note: 'Freelance',
    date: '2026-11-15',
    category: 'Freelance',
    type: 'income',
    amountCents: 10000,
  },
  {
    id: 6,
    note: 'Groceries',
    date: '2026-11-18',
    category: 'Food',
    type: 'expense',
    amountCents: 850,
  },
  {
    id: 8,
    note: 'Side project',
    date: '2026-11-22',
    category: 'Freelance',
    type: 'income',
    amountCents: 7500,
  },
]);

// Computes the overall balance, income, and expenses from all transactions.
const summary = computed(() => {
  return summarize(transactions.value);
});

// Finds the transaction with the largest expense amount.
const biggestExpenseTransaction = computed(() => {
  return biggestExpense(transactions.value);
});

// Builds the summary card data for the overview section.
const summaryCards = computed(() => [
  {
    id: 'balance',
    title: 'Balance',
    amount: formatMoney(summary.value.balanceCents),
    type: 'balance',
  },
  {
    id: 'income',
    title: 'Income',
    amount: formatMoney(summary.value.incomeCents),
    type: 'income',
  },
  {
    id: 'expense',
    title: 'Expense',
    amount: formatMoney(summary.value.expensesCents),
    type: 'expense',
  },
  {
    id: 'biggestExpense',
    title: 'Biggest Expense',
    amount: biggestExpenseTransaction.value
      ? formatMoney(biggestExpenseTransaction.value.amountCents)
      : formatMoney(0),
    type: 'biggestExpense',
  },
]);

// Stores the currently selected transaction type and category filter.
const selectedType = ref('all');
const selectedCategory = ref('all');
watch(selectedType, () => {
  if (!availableCategories.value.includes(selectedCategory.value)) {
    selectedCategory.value = 'all';
  }
});

// Returns the categories relevant to the selected transaction type.
const availableCategories = computed(() => {
  if (selectedType.value === 'income') {
    return incomeCategories;
  }

  if (selectedType.value === 'expense') {
    return expenseCategories;
  }

  return [...incomeCategories, ...expenseCategories];
});

// Returns transactions filtered by the selected type and category.
const filteredTransactions = computed(() => {
  let result = transactions.value;

  // Filter by Type
  if (selectedType.value !== 'all') {
    result = filterByType(result, selectedType.value);
  }

  // Filter by Category
  if (selectedCategory.value !== 'all') {
    result = filterByCategory(result, selectedCategory.value);
  }

  return result;
});

// Adds a new transaction and assigns it a unique ID.
function addTransaction(newTx) {
  // Generate a new unique ID based on the highest existing transaction ID.
  const nextId =
    transactions.value.reduce((highestId, transaction) => {
      return Math.max(highestId, transaction.id);
    }, 0) + 1;

  // Combine the generated ID with the new transaction data.
  const transactionWithId = {
    ...newTx,
    id: nextId,
  };

  // Add transaction to transactions.value
  transactions.value.push(transactionWithId);
}

// Removes a transaction by ID.
function deleteTransaction(id) {
  transactions.value = removeTransaction(transactions.value, id);
}

// Calculates expense totals grouped by category.
const spendingCategoryTotals = computed(() => {
  return categoryTotals(transactions.value);
});
</script>

<template>
  <div>
    <AppHeader />
    <main class="mx-auto w-full max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
      <!-- Summary Cards -->
      <section class="mb-8">
        <!-- Overview Header -->
        <div class="mb-4">
          <h2 class="text-xl font-extrabold">Overview</h2>
          <p class="mt-1 text-sm text-neutral-600">Your financial summary</p>
        </div>

        <div
          class="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 lg:grid-cols-4"
        >
          <!-- Summary 4 Card -->
          <SummaryCard
            v-for="card in summaryCards"
            :key="card.id"
            :title="card.title"
            :amount="card.amount"
            :type="card.type"
          />
        </div>
      </section>

      <!-- Dashboard Grid -->
      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <!-- Left Column: Transactions -->
        <section class="min-w-0 lg:col-span-2">
          <!-- Section Header -->
          <div class="mb-5">
            <h2 class="text-xl font-extrabold">Transactions</h2>
            <p class="mt-1 text-sm text-neutral-600">
              View and manage your recent transactions
            </p>
          </div>

          <!-- Filter by Type -->
          <div class="mb-5">
            <p id="type-filter-label" class="mb-2 text-sm font-bold">
              Filter by type
            </p>
            <div
              role="group"
              aria-labelledby="type-filter-label"
              class="inline-flex divide-x-2 divide-black overflow-hidden rounded-lg border-2 border-black bg-white shadow-[3px_3px_0_#000]"
            >
              <button
                type="button"
                :aria-pressed="selectedType === 'all'"
                :class="
                  selectedType === 'all'
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-900'
                "
                class="cursor-pointer px-4 py-1.5 text-sm font-bold transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
                @click="selectedType = 'all'"
              >
                All
              </button>
              <button
                type="button"
                :aria-pressed="selectedType === 'income'"
                :class="
                  selectedType === 'income'
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-900'
                "
                class="cursor-pointer px-4 py-1.5 text-sm font-bold transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
                @click="selectedType = 'income'"
              >
                Income
              </button>
              <button
                type="button"
                :aria-pressed="selectedType === 'expense'"
                :class="
                  selectedType === 'expense'
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-900'
                "
                class="cursor-pointer px-4 py-1.5 text-sm font-bold transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
                @click="selectedType = 'expense'"
              >
                Expense
              </button>
            </div>
          </div>

          <!-- Filter by category -->
          <div class="mb-5">
            <p id="category-filter-label" class="mb-2 text-sm font-bold">
              Filter by category
            </p>

            <div
              role="group"
              aria-labelledby="category-filter-label"
              class="flex flex-wrap gap-2"
            >
              <!-- All Button -->
              <button
                type="button"
                @click="selectedCategory = 'all'"
                :aria-pressed="selectedCategory === 'all'"
                :class="
                  selectedCategory === 'all'
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-900'
                "
                class="cursor-pointer rounded-full border-2 border-black px-3 py-1 text-sm font-semibold transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                All
              </button>

              <!-- Available Categories -->
              <button
                v-for="category in availableCategories"
                :key="category"
                type="button"
                @click="selectedCategory = category"
                :aria-pressed="selectedCategory === category"
                :class="
                  selectedCategory === category
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-900'
                "
                class="cursor-pointer rounded-full border-2 border-black px-3 py-1 text-sm font-semibold transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                {{ category }}
              </button>
            </div>
          </div>

          <!-- Transaction List -->
          <TransactionList
            :transactions="filteredTransactions"
            :has-any-transactions="transactions.length > 0"
            @delete-transaction="deleteTransaction"
          />
        </section>

        <!-- Right Column: Sidebar -->
        <aside class="flex min-w-0 flex-col gap-8">
          <TransactionForm @add-transaction="addTransaction" />
          <SpendingChart :category-totals="spendingCategoryTotals" />
        </aside>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
