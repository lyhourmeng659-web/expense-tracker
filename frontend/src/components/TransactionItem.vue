<script setup>
import { formatMoney } from '@/utils/money';
import { formatDate } from '@/utils/date';
defineProps({
  transaction: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['delete-transaction']);
</script>

<template>
  <li
    class="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
  >
    <div class="min-w-0 flex-1">
      <!-- Title -->
      <p class="wrap-break-word font-bold text-neutral-900">
        {{ transaction.note }}
      </p>
      <!-- Category and Type badge -->
      <div class="mt-2 flex flex-wrap items-center gap-2">
        <span
          class="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-semibold text-neutral-700"
          >{{ transaction.category }}</span
        >
        <span
          class="rounded-md px-2 py-0.5 text-xs font-bold"
          :class="
            transaction.type === 'income'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          "
          >{{ transaction.type }}</span
        >
      </div>
    </div>

    <!-- Date time -->
    <time
      class="text-sm text-neutral-500 sm:min-w-24"
      :datetime="transaction.date"
      >{{ formatDate(transaction.date) }}</time
    >

    <!-- Amount -->
    <p
      class="shrink-0 font-extrabold tabular-nums sm:min-w-24 sm:text-right"
      :class="transaction.type === 'income' ? 'text-green-700' : 'text-red-700'"
    >
      {{
        (transaction.type === 'income' ? '+' : '-') +
        formatMoney(Math.abs(transaction.amountCents))
      }}
    </p>

    <!-- Delete Button -->
    <button
      type="button"
      @click="emit('delete-transaction', transaction.id)"
      class="shrink-0 rounded-md border-2 border-red-700 px-3 py-1 text-sm font-bold text-red-700 transition hover:bg-red-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      :aria-label="`Delete transaction: ${transaction.note}`"
    >
      Delete
    </button>
  </li>
</template>
