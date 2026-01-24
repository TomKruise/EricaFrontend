<template>
    <div class="product-detail" style="padding-top: 80px;">
      <NavBar />
      <el-container style="max-width:1200px; margin:40px auto;">
        <!-- 轮播图展示所有图片 -->
        <el-carousel v-if="product.images && product.images.length > 0" height="500px" :interval="5000">
          <el-carousel-item v-for="(img, index) in product.images" :key="index">
            <img :src="img.imageUrl" style="width:100%; height:100%; object-fit:cover;" />
          </el-carousel-item>
        </el-carousel>
        
        <div v-else class="no-image">
          <el-empty description="暂无图片"></el-empty>
        </div>
  
        <h1>{{ product.name }}</h1>
        <p class="price">¥{{ product.price }}</p>
        <p>{{ product.description }}</p>
      </el-container>
    </div>
    <FootBar />
  </template>
  
  <script>
  import axios from 'axios'
  import NavBar from './NavBar.vue'
  import FootBar from './FootBar.vue'
  
  export default {
    components: { NavBar, FootBar },
    data() {
      return {
        product: { images: [] }
      }
    },
    async created() {
      const id = this.$route.params.id
      try {
        const res = await axios.get(`http://localhost:8081/api/products/${id}`)
        this.product = res.data
      } catch (err) {
        console.error(err)
      }
    }
  }
  </script>
  
  <style>
  .price { font-size: 36px; color: #ff9900; font-weight: bold; }
  .no-image { text-align: center; padding: 100px 0; }
  </style>