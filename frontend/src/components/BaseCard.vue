<template>
  <div class="base-card">
    <header class="base-card__header">
      <slot name="header"> Default Header </slot>
    </header>

    <div class="base-card__body">
      <slot> No content provided. </slot>
    </div>

    <footer class="base-card__footer">
      <slot name="footer" />
    </footer>
  </div>
</template>
<style scoped>
.base-card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
  margin-bottom: 16px;
}

.base-card__header {
  margin-bottom: 12px;
  border-bottom: 1px solid #ddd;
}

.base-card__body {
  padding: 8px 0;
}

.base-card__footer {
  margin-top: 12px;
}
</style>
