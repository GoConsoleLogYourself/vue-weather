<script setup lang="ts">
import { inject, ref, type Ref } from "vue";
import LocationIcon from "../icons/LocationIcon.vue";
import Button from "./Button.vue";
import Input from "./Input.vue";
import { cityProvide } from "../constants";

let isEdited = ref(false);
const city = inject<Ref<string>>(cityProvide);
const inputValue = ref(city?.value || "");

const select = () => {
  isEdited.value = false;
  if (city) {
    city.value = inputValue.value;
  }
};

const edit = () => {
  isEdited.value = true;
};
</script>

<template>
  <div class="city-select">
    <div v-if="isEdited" class="city-input">
      <Input
        placeholder="Введите город"
        v-model="inputValue"
        v-focus
        @keyup.enter="select()"
      />
      <Button @click="select">Сохранить</Button>
    </div>
    <Button v-else @click="edit">
      <LocationIcon />
      Изменить город
    </Button>
  </div>
</template>

<style scoped>
.city-input {
  display: flex;
  gap: 12px;
}
.city-select {
  width: 420px;
}
</style>
