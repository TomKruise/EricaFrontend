<template>
    <el-dialog
      v-model="dialogVisible"
      title="修改密码"
      width="400px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="80px"
      >
        <el-form-item label="当前密码" prop="currentPassword">
          <el-input
            v-model="form.currentPassword"
            type="password"
            placeholder="请输入当前密码"
            show-password
          />
        </el-form-item>
  
        <el-form-item label="新密码" prop="newPassword">
          <el-input
            v-model="form.newPassword"
            type="password"
            placeholder="请输入新密码（6-20位）"
            show-password
          />
        </el-form-item>
  
        <el-form-item label="确认新密码" prop="confirmPassword">
          <el-input
            v-model="form.confirmPassword"
            type="password"
            placeholder="请再次输入新密码"
            show-password
          />
        </el-form-item>
      </el-form>
  
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确认修改</el-button>
      </template>
    </el-dialog>
  </template>
  
  <script setup>
  import { ref, reactive } from 'vue'
  import { ElMessage } from 'element-plus'
  import { defineExpose } from 'vue'
  import { changePassword } from '@/api' // 假设有一个修改密码的 API 方法
  
  const dialogVisible = ref(false)
  const formRef = ref(null)
  
  const form = reactive({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  
  const rules = reactive({
    currentPassword: [
      { required: true, message: '请输入当前密码', trigger: 'blur' }
    ],
    newPassword: [
      { required: true, message: '请输入新密码', trigger: 'blur' },
      { min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur' }
    ],
    confirmPassword: [
      { required: true, message: '请确认新密码', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value !== form.newPassword) {
            callback(new Error('两次输入密码不一致'))
          } else {
            callback()
          }
        },
        trigger: 'blur'
      }
    ]
  })
  
  const openDialog = () => {
    // 重置表单
    Object.assign(form, {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
    dialogVisible.value = true
  }
  
  const submitForm = async () => {
    if (!formRef.value) return
  
    await formRef.value.validate(async (valid) => {
      if (valid) {
        try {
          await changePassword({
            currentPassword: form.currentPassword,
            newPassword: form.newPassword
          })
          ElMessage.success('密码修改成功，请重新登录')
          dialogVisible.value = false
          
          // 可选：修改成功后自动退出登录
          // localStorage.removeItem('token')
          // router.push('/login')
        } catch (error) {
          // 错误已在 request 拦截器统一处理，这里通常不需要再写
        }
      }
    })
  }
  
  defineExpose({
    openDialog
  })
  </script>