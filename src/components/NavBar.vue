<template>
    <div class="navbar">
      <div class="nav-container">
        <router-link to="/" class="logo">YourCompany</router-link>
        <div class="nav-links">
          <router-link to="/">主页</router-link>
          <router-link to="/products">所有商品</router-link>
          <router-link to="/manage">管理</router-link>
          <!-- 可扩展：关于我们、联系等 -->
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {}
  </script>
  
  <style scoped>
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(10px);
    color: white;
    height: 60px;
    z-index: 1000;
    transition: background 0.3s;
  }
  .navbar:hover {
    background: rgba(0, 0, 0, 0.95);
  }
  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    padding: 0 20px;
  }
  .logo {
    font-size: 24px;
    font-weight: bold;
    color: white;
    text-decoration: none;
  }
  .nav-links a {
    color: white;
    text-decoration: none;
    margin-left: 40px;
    font-size: 16px;
    opacity: 0.8;
  }
  .nav-links a:hover {
    opacity: 1;
  }
  .nav-links a.router-link-active {
    opacity: 1;
  }
  </style>