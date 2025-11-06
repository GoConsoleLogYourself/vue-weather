import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";

const app = createApp(App);
app.directive("focus", {
  mounted: (el: HTMLInputElement) => el.focus(),
});
app.mount("#app");
