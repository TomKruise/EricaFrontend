<template>
  <div class="home-apple-style">
    <NavBar />

    <!-- Hero 区（全屏大图 + 标题） -->
    <section class="hero" v-if="featuredProduct">
      <div class="hero-content">
        <h1>{{ featuredProduct.name }}</h1>
        <p class="subtitle">{{ featuredProduct.description }}</p>
        <p class="price">¥{{ featuredProduct.price }}</p>
        <div class="actions">
          <el-button type="primary" size="large" round>了解更多</el-button>
          <el-button size="large" round>立即询价</el-button>
        </div>
      </div>
      <img :src="featuredProduct.imageUrl" class="hero-image" />
    </section>

    <!-- 如果没有商品 -->
    <div v-if="products.length === 0" class="empty-section">
      <el-empty description="暂无商品，请先在管理页面添加商品"></el-empty>
    </div>

    <!-- 每个商品一个大 Section（Apple 风格堆叠） -->
    <section v-for="product in otherProducts" :key="product.id" class="product-section">
      <div class="section-content">
        <h2>{{ product.name }}</h2>
        <p class="section-subtitle">{{ product.description }}</p>
        <p class="section-price">¥{{ product.price }}</p>
        <div class="section-actions">
          <el-button type="primary" round>了解更多</el-button>
          <el-button round>立即询价</el-button>
        </div>
      </div>
      <img :src="product.imageUrl" class="section-image" />
    </section>

    <!-- 页脚（简单版） -->
    <footer class="footer">
      <p>&copy; 2026 Your Company. All rights reserved.</p>
      <p>联系我们：info@yourcompany.com | +86-123-4567890</p>
    </footer>
  </div>
</template>

<script>
import axios from 'axios'
import NavBar from './NavBar.vue'

export default {
  components: { NavBar },
  data() {
    return {
      products: [],
      featuredProduct: null,    // 第一件作为 Hero
      otherProducts: []
    }
  },
  mounted() {
    this.fetchProducts()
  },
  methods: {
    async fetchProducts() {
      try {
        const res = await axios.get('http://localhost:8081/api/products')
        this.products = res.data
        if (this.products.length > 0) {
          this.featuredProduct = this.products[0]
          this.otherProducts = this.products.slice(1)
        }
      } catch (err) {
        console.error(err)
      }
    }
  }
}
</script>

<style scoped>
.home-apple-style {
  padding-top: 60px; /* 为固定导航留空间 */
  background: #000;
  color: #f5f5f7;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.hero {
  position: relative;
  height: 100vh;
  min-height: 600px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.hero-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.7;
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
}
.hero h1 {
  font-size: 80px;
  font-weight: 600;
  margin: 0 0 20px;
}
.subtitle {
  font-size: 32px;
  margin: 0 0 20px;
  opacity: 0.9;
}
.price {
  font-size: 48px;
  font-weight: bold;
  margin: 30px 0;
  color: #ff9500;
}
.actions .el-button {
  margin: 0 10px;
  padding: 12px 30px;
  font-size: 20px;
}

.product-section {
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 100px 20px;
}
.section-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.6;
}
.section-content {
  position: relative;
  z-index: 2;
  max-width: 700px;
}
.section-content h2 {
  font-size: 64px;
  font-weight: 600;
  margin: 0 0 20px;
}
.section-subtitle {
  font-size: 28px;
  margin: 0 0 20px;
}
.section-price {
  font-size: 40px;
  margin: 30px 0;
  color: #ff9500;
}
.section-actions .el-button {
  margin: 0 10px;
  padding: 10px 26px;
  font-size: 18px;
}

.empty-section {
  height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer {
  background: #111;
  color: #888;
  text-align: center;
  padding: 60px 20px;
  font-size: 14px;
}
</style>