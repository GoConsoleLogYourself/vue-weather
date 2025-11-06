<script setup lang="ts">
const data = defineModel<string>({ required: true });
</script>

<template>
  <input  class="input" v-model="data" />
</template>

<style scoped>
.input {
  color: var(--color-primary);
  border-radius: 10px;
  border: none;
  font-size: 18px;
  padding: 15px 20px;
  width: 260px;
  height: 53px;
  background: var(--color-bg-card);
  box-shadow: 1px 2px 4px 0px var(--color-bg-main);
}
.input::placeholder {
  color: var(--color-text-placeholred);
  text-align: center;
}
</style>
