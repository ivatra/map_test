import { createApp } from "vue";

import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";
import "ol/ol.css";
import "./styles/main.scss";
import App from "./app.vue";
import { vuetify } from "./plugins/vuetify";

createApp(App).use(vuetify).mount("#app");
