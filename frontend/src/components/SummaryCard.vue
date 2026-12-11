<script setup>
defineProps({
  id: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <!-- Card -->
  <div
    class="flex min-w-0 items-center gap-3 rounded-lg border-2 border-black bg-white p-3 shadow-[4px_4px_0_#000] sm:gap-4 sm:p-5"
  >
    <div
      class="flex size-10 shrink-0 items-center justify-center rounded-md border-2 border-black sm:size-12"
      :class="{
        'bg-teal-100 text-teal-700': type === 'balance',
        'bg-green-100 text-green-700': type === 'income',
        'bg-red-100 text-red-700': type === 'expense',
        'bg-yellow-100 text-yellow-700': type === 'biggestExpense',
      }"
    >
      <!-- Balance Icon -->
      <svg
        v-if="type === 'balance'"
        xmlns="http://www.w3.org/2000/svg"
        class="size-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M3 10h18M16 15h2M7 6V4h10v2" />
      </svg>

      <!-- Income Icon -->
      <svg
        v-else-if="type === 'income'"
        xmlns="http://www.w3.org/2000/svg"
        class="size-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>

      <!-- Expense Icon -->
      <svg
        v-else-if="type === 'expense'"
        xmlns="http://www.w3.org/2000/svg"
        class="size-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>

      <!-- Biggest Expense Icon -->
      <svg
        v-else-if="type === 'biggestExpense'"
        xmlns="http://www.w3.org/2000/svg"
        class="size-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M6 3h12v18l-6-4-6 4V3z" />
        <path d="M9 8h6M9 11h6" />
      </svg>
    </div>
    <div class="min-w-0">
      <p class="text-xs font-semibold text-neutral-600 sm:text-sm">
        {{ title }}
      </p>
      <p
        class="mt-1 wrap-break-word text-lg font-extrabold text-teal-700 sm:text-2xl"
        :class="{
          'text-teal-700': type === 'balance',
          'text-green-700': type === 'income',
          'text-red-700': type === 'expense',
          'text-yellow-700': type === 'biggestExpense',
        }"
      >
        {{ amount }}
      </p>
    </div>
  </div>
</template>
