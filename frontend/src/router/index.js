import { createRouter, createWebHistory } from 'vue-router'
import PerfilView from '@/views/PerfilView.vue'
import RegistroView from '@/views/RegistroView.vue'
import LidosView from '@/views/LidosView.vue'
import AgendadosView from '@/views/AgendadosView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'Perfil', component: PerfilView },
    { path: '/lidos', name: 'Lidos', component: LidosView },
    { path: '/registro', name: 'Registro', component: RegistroView },
    { path: '/agendados', name: 'Agendados', component: AgendadosView },
  ],
})

export default router
