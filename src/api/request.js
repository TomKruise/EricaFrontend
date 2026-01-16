// src/api/request.js
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'

// 根据环境变量设置基础 URL（开发用代理，生产用实际地址）
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

// 创建 axios 实例
const service = axios.create({
  baseURL,
  timeout: 15000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 统一携带 token（如果有）
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 可选：显示全局 loading（如果需要）
    // ElLoading.service({ fullscreen: true })

    return config
  },
  error => {
    console.error('Request Error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 可选：关闭 loading

    const res = response.data

    // 这里根据你的后端实际返回结构判断成功
    // 假设后端成功时返回 { code: 200, data: ..., msg: '成功' }
    if (res.code === 200 || res.code === 0) {
      return res.data // 直接返回 data，方便调用方使用
    }

    // 业务错误统一处理
    ElMessage.error(res.msg || '请求失败，请稍后重试')
    return Promise.reject(new Error(res.msg || 'Error'))
  },
  error => {
    // 关闭 loading

    // 处理 HTTP 状态码错误
    let message = '请求失败，请稍后重试'

    if (error.response) {
      switch (error.response.status) {
        case 400:
          message = '请求参数错误'
          break
        case 401:
          message = '未授权，请重新登录'
          // 可自动跳转登录页
          ElMessageBox.confirm('登录已过期，是否重新登录？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            localStorage.removeItem('token')
            location.href = '/login'
          })
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求的资源不存在'
          break
        case 500:
          message = '服务器内部错误'
          break
        default:
          message = `连接错误[${error.response.status}]`
      }
    } else if (error.request) {
      message = '网络异常，请检查网络连接'
    } else {
      message = error.message
    }

    ElMessage.error(message)
    return Promise.reject(error)
  }
)

export default service