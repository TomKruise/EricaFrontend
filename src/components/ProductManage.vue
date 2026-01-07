<template>
    <div>
      <h2>商品管理</h2>
      <el-button type="primary" @click="showAddDialog">添加商品</el-button>
      <el-table :data="products" style="width: 100%">
        <el-table-column prop="name" label="名称"></el-table-column>
        <el-table-column prop="description" label="描述"></el-table-column>
        <el-table-column prop="price" label="价格"></el-table-column>
        <el-table-column prop="imageUrl" label="图片URL"></el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button size="small" @click="editProduct(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteProduct(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
  
      <el-dialog v-model="dialogVisible" title="商品编辑">
        <el-form :model="form">
          <el-form-item label="名称"><el-input v-model="form.name"></el-input></el-form-item>
          <el-form-item label="描述"><el-input v-model="form.description"></el-input></el-form-item>
          <el-form-item label="价格"><el-input v-model="form.price"></el-input></el-form-item>
          <el-form-item label="图片URL"><el-input v-model="form.imageUrl"></el-input></el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveProduct">保存</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script>
  import axios from 'axios'
  
  export default {
    data() {
      return {
        products: [],
        dialogVisible: false,
        form: { id: null, name: '', description: '', price: 0, imageUrl: '' }
      }
    },
    mounted() {
      this.fetchProducts()
    },
    methods: {
      fetchProducts() {
        axios.get('http://localhost:8081/api/products').then(res => {
          this.products = res.data
        })
      },
      showAddDialog() {
        this.form = { id: null, name: '', description: '', price: 0, imageUrl: '' }
        this.dialogVisible = true
      },
      editProduct(product) {
        this.form = { ...product }
        this.dialogVisible = true
      },
      saveProduct() {
        if (this.form.id) {
          axios.put(`http://localhost:8081/api/products/${this.form.id}`, this.form).then(() => {
            this.fetchProducts()
            this.dialogVisible = false
          })
        } else {
          axios.post('http://localhost:8081/api/products', this.form).then(() => {
            this.fetchProducts()
            this.dialogVisible = false
          })
        }
      },
      deleteProduct(id) {
        axios.delete(`http://localhost:8081/api/products/${id}`).then(() => {
          this.fetchProducts()
        })
      }
    }
  }
  </script>