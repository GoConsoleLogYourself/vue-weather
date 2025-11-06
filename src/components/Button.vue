<script setup lang="ts"></script>

<template>
  <button class="button">
    <slot></slot>
  </button>
</template>

<style scoped>
.button {
  display: flex;
  gap: 9px;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  height: 53px;
  width: 100%;
  background: var(--gradient);
  padding: 14px;
  font-family: var(--font);
  font-size: 20px;
  font-weight: 600;
  color: var(--color-primary);
  cursor: pointer;
}
.button:hover {
  background: var(--gradient-inverted);
}
</style>
