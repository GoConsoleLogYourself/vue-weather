<script setup lang="ts">
import { onMounted, provide, ref, watch } from "vue";
import RightPanel from "./components/RightPanel.vue";
import LeftPanel from "./components/LeftPanel.vue";
import { cityProvide } from "./constants";

const API_ENDPOINT = " http://api.weatherapi.com/v1";

let city = ref("Moscow");
const data = ref();
const error = ref();
const activeIdx = ref(0);

provide(cityProvide, city);
watch(city, () => {
  getCity(city.value);
});

onMounted(() => {
  getCity(city.value);
});

const getCity = async (city: string) => {
  const params = new URLSearchParams({
    q: city,
    lang: "ru",
    key: "fecc33bdd17f422aa3743830250511",
    days: "3",
  });
  const res = await fetch(`${API_ENDPOINT}/forecast.json?${params.toString()}`);
  if (res.status != 200) {
    error.value = await res.json();
    data.value = null;
    return;
  }
  error.value = null;
  data.value = await res.json();
};
</script>

<template>
  <main class="main">
    <div class="left">
      <LeftPanel v-if="data" :day-data="data.forecast.forecastday[activeIdx]" />
    </div>
    <div class="right">
      <RightPanel
        :data
        :error
        :active-idx="activeIdx"
        @select-index="i => (activeIdx = i)"
      />
    </div>
  </main>
</template>

<style scoped>
.main {
  display: flex;
  align-items: center;
  justify-content: center;
}
.right {
  background: var(--color-bg-main);
  padding: 60px 50px;
  border-radius: 0 25px 25px 0;
}
.left {
  position: relative;
  width: 500px;
  height: 680px;
  border-radius: 30px;
  overflow: hidden;
}
.left::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url("../Sun.jpg");
  background-size: cover;
  background-position: center;
  opacity: 0.3;
  z-index: -1;
}
</style>
