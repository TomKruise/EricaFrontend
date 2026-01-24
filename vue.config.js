const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    // 端口（可选，如果你想改默认 8080）
    // port: 8080,

    // 代理配置（最重要部分）
    proxy: {
      // 所有以 /api 开头的请求都会被代理到目标服务器
      '/api': {
        target: 'http://localhost:8081/api',  // ← 你的后端地址（MVC: 8081 或 WebFlux: 8082）
        changeOrigin: true,               // 修改请求头中的 Origin 为目标地址（重要，解决跨域）
        pathRewrite: { '^/api': '' }      // 把 /api 前缀去掉（可选，根据后端路由决定）
      }
    }
  }
})
