<script setup>
import { ref, watch, computed } from 'vue';

const note = ref('');
const amount = ref('');
const category = ref('Food');
const type = ref('expense');
const formMessage = ref('');

// Emits an event to notify the parent component that a new transaction should be added.
const emit = defineEmits(['add-transaction']);

// Categories available for income transactions.
const incomeCategories = ['Salary', 'Freelance', 'Business', 'Gift'];
// Categories available for expense transactions.
const expenseCateogries = ['Food', 'Transport', 'Study', 'Other'];

// Returns the category list that matches the selected transaction type.
const availableCategories = computed(() => {
  if (type.value === 'income') {
    return incomeCategories;
  }

  return expenseCateogries;
});

// Reset the selected category whenever the transaction type changes.
watch(type, (newType) => {
  console.log((category.value = newType === 'income' ? 'Salary' : 'Food'));
});

// Validates the transaction note and amount, returning an error message when validation fails.
function validateForm(amountCents) {
  if (!note.value.trim()) return 'Please enter a note.';

  if (!Number.isFinite(Number(amount.value)) || amountCents <= 0)
    return 'Please enter a valid amount.';

  return '';
}

// Handles form submission by validating the transaction fields and reporting the result.
function handleSubmit() {
  const amountCents = Math.round(Number(amount.value) * 100);
  const error = validateForm(amountCents);

  if (error) {
    formMessage.value = error;
    return;
  }

  const newTransaction = {
    note: note.value.trim(),
    amountCents,
    category: category.value,
    type: type.value,
    date: new Date().toISOString().slice(0, 10),
  };
  emit('add-transaction', newTransaction);
  formMessage.value = '';

  note.value = '';
  amount.value = '';
  type.value = 'expense';
  category.value = 'Food';
}
</script>

<template>
  <!-- Add an Expense Form -->
  <section>
    <div class="mb-4">
      <h2 class="text-xl font-extrabold">Add an expense</h2>
      <p class="mt-1 text-sm text-neutral-600">Record a new expense</p>
    </div>

    <form
      @submit.prevent="handleSubmit"
      class="flex flex-col gap-1 rounded-lg border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000] sm:p-5"
    >
      <!-- Transaction Type Selector -->
      <p class="mb-2 font-bold text-neutral-900">Transaction type</p>
      <div
        role="group"
        aria-labelledby="form-type-label"
        class="mb-3 grid grid-cols-2 gap-3"
      >
        <button
          type="button"
          @click="type = 'income'"
          :aria-pressed="type === 'income'"
          :class="
            type === 'income'
              ? 'bg-green-700 text-white'
              : 'bg-white text-neutral-900'
          "
          class="cursor-pointer rounded-md border-2 border-black px-3 py-2 font-bold shadow-[3px_3px_0_#000] transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Income
        </button>
        <button
          type="button"
          @click="type = 'expense'"
          :aria-pressed="type === 'expense'"
          :class="
            type === 'expense'
              ? 'bg-red-700 text-white'
              : 'bg-white text-neutral-900'
          "
          class="cursor-pointer rounded-md border-2 border-black px-3 py-2 font-bold shadow-[3px_3px_0_#000] transition-colors aria-[pressed=false]:hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Expense
        </button>
      </div>

      <!-- Note Field -->
      <label for="note" class="mt-1 font-bold text-neutral-900">Note</label>
      <input
        id="note"
        v-model="note"
        type="text"
        placeholder="Luch or Monthly salary"
        class="w-full rounded-md border-2 border-black bg-white p-2 shadow-[3px_3px_0_#000] transition-colors hover:bg-neutral-50 focus:outline-2 focus:outline-offset-2 focus:outline-black"
      />

      <!-- Amount Field -->
      <label for="amount" class="mt-3 font-bold text-neutral-900">Amount</label>
      <input
        id="amount"
        v-model="amount"
        type="number"
        placeholder="4.50"
        step="0.01"
        class="w-full rounded-md border-2 border-black bg-white p-2 shadow-[3px_3px_0_#000] transition-colors hover:bg-neutral-50 focus:outline-2 focus:outline-offset-2 focus:outline-black"
      />

      <!-- Category Option -->
      <label for="category" class="mt-3 font-bold text-neutral-900"
        >Category</label
      >
      <select
        id="category"
        v-model="category"
        class="w-full cursor-pointer rounded-md border-2 border-black bg-white p-2 text-neutral-900 shadow-[3px_3px_0_#000] transition-colors hover:bg-neutral-50 focus:outline-2 focus:outline-offset-2 focus:outline-black"
      >
        <option
          v-for="category in availableCategories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>

      <!-- Button Add Transaction -->
      <button
        type="submit"
        class="mt-5 w-full cursor-pointer rounded-md border-2 border-black bg-neutral-900 p-2 font-bold text-white shadow-[4px_4px_0_#000] transition hover:bg-neutral-700 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        Add Transaction
      </button>
      <!-- Error Message -->
      <p
        role="status"
        aria-live="polite"
        class="mt-3 text-sm font-semibold text-red-700"
      >
        {{ formMessage }}
      </p>
    </form>
  </section>
</template>
