<template>
  <NavBar />
    <div style="padding-top: 60px;">
      <h2>商品展示</h2>
      <el-row :gutter="20">
        <el-col :span="8" v-for="product in products" :key="product.id">
          <el-card :body-style="{ padding: '0px' }">
            <img :src="product.imageUrl" class="image" />
            <div style="padding: 14px;">
              <span>{{ product.name }}</span>
              <div class="bottom">
                <time class="time">{{ product.description }}</time>
                <el-button type="text" class="button">价格: ¥{{ product.price }}</el-button>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  <FootBar />
  </template>
  
  <script>
  import NavBar from './NavBar.vue'
  import FootBar from './FootBar.vue'
  import { getProducts } from '@/api'
  
  export default {
    components: { NavBar, FootBar },
    data() {
      return {
        products: []
      }
    },
    mounted() {
      this.fetchProducts()
    },
    methods: {
      async fetchProducts() {
        this.products = await getProducts()
      }
    }
  }
  </script>
  
  <style>
  .image { width: 100%; height: 200px; object-fit: cover; }
  .bottom { margin-top: 13px; line-height: 12px; }
  .button { padding: 0; float: right; }
  .time { font-size: 13px; color: #999; }
  @media (max-width: 767px) {
  .toolbar { flex-direction: column; align-items: flex-start; }
  .toolbar .el-input { width: 100%; margin-bottom: 10px; }
  .el-table { font-size: 14px; }
  .el-dialog { width: 90% !important; }
}
  </style>