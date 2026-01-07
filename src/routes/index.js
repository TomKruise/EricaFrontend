import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import ProductList from '../components/ProductList.vue'
import ProductManage from '../components/ProductManage.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductList },
  { path: '/manage', component: ProductManage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router