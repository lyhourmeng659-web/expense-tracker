<script setup>
import { Doughnut } from 'vue-chartjs';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { computed } from 'vue';
import { formatMoney } from '@/utils/money';

ChartJS.register(ArcElement, Tooltip, Legend);

const props = defineProps({
  categoryTotals: {
    type: Object,
    required: true,
  },
});

// Prepare the category totals and a screen-reader-friendly description.
const chartData = computed(() => {
  const categories = Object.keys(props.categoryTotals);

  return {
    labels: categories,
    datasets: [
      {
        data: Object.values(props.categoryTotals),
        backgroundColor: categories.map((category) => {
          const colors = {
            Food: '#0F766E',
            Transport: '#FACC15',
            Study: '#57534E',
            Other: '#D6D3D1',
          };

          return colors[category] || '#a3a3a3';
        }),
        borderColor: '#000',
        borderWidth: 2,
      },
    ],
  };
});

const chartAriaLabel = computed(() => {
  const categories = Object.keys(props.categoryTotals);

  if (categories.length === 0) {
    return 'Expenses by category: no expense data yet.';
  }

  return `Expenses by category: ${categories
    .map(
      (category) =>
        `${category}: ${formatMoney(props.categoryTotals[category])}`,
    )
    .join(', ')}.`;
});

// Match Vanilla behavior: disable chart animation when reduced motion is preferred.
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: prefersReducedMotion ? 0 : 1000 },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#171717',
        font: {
          family:
            "ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'",
          size: 13,
          weight: '600',
        },
        boxWidth: 12,
        boxHeight: 12,
      },
    },
    tooltip: {
      callbacks: {
        label(context) {
          return ` ${context.label}: ${formatMoney(context.raw)}`;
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
        <Doughnut
          :data="chartData"
          :options="chartOptions"
          role="img"
          :aria-label="chartAriaLabel"
        />
      </div>
    </div>
  </section>
</template>
