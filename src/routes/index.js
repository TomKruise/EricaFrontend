import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import ProductList from '../components/ProductList.vue'
import ProductManage from '../components/ProductManage.vue'
import Login from '../components/LoginPage.vue'
import About from '../components/AboutPage.vue'
import Contact from '../components/ContactPage.vue'
import ProductDetail from '@/components/ProductDetail.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductList },
  { path: '/login', component: Login },
  { path: '/manage', component: ProductManage },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/products/:id', component: ProductDetail, props: true}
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