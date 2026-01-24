<template>
    <div class="about" style="padding-top: 60px;">
      <NavBar />
      <el-container direction="vertical" style="max-width: 1200px; margin: 0 auto; padding: 40px 20px;">
        <h1>{{ $t('about_title') }}</h1>
        <p>{{ $t('company_desc') }}</p>
        <el-row :gutter="20">
          <el-col :span="24" :md="12">
            <p>{{ $t('about_content1') }}</p>
            <p>{{ $t('about_content2') }}</p>
            <p>{{ $t('about_content3') }}</p>
            <el-button type="primary">{{ $t('learn_more') }}</el-button>
          </el-col>
          <el-col :span="24" :md="12">
            <img src="https://via.placeholder.com/600x400" alt="公司图片" style="width:100%; border-radius:8px;" />
          </el-col>
        </el-row>
      </el-container>
    </div>
    <FootBar />
  </template>
  
  <script>
  import NavBar from './NavBar.vue'
  import FootBar from './FootBar.vue'
  
  export default {
    components: { NavBar, FootBar }
  }
  </script>
  
  <style scoped>
  .about {
    background: #f9f9f9;
    min-height: 100vh;
  }
  h1 {
    text-align: center;
    margin-bottom: 40px;
  }
  p {
    font-size: 18px;
    line-height: 1.6;
    margin-bottom: 20px;
  }
  @media (max-width: 767px) {
    h1 { font-size: 32px; }
    p { font-size: 16px; }
  }
  </style>