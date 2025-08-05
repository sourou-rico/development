import Liste from '@/components/liste.vue'
// import ListeEmploye from '@/components/ListeEmploye.vue'
import DashboardRH from '@/views/DashboardRH.vue'
import Login from '@/views/Login.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Login',
      component: Login,
    },
    {
      path: '/dashboard',
      name: 'dasboard',
      component: DashboardRH,
    },
      {
      path: '/liste-employes',
      name: 'employe',
      component: Liste,
    },
  ],
})

export default router
