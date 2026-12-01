import { createRouter, createWebHistory } from 'vue-router'

import FeedView from '../views/FeedView.vue'
import PerfilView from '../views/PerfilView.vue'
import GenerosView from '../views/GenerosView.vue'

const routes = [
  {
    path: '/',
    name: 'Feed',
    component: FeedView
  },
  {
    path: '/perfil',
    name: 'Perfil',
    component: PerfilView
  },
  {
    path: '/generos',
    name: 'Generos',
    component: GenerosView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router