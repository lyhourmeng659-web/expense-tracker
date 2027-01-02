<script setup>
import TransactionItem from './TransactionItem.vue';
defineProps({
  transactions: {
    type: Array,
    required: true,
  },
  hasAnyTransactions: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['delete-transaction']);
</script>

<template>
  <div
    class="rounded-lg border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000] sm:p-5"
  >
    <!-- Show matching transactions -->
    <ul v-if="transactions.length > 0" class="divide-y divide-neutral-200">
      <TransactionItem
        v-for="tx in transactions"
        :key="tx.id"
        :transaction="tx"
        @delete-transaction="emit('delete-transaction', $event)"
      />
    </ul>

    <!-- Show empty state -->
    <div v-else class="py-10 text-center">
      <!-- No transations at all -->
      <template v-if="!hasAnyTransactions">
        <p class="font-bold text-neutral-900">No transactions found.</p>
        <p class="mt-1 text-sm text-neutral-600">
          Start tracking your money by adding your first transaction.
        </p>
      </template>

      <!-- No matching transactions -->
      <template v-else>
        <p class="font-bold text-neutral-900">No matching transactions</p>
        <p class="mt-1 text-sm text-neutral-600">
          Try changing your filters to see more transactions.
        </p></template
      >
    </div>
  </div>
</template>
