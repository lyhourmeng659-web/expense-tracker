<script setup>
import { ref, watch, computed } from 'vue';
import { incomeCategories, expenseCategories } from '@/utils/categories';
import { getLocalDateString } from '@/utils/date';

const note = ref('');
const amount = ref('');
const category = ref('Food');
const type = ref('expense');
const formMessage = ref('');
const formMessageType = ref('error');

const emit = defineEmits(['add-transaction']);

const availableCategories = computed(() => {
  if (type.value === 'income') return incomeCategories;
  return expenseCategories;
});

watch(type, (newType) => {
  category.value = newType === 'income' ? 'Salary' : 'Food';
});

function validateForm(amountCents) {
  if (!note.value.trim()) return 'Please enter a note.';
  if (!Number.isFinite(Number(amount.value)) || amountCents <= 0) {
    return 'Please enter a valid amount.';
  }
  return '';
}

function handleSubmit() {
  const amountCents = Math.round(Number(amount.value) * 100);
  const error = validateForm(amountCents);

  if (error) {
    formMessageType.value = 'error';
    formMessage.value = error;
    return;
  }

  const newTransaction = {
    note: note.value.trim(),
    amountCents,
    category: category.value,
    type: type.value,
    date: getLocalDateString(),
  };

  emit('add-transaction', newTransaction);

  // Reset the form first, then show feedback so the success message remains visible.
  note.value = '';
  amount.value = '';
  type.value = 'expense';
  category.value = 'Food';

  formMessageType.value = 'success';
  formMessage.value = 'Transaction added successfully.';
}
</script>

<template>
  <!-- Add a Transaction Form -->
  <section>
    <div class="mb-4">
      <h2 class="text-xl font-extrabold">Add a transaction</h2>
      <p class="mt-1 text-sm text-neutral-600">
        Record a new income or expense
      </p>
    </div>

    <form
      @submit.prevent="handleSubmit"
      class="flex flex-col gap-1 rounded-lg border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000] sm:p-5"
    >
      <!-- Transaction Type Selector -->
      <p id="form-type-label" class="mb-2 font-bold text-neutral-900">
        Transaction type
      </p>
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
        placeholder="Lunch or Monthly salary"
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

      <!-- Form Feedback -->
      <p
        role="status"
        aria-live="polite"
        :class="
          formMessageType === 'success' ? 'text-green-700' : 'text-red-700'
        "
        class="mt-3 text-sm font-semibold"
      >
        {{ formMessage }}
      </p>
    </form>
  </section>
</template>
