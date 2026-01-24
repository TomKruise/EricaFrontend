<template>
    <div class="contact" style="padding-top: 60px;">
      <NavBar />
      <el-container direction="vertical" style="max-width: 800px; margin: 0 auto; padding: 40px 20px;">
        <h1>{{ $t('contact_title') }}</h1>
        <el-form ref="formRef" :model="form" :rules="rules" label-width="auto">
          <el-form-item :label="$t('name')" prop="name">
            <el-input v-model="form.name" placeholder="请输入您的姓名" />
          </el-form-item>
          <el-form-item :label="$t('email')" prop="email">
            <el-input v-model="form.email" placeholder="请输入您的邮箱" />
          </el-form-item>
          <el-form-item :label="$t('message')" prop="message">
            <el-input v-model="form.message" type="textarea" :rows="5" placeholder="请输入您的消息" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submit">{{ $t('submit') }}</el-button>
          </el-form-item>
        </el-form>
      </el-container>
    </div>
    <FootBar />
  </template>
  
  <script>
  import axios from 'axios'
  import { ElMessage } from 'element-plus'
  import NavBar from './NavBar.vue'
  import FootBar from './FootBar.vue'
  
  export default {
    components: { NavBar, FootBar },
    data() {
      return {
        form: { name: '', email: '', message: '' },
        rules: {
          name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
          email: [
            { required: true, message: '请输入邮箱', trigger: 'blur' },
            { type: 'email', message: '请输入有效邮箱', trigger: 'blur' }
          ],
          message: [{ required: true, message: '请输入消息', trigger: 'blur' }]
        }
      }
    },
    methods: {
      submit() {
        this.$refs.formRef.validate(async (valid) => {
          if (valid) {
            try {
              await axios.post('http://localhost:8081/api/contact', this.form)
              ElMessage.success('提交成功！我们会尽快回复您。')
              this.form = { name: '', email: '', message: '' }
            } catch (err) {
              ElMessage.error('提交失败')
            }
          }
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .contact {
    background: #f9f9f9;
    min-height: 100vh;
  }
  h1 {
    text-align: center;
    margin-bottom: 40px;
  }
  @media (max-width: 767px) {
    h1 { font-size: 32px; }
    .el-form { width: 100%; }
  }
  </style>