<script setup lang="ts">
import CitySelect from "./CitySelect.vue";
import Stat from "./Stat.vue";
import Error from "./Error.vue";
import DayCard from "./DayCard.vue";
import { computed } from "vue";

const { activeIdx, data, error } = defineProps({
  error: Object,
  data: Object,
  activeIdx: Number,
});
const emit = defineEmits(["select-index", "select-city"]);
const errorMap = new Map([[1006, "Указанный город не найден"]]);
const errorDisplay = computed(() => {
  return errorMap.get(error?.error?.code);
});
const statData = computed(() => {
  return [
    {
      label: "Влажность",
      stat: data?.forecast.forecastday[activeIdx!].day.avghumidity + " %",
    },
    {
      label: "Вероятность дождя",
      stat:
        data?.forecast.forecastday[activeIdx!].day.daily_chance_of_rain + " %",
    },
    {
      label: "Ветер",
      stat: data?.forecast.forecastday[activeIdx!].day.maxwind_kph + " км/ч",
    },
  ];
});
</script>

<template>
  <Error v-if="error" :error="errorDisplay" />
  <div v-if="data?.current" class="stat-data">
    <div class="stat-list">
      <Stat :key="item.label" v-for="item in statData" v-bind="item" />
    </div>
    <div class="day-card-list">
      <DayCard
        v-for="(item, idx) in data.forecast.forecastday"
        :key="item.date"
        :weather-code="item.day.condition.code"
        :temp="item.day.avgtemp_c"
        :date="new Date(item.date)"
        :is-active="activeIdx == idx"
        @click="() => emit('select-index', idx)"
      />
    </div>
  </div>
  <CitySelect />
</template>

<style scoped>
.day-card-list {
  display: flex;
  margin-bottom: 70px;
  gap: 1px;
}
.stat-data {
  display: flex;
  flex-direction: column;
  gap: 80px;
}
.stat-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
