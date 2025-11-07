import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './assets/css/styles.css'; // CSS global

createApp(App).use(router).mount('#app');