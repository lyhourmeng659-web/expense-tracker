<script setup>
const props = defineProps({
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
    default: 'balance',
    validator(value) {
      return ['balance', 'income', 'expense'].includes(value);
    },
  },
});

// Declare the event
const emit = defineEmits(['view-details', 'delete']);

// Emit event to Parent
function handleViewDetails() {
  emit('view-details', {
    title: props.title,
    amount: props.amount,
    type: props.type,
  });
}

function handleDelete() {
  emit('delete', {
    title: props.title,
    amount: props.amount,
    type: props.type,
  });
}
</script>

<template>
  <div class="summary-card" :class="`summary-card--${type}`">
    <h3>{{ title }}</h3>
    <p>{{ amount }}</p>

    <button @click="handleViewDetails">View Details</button><br />
    <button @click="handleDelete">Delete</button>
  </div>
</template>
<style scoped>
.summary-card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
  margin-bottom: 12px;
}

.summary-card h3 {
  font-size: 16px;
  color: #666;
}

.summary-card p {
  font-size: 24px;
  font-weight: bold;
}

.summary-card--balance {
  border-left: 5px solid #64748b;
}

.summary-card--income {
  border-left: 5px solid #16a34a;
}

.summary-card--expense {
  border-left: 5px solid #dc2626;
}
</style>
