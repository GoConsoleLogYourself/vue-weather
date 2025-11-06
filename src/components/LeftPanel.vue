<script setup lang="ts">
import { computed, inject } from "vue";
import { cityProvide } from "../constants";
import LocationIcon from "../icons/LocationIcon.vue";
import SunIcon from "../icons/weather/SunIcon.vue";
import CloudIcon from "../icons/weather/CloudIcon.vue";
import RainIcon from "../icons/weather/RainIcon.vue";

const { dayData } = defineProps({
  dayData: Object,
});

const city = inject(cityProvide);

const day = computed(() => {
  return new Date(dayData?.date).toLocaleDateString("ru-RU", {
    weekday: "long",
  });
});
const date = computed(() => {
  return new Date(dayData?.date).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
});
const weatherCode = computed(() => {
  return dayData?.day.condition.code;
});
</script>

<template>
  <div class="paneLeft">
    <div>
      <div class="day">
        {{ day }}
      </div>
      <div class="date">
        {{ date }}
      </div>
      <div class="city">
        <LocationIcon />
        {{ city }}
      </div>
    </div>
    <div>
      <div class="wetherIcon">
        <SunIcon v-if="weatherCode <= 1003" :size="95" />
        <CloudIcon
          v-if="weatherCode >= 1006 && weatherCode < 1063"
          :size="95"
        />
        <RainIcon v-if="weatherCode >= 1063" :size="95" />
      </div>
      <div class="temp">
        {{ dayData?.day.avgtemp_c }}
      </div>
      <div class="condition">
        {{ dayData?.day.condition.text }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.paneLeft {
  display: flex;
  flex-direction: column;
  padding: 48px 32px;
  justify-content: space-between;
  height: 100%;
}
.day {
  font-size: 37px;
  font-weight: 700;
  text-transform: capitalize;
  margin-bottom: 16px;
}
.date {
  font-size: 22px;
  font-weight: 500;
  margin-bottom: 10px;
}
.wetherIcon {
  margin: 25px;
}
.city {
  display: flex;
  gap: 8px;
  align-items: center;
  text-transform: capitalize;
}
.temp {
  font-size: 50px;
  font-weight: 700;
  margin-bottom: 9px;
}
.condition {
  font-size: 30px;
  font-weight: 700;
}
</style>
