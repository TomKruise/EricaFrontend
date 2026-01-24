<template>
    <div class="login-container">
      <NavBar />
      <el-card class="login-card">
        <h2>管理员登录</h2>
        <el-form :model="form" :rules="rules" ref="formRef">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="用户名" />
          </el-form-item>
          <el-form-item prop="password">
            <el-input v-model="form.password" type="password" placeholder="密码" />
          </el-form-item>
          <el-button type="primary" style="width:100%" @click="login">登录</el-button>
          <p style="margin-top:20px; text-align:center">
            没有账号？<el-link type="primary" @click="register">立即注册</el-link>
          </p>
        </el-form>
      </el-card>
    </div>
  </template>
  
  <script>
  import axios from 'axios'
  import { ElMessage } from 'element-plus'
  import NavBar from './NavBar.vue'
  import { login } from '@/api' // 假设有一个登录的 API 方法
  
  export default {
    components: { NavBar },
    data() {
      return {
        form: { username: '', password: '' },
        rules: {
          username: [{ required: true, message: '请输入用户名' }],
          password: [{ required: true, message: '请输入密码' }]
        }
      }
    },
    methods: {
      async login() {
        try {
          const res = await login(this.form)
          localStorage.setItem('token', res.token)
          ElMessage.success('登录成功')
          this.$router.push('/manage')
        } catch (err) {
          ElMessage.error('登录失败：' + (err.response?.data || '未知错误'))
        }
      },
      register() {
        // 简单弹窗注册
        this.$prompt('请输入用户名', '注册').then(({ value }) => {
          const username = value
          this.$prompt('请输入密码', '注册', { inputType: 'password' }).then(({ value: password }) => {
            axios.post('http://localhost:8081/api/auth/register', { username, password })
              .then(() => {
                ElMessage.success('注册成功，请登录')
              })
          })
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .login-container {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea, #764ba2);
  }
  .login-card {
    width: 400px;
    padding: 20px;
  }
  </style>