import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ProductView from '@/views/ProductView.vue'
import ContactView from '@/views/ContactView.vue'
import PanierView from '@/views/PanierView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import pro from '@/views/product.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/pro',
      name: 'pro',
      component: pro,
      meta: { layout: 'DefaultLayout' },
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { layout: 'DefaultLayout' },
    },
    {
        path:"/about",
        component:AboutView,
        name:"about",
        meta: { layout: 'DefaultLayout' },
      },
      {
        path:"/product",
        component:ProductView,
        name:"product",
        meta: { layout: 'DefaultLayout' },
      },
      {
        path:"/contact",
        component:ContactView,
        name:"contact",
        meta: { layout: 'DefaultLayout' },
      },
      {
        path:"/panier",
        component:PanierView,
        name:"panier",
        meta: { layout: 'DefaultLayout' },
      },
      {
      path:'/:pathMatch(.*)*',
      name:'404',
      component:NotFoundView,
      meta: { layout: 'NoLayout' },
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
  ],
})

export default router
