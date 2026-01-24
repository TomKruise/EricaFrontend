<template>
    <NavBar />
    <div class="product-manage" style="padding-top: 60px;">
      <h1>{{ $t('product_management') }}</h1>
  
      <!-- 操作栏：搜索 + 添加按钮 -->
      <div class="toolbar">
        <el-input
          v-model="searchKeyword"
          placeholder="输入商品名称搜索"
          style="width: 300px; margin-right: 20px;"
          clearable
          @input="handleSearch"
        />
        <el-button type="primary" @click="openDialog(null)">
          <el-icon><Plus /></el-icon> 添加商品
        </el-button>
        <el-button type="primary" @click="openUserSettingDialog()" style="margin-left: 10px;">
          修改密码
        </el-button>
      </div>
  
      <!-- 商品表格 -->
      <el-table :data="tableData" style="width: 100%; margin-top: 20px;" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="商品名称" width="200" />
        <el-table-column prop="description" label="描述" show-overflow-tooltip />
        <el-table-column prop="price" label="价格" width="120">
          <template #default="scope">
            ¥{{ scope.row.price }}
          </template>
        </el-table-column>
        <el-table-column label="图片" width="150">
          <template #default="scope">
            <el-image
              :src="scope.row.imageUrl || defaultImg"
              :preview-src-list="[scope.row.imageUrl || defaultImg]"
              style="width: 80px; height: 80px; object-fit: cover;"
              fit="cover"
            >
              <template #error>
                <div class="image-slot">
                  <el-icon><Picture /></el-icon>
                </div>
              </template>
            </el-image>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="openDialog(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
  
      <!-- 分页 -->
      <div class="pagination" v-if="total > pageSize">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="total"
          :page-size="pageSize"
          :current-page="currentPage"
          @current-change="handlePageChange"
        />
      </div>
  
      <!-- 添加/编辑对话框 -->
      <el-dialog
        v-model="dialogVisible"
        :title="dialogType === 'add' ? '添加商品' : '编辑商品'"
        width="500px"
        destroy-on-close
      >
        <el-form
          ref="productFormRef"
          :model="form"
          :rules="rules"
          label-width="80px"
          status-icon
        >
          <el-form-item label="商品名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入商品名称" />
          </el-form-item>
          <el-form-item label="描述" prop="description">
            <el-input
              v-model="form.description"
              type="textarea"
              :rows="3"
              placeholder="请输入商品描述"
            />
          </el-form-item>
          <el-form-item label="价格" prop="price">
            <el-input-number
              v-model="form.price"
              :min="0"
              :step="0.01"
              style="width: 100%;"
            />
          </el-form-item>
          <el-form-item :label="$t('product_image')" prop="imageUrl">
            <!-- 上传组件 -->
            <el-upload
              action="http://localhost:8081/api/upload"
              :on-success="handleImageSuccess"
              :on-remove="handleRemove"
              :file-list="fileList"
              list-type="picture-card"
              :limit="10"
              accept="image/*"
              multiple
            >
              <el-button size="small" type="primary" v-if="!form.imageUrl">
                {{ $t('click_upload') }}
              </el-button>
            </el-upload>
            <div class="el-upload__tip">最多上传10张图片，支持拖拽排序</div>

            <!-- 已上传图片预览 + 删除按钮 -->
            <div v-if="form.imageUrl" class="image-preview-container">
              <img :src="form.imageUrl" class="upload-preview" />
              <div class="delete-overlay">
                <el-button
                  type="danger"
                  size="small"
                  circle
                  @click.stop="deleteImage"
                >
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
            </div>

            <!-- 重新上传按钮（当已有图片时） -->
            <el-upload
              v-if="form.imageUrl"
              action="http://localhost:8081/api/upload"
              :on-success="handleUploadSuccess"
              :show-file-list="false"
              accept="image/*"
              style="margin-top: 10px;"
            >
              <el-button size="small">{{ $t('click_upload') }} (更换图片)</el-button>
            </el-upload>
          </el-form-item>
          <el-form-item label="图片URL" prop="imageUrl">
            <el-input v-model="form.imageUrl" placeholder="请输入图片链接（如https://...）" />
            <div style="margin-top: 10px;" v-if="form.imageUrl">
              <el-image
                :src="form.imageUrl"
                style="width: 200px; height: 200px; object-fit: cover;"
                fit="cover"
              >
                <template #error>
                  <div style="font-size: 12px; color: #999;">图片加载失败</div>
                </template>
              </el-image>
            </div>
          </el-form-item>
        </el-form>
  
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </template>
      </el-dialog>
      <UserSetting ref="userSettingRef" />
    </div>
  </template>
  
  <script>
  import axios from 'axios'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { Plus, Picture, Delete } from '@element-plus/icons-vue'
  import NavBar from './NavBar.vue'
  import { getProducts, createProduct } from '@/api'
  import UserSetting from '@/components/UserSetting.vue'

  export default {
    components: { Plus, Picture, Delete, NavBar, UserSetting },
    data() {
      return {
        fileList: [], // 用于 el-upload 显示
        products: [],           // 所有商品数据
        tableData: [],          // 当前页显示的数据
        searchKeyword: '',
        loading: false,
        dialogVisible: false,
        dialogType: 'add',      // 'add' 或 'edit'
        currentPage: 1,
        pageSize: 10,
        total: 0,
        defaultImg: 'https://via.placeholder.com/80', // 默认占位图
        form: {
          id: null,
          name: '',
          description: '',
          price: 0,
          images: []  // [{ imageUrl: 'xxx' }, ...]
        },
        rules: {
          name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
          description: [{ required: true, message: '请输入描述', trigger: 'blur' }],
          price: [{ required: true, message: '请输入价格', trigger: 'change' }],
          imageUrl: [{ required: true, message: '请输入图片URL', trigger: 'blur' }]
        },
        productFormRef: null,
        userSettingRef: null
      }
    },
    mounted() {
      this.fetchProducts()
      this.userSettingRef = this.$refs.userSettingRef
    },
    methods: {
      openUserSettingDialog() {
        this.userSettingRef.openDialog(); // 调用 UserSetting 的方法
      },

        // eslint-disable-next-line
        handleImageSuccess(response, file, fileList) {
          // response 是上传后返回的 URL
          this.form.images.push({ imageUrl: response });
          this.fileList = fileList.map(f => ({
            name: f.name,
            url: f.response || f.url
          }));
        },
        
        handleRemove(file, fileList) {
          // 从 form.images 中移除对应项
          const index = this.form.images.findIndex(img => img.imageUrl === file.url);
          if (index > -1) this.form.images.splice(index, 1);
          this.fileList = fileList;
          
          // 可选：调用后端删除文件接口
          // axios.delete(`/api/upload/delete?filename=${file.url.split('/').pop()}`)
        },
        
      // 获取所有商品
      async fetchProducts() {
        this.loading = true
        try {
          const res = await getProducts()
          this.products = res.data
          this.total = this.products.length
          this.filterAndPaginate()
        } catch (err) {
          ElMessage.error('加载商品失败')
          console.error(err)
        } finally {
          this.loading = false
        }
      },
  
      // 搜索 + 分页过滤
      filterAndPaginate() {
        let filtered = this.products
        if (this.searchKeyword) {
          filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(this.searchKeyword.toLowerCase())
          )
        }
        this.total = filtered.length
        const start = (this.currentPage - 1) * this.pageSize
        this.tableData = filtered.slice(start, start + this.pageSize)
      },
  
      handleSearch() {
        this.currentPage = 1
        this.filterAndPaginate()
      },
  
      handlePageChange(page) {
        this.currentPage = page
        this.filterAndPaginate()
      },
  
      // 打开弹窗（添加或编辑）
      openDialog(row) {
        if (row) {
          this.dialogType = 'edit'
          this.form = { ...row }
        } else {
          this.dialogType = 'add'
          this.form = { id: null, name: '', description: '', price: 0, imageUrl: '' }
        }
        this.dialogVisible = true
      },
  
      // 提交表单
      submitForm() {
        this.$refs.productFormRef.validate(async (valid) => {
          if (!valid) return
  
          try {
            if (this.dialogType === 'add') {
              await createProduct(this.form)
              ElMessage.success('添加成功')
            } else {
              // ... 验证
              if (this.form.id) {
                await axios.put(`http://localhost:8081/api/products/${this.form.id}`, this.form)
              } else {
                await axios.post('http://localhost:8081/api/products', this.form)
              }
              await axios.put(`http://localhost:8081/api/products/${this.form.id}`, this.form)
              ElMessage.success('修改成功')
            }
            this.dialogVisible = false
            this.fetchProducts()
          } catch (err) {
            ElMessage.error('操作失败')
            console.error(err)
          }
        })
      },
  
      // 删除商品
      handleDelete(id) {
        ElMessageBox.confirm('确定要删除该商品吗？', '提示', {
          type: 'warning'
        }).then(async () => {
          try {
            await axios.delete(`http://localhost:8081/api/products/${id}`)
            ElMessage.success('删除成功')
            this.fetchProducts()
          } catch (err) {
            ElMessage.error('删除失败')
          }
        }).catch(() => {})
      },

      // 删除图片
      async deleteImage() {
        this.$confirm(this.$t('delete_confirm') + ' 该图片？', '提示', {
          type: 'warning'
        }).then(async () => {
          try {
            // 提取文件名调用后端删除接口
            const filename = this.form.imageUrl.substring(this.form.imageUrl.lastIndexOf('/uploads/'));
            await axios.delete(`http://localhost:8081/api/upload/delete?filename=${filename}`);
            
            this.form.imageUrl = '';
            ElMessage.success('图片删除成功');
          } catch (err) {
            // 如果后端接口不存在或失败，只清空前端显示也OK
            this.form.imageUrl = '';
            ElMessage.warning('仅从商品移除图片（服务器文件未删除）');
          }
        }).catch(() => {});
      },

      handleUploadSuccess(res) {
        this.form.imageUrl = res; // res 是上传接口返回的完整URL
        ElMessage.success('上传成功');
      }
    }
  }
  </script>
  
  <style scoped>
  .product-manage {
    padding: 20px;
  }
  
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .pagination {
    margin-top: 20px;
    text-align: center;
  }
  
  h1 {
    margin-bottom: 20px;
    color: #303133;
  }
  
  .image-slot {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background: #f5f7fa;
    color: #909399;
  }

  .image-preview-container {
  position: relative;
  display: inline-block;
  width: 200px;
  height: 200px;
}

.upload-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #dcdfe6;
}

.delete-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.3s;
}

.image-preview-container:hover .delete-overlay {
  opacity: 1;
  background: rgba(0, 0, 0, 0.6);
  width: 100%;
  height: 100%;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-overlay .el-button {
  background: rgba(255, 255, 255, 0.9);
}

  @media (max-width: 767px) {
  .toolbar { flex-direction: column; align-items: flex-start; }
  .toolbar .el-input { width: 100%; margin-bottom: 10px; }
  .el-table { font-size: 14px; }
  .el-dialog { width: 90% !important; }
}
  </style>