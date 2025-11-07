import { createRouter, createWebHistory } from 'vue-router';
import CadastroView from '@/views/CadastroView.vue';
import VisualizacaoView from '@/views/VisualizacaoView.vue';

const routes = [
  { path: '/', component: CadastroView },
  { path: '/visualizar', component: VisualizacaoView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;