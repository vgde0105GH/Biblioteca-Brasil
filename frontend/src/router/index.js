import { createRouter, createWebHistory } from 'vue-router'
import PerfilView from '@/views/PerfilView.vue'
import RegistroView from '@/views/RegistroView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'Perfil', component: PerfilView },
    { path: '/registro', name: 'Registro', component: RegistroView },
  ],
})

export default router
