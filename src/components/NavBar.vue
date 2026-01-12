<template>
  <el-header class="navbar">
    <el-row justify="space-between" align="middle">
      <router-link to="/" class="logo">YourCompany</router-link>
      <el-menu
        :default-active="$route.path"
        class="nav-menu"
        mode="horizontal"
        :ellipsis="false"
        background-color="transparent"
        text-color="#fff"
        active-text-color="#fff"
        @select="handleSelect"
      >
        <el-menu-item index="/">{{ $t('home') }}</el-menu-item>
        <el-menu-item index="/products">{{ $t('products') }}</el-menu-item>
        <el-menu-item index="/about">{{ $t('about') }}</el-menu-item>
        <el-menu-item index="/contact">{{ $t('contact') }}</el-menu-item>
        <template v-if="isLoggedIn">
          <el-menu-item index="/manage">{{ $t('manage') }}</el-menu-item>
          <el-menu-item @click="logout">{{ $t('logout') }}</el-menu-item>
        </template>
        <el-menu-item v-else index="/login">{{ $t('login') }}</el-menu-item>
      </el-menu>
      <el-dropdown @command="changeLanguage">
        <el-button type="text" style="color: white;">
          {{ $t(currentLang) }} <el-icon><ArrowDown /></el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="zh">中文</el-dropdown-item>
            <el-dropdown-item command="en">English</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
      <!-- 手机端汉堡菜单 -->
      <el-dropdown v-if="isMobile" class="mobile-menu">
        <el-icon size="28" color="white"><Menu /></el-icon>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="$router.push('/')">{{ $t('home') }}</el-dropdown-item>
            <el-dropdown-item @click="$router.push('/products')">{{ $t('products') }}</el-dropdown-item>
            <el-dropdown-item @click="$router.push('/about')">{{ $t('about') }}</el-dropdown-item>
            <el-dropdown-item @click="$router.push('/contact')">{{ $t('contact') }}</el-dropdown-item>
            <template v-if="isLoggedIn">
              <el-dropdown-item @click="$router.push('/manage')">{{ $t('manage') }}</el-dropdown-item>
              <el-dropdown-item @click="logout">{{ $t('logout') }}</el-dropdown-item>
            </template>
            <el-dropdown-item v-else @click="$router.push('/login')">{{ $t('login') }}</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </el-row>
  </el-header>
</template>

<script>
import { Menu } from '@element-plus/icons-vue'
import { ArrowDown } from '@element-plus/icons-vue'

export default {
  components: { Menu, ArrowDown },
  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('token')
    },
    isMobile() {
      return window.innerWidth < 768
    },
    currentLang() {
      return this.$i18n.locale === 'zh' ? '中文' : 'English'
    }
  },
  methods: {
    handleSelect(index) {
      this.$router.push(index)
    },
    logout() {
      localStorage.removeItem('token')
      this.$router.push('/')
    },
    changeLanguage(lang) {
      this.$i18n.locale = lang
      localStorage.setItem('language', lang)
      // Element Plus 也会自动切换部分组件文字
    }
  },
  mounted() {
    window.addEventListener('resize', () => this.$forceUpdate())
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  height: 60px;
  z-index: 1000;
  padding: 0 20px;
}
.logo {
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}
.nav-menu {
  border: none;
}
.nav-menu .el-menu-item {
  opacity: 0.8;
}
.nav-menu .el-menu-item:hover,
.nav-menu .el-menu-item.is-active {
  opacity: 1;
}
.mobile-menu {
  display: none;
}
@media (max-width: 767px) {
  .nav-menu {
    display: none;
  }
  .mobile-menu {
    display: block;
  }
}
</style>