import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '@/views/MenuView.vue'
import AboutView from '@/views/AproposView.vue'
import ReservationView from '@/views/ReservationView.vue'
import NotFound from '@/views/NotFound.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'home',
      component:HomeView,
      meta: { layout: 'DefaultLayout' },
    },
    {
      path:'/apropos',
      name:'about',
      component:AboutView,
      meta: { layout: 'DefaultLayout' },
    },
    {
      path:'/menu',
      name:'menu',
      component:MenuView,
      meta: { layout: 'DefaultLayout' },
    },

    {
      path:'/reservation',
      name:'reservation',
      component:ReservationView,
      meta: { layout: 'DefaultLayout' },

    },
    {
      path:'/:pathMatch(.*)*',
      name:'404',
      component:NotFound,
      meta: { layout: 'NoLayout' },
    },

  ],
})

export default router
