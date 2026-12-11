<script setup>
import { Doughnut } from 'vue-chartjs';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  plugins,
} from 'chart.js';
import { computed } from 'vue';

ChartJS.register(ArcElement, Tooltip, Legend);

const props = defineProps({
  categoryTotals: {
    type: Object,
    required: true,
  },
});

// Prepares category totals for the Doughnut Chart.
const chartData = computed(() => {
  const categories = Object.keys(props.categoryTotals);

  return {
    labels: categories,
    datasets: [
      {
        data: Object.values(props.categoryTotals),
        backgroundColor: categories.map((category) => {
          const colors = {
            Food: '#0f766e',
            Transport: '#facc15',
            Study: '#57534e',
            Utilities: '#3b82f6',
          };

          return colors[category] || '#a3a3a3';
        }),
        borderColor: '#000000',
        borderWidth: 2,
      },
    ],
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
    },
    tooltip: {
      callbacks: {
        label(context) {
          const amount = context.raw / 100;
          return ` ${context.label}: $${amount.toFixed(2)}`;
        },
      },
    },
  },
};
</script>

<template>
  <!-- Spending Trends -->
  <section class="min-w-0">
    <div class="mb-4">
      <h2 class="text-xl font-extrabold">Spending trends</h2>
      <p class="mt-1 text-sm text-neutral-600">See where your money goes</p>
    </div>
    <div
      class="rounded-lg border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000] sm:p-5"
    >
      <p class="mb-3 font-bold">By Category</p>
      <!-- Empty State: shown when there are no expenses -->
      <div
        v-if="Object.keys(categoryTotals).length === 0"
        class="flex min-h-56 flex-col items-center justify-center text-center sm:min-h-64"
      >
        <p class="font-bold text-neutral-900">No expenses yet</p>
        <p class="mt-1 max-w-xs text-sm text-neutral-600">
          Add an expense to see your spending breakdown by category.
        </p>
      </div>

      <!-- Doughnut Chart -->
      <div v-else class="relative h-56 sm:h-64">
        <Doughnut :data="chartData" :options="chartOptions" />
      </div>
    </div>
  </section>
</template>
