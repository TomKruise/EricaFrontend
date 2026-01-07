import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import ProductList from '../components/ProductList.vue'
import ProductManage from '../components/ProductManage.vue'
import Login from '../components/Login.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductList },
  { path: '/login', component: Login },
  { path: '/manage', component: ProductManage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    if (to.path === '/manage' && !token) {
      next('/login')
    } else {
      next()
    }
  })

export default router