<script setup lang="ts">
import SunIcon from "../icons/weather/SunIcon.vue";
import RainIcon from "../icons/weather/RainIcon.vue";
import CloudIcon from "../icons/weather/CloudIcon.vue";
import { computed } from "vue";
const { date, weatherCode, temp, isActive } = defineProps({
  weatherCode: Number,
  temp: Number,
  date: Date,
  isActive: Boolean,
});
let iconColor = computed(() => {
  return isActive ? "black" : "white";
});
</script>

<template>
  <button class="day-card" :class="{ active: isActive }">
    <SunIcon v-if="weatherCode! <= 1003" :color="iconColor" />
    <RainIcon
      v-if="weatherCode! >= 1009 && weatherCode! < 1063"
      :color="iconColor"
    />
    <CloudIcon v-if="weatherCode! >= 1063" :color="iconColor" />
    <div class="day-card__day">
      {{ date?.toLocaleDateString("ru-RU", { weekday: "short" }) }}
    </div>
    <div class="day-card__temp">{{ temp }} &deg;С</div>
  </button>
</template>

<style scoped>
.day-card {
  width: 100%;
  padding: 20px 24px;
  color: var(--color-primary);
  background-color: var(--color-bg-card);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  border: none;
  border-radius: 10px;
  box-shadow: 1px 2px 4px 0px var(--color-bg-main);
  cursor: pointer;
}
.day-card:not(.active):hover {
  background-color: #3a434f;
  transition: all 0.2s ease-in;
}
.day-card__day {
  font-size: 20px;
}
.day-card__temp {
  font: 20px;
  font-weight: 700;
}
.active {
  background-color: var(--color-primary);
  color: var(--color-primary-inverted);
}
</style>
