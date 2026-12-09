<script setup>
import SummaryCard from '@/components/SummaryCard.vue';
import { ref } from 'vue';
import BaseCard from '@/components/BaseCard.vue';

// Store all Summary Cards
const summaryCards = ref([
  {
    id: 1,
    title: 'Balance',
    amount: '$2,500.00',
    type: 'balance',
  },
  {
    id: 2,
    title: 'Income',
    amount: '$3,000.00',
    type: 'income',
  },
  {
    id: 3,
    title: 'Expense',
    amount: '$500.00',
    type: 'expense',
  },
  {
    id: 4,
    title: 'Savings',
    amount: '$1,200.00',
    type: 'balance',
  },
]);

// Store the selected card details
const selectedCard = ref(null);

// Store delete request
const deleteRequest = ref(null);

// Handle event from Child
function showCardDetails(card) {
  selectedCard.value = card;
}

function handleDelete(card) {
  deleteRequest.value = card;
}
</script>

<template>
  <main>
    <h1>My Expense Tracker - Vue 3</h1>

    <!-- Render Summary Cards -->
    <SummaryCard
      v-for="card in summaryCards"
      :key="card.id"
      :title="card.title"
      :amount="card.amount"
      :type="card.type"
      @view-details="showCardDetails"
      @delete="handleDelete"
    />

    <BaseCard v-if="selectedCard">
      <template #header>
        <h2>Selected Card Details</h2>
      </template>

      <p>Title: {{ selectedCard.title }}</p>
      <p>Amount: {{ selectedCard.amount }}</p>
      <p>Type: {{ selectedCard.type }}</p>

      <template #footer>
        <button @click="selectedCard = null">Close Details</button>
      </template>
    </BaseCard>

    <BaseCard v-if="deleteRequest">
      <template #header>
        <h2>Delete Request</h2>
      </template>

      <p>You selected: {{ deleteRequest.title }}</p>
      <p>Type: {{ deleteRequest.type }}</p>

      <template #footer>
        <button @click="deleteRequest = null">Cancel</button>
      </template>
    </BaseCard>
  </main>
</template>
