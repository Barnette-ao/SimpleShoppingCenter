<template>
  <div class="product-list">
    <!-- 搜索和筛选区域 -->
    <el-card class="filter-card">
      <el-row :gutter="20" class="product-filters">
        <el-col :xs="24" :sm="12">
          <el-input
            v-model="searchQuery"
            placeholder="搜索商品名称"
            clearable
            @clear="handleSearch"
            @keyup.enter="handleSearch"
          >
            <template #append>
              <el-button :icon="Search" @click="handleSearch" />
            </template>
          </el-input>
        </el-col>
        <el-col :xs="24" :sm="12">
          <el-select
            v-model="selectedCategory"
            placeholder="选择分类"
            clearable
            @change="handleCategoryChange"
            style="width: 100%"
          >
            <el-option label="全部分类" value="" />
            <el-option
              v-for="cat in categories"
              :key="cat"
              :label="cat"
              :value="cat"
            />
          </el-select>
        </el-col>
      </el-row>
    </el-card>

    <!-- 商品列表 -->
    <el-row :gutter="20" v-loading="loading" style="margin-top: 20px;">
      <el-col :xs="12" :sm="8" :md="6" v-for="product in products" :key="product.id" style="margin-bottom: 20px;">
        <el-card :body-style="{ padding: '0px' }" class="product-card" @click="goToDetail(product.id)">
          <img :src="product.image" class="product-image" />
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
            <p class="product-desc">{{ product.description }}</p>
            <div class="product-footer">
              <span class="product-price">¥{{ product.price }}</span>
              <span class="product-stock">库存: {{ product.stock }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 空状态 -->
    <el-empty v-if="!loading && products.length === 0" description="暂无商品" />

    <!-- 分页 -->
    <el-pagination
      v-if="total > 0"
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :total="total"
      :page-sizes="[12, 24, 36, 48]"
      layout="total, sizes, prev, pager, next, jumper"
      @current-change="handlePageChange"
      @size-change="handleSizeChange"
      style="margin-top: 20px; justify-content: center;"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import { getProducts } from '../api/index.js'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

// 数据
const products = ref([])
const categories = ref(['电子产品', '服装鞋帽', '家电'])
const loading = ref(false)
const searchQuery = ref('')
const selectedCategory = ref('')
const currentPage = ref(1)
const pageSize = ref(12)
const total = ref(0)

// 获取商品列表
const fetchProducts = async () => {
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      limit: pageSize.value
    }
    
    if (searchQuery.value) {
      params.search = searchQuery.value
    }
    
    if (selectedCategory.value) {
      params.category = selectedCategory.value
    }
    
    const response = await getProducts(params)
    products.value = response.data.products
    total.value = response.data.total
  } catch (error) {
    ElMessage.error('获取商品列表失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  fetchProducts()
}

// 分类筛选
const handleCategoryChange = () => {
  currentPage.value = 1
  fetchProducts()
}

// 分页
const handlePageChange = () => {
  fetchProducts()
}

const handleSizeChange = () => {
  currentPage.value = 1
  fetchProducts()
}

// 跳转到详情页
const goToDetail = (id) => {
  router.push(`/product/${id}`)
}

// 初始化
onMounted(() => {
  // 从URL参数获取分类
  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
  fetchProducts()
})
</script>

<style scoped>
.product-list {
  padding: 20px;
}

.filter-card {
  margin-bottom: 20px;
}

.product-card {
  cursor: pointer;
  transition: all 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info {
  padding: 14px;
}

.product-name {
  font-size: 16px;
  font-weight: bold;
  margin: 0 0 8px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-desc {
  font-size: 12px;
  color: #999;
  margin: 0 0 12px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 20px;
  color: #ff4d4f;
  font-weight: bold;
}

.product-stock {
  font-size: 12px;
  color: #999;
}

/* 移动端优化 */
@media screen and (max-width: 768px) {
  .product-list {
    padding: 10px !important;
  }
  
  .filter-card {
    margin-bottom: 15px !important;
  }
  
  .filter-card :deep(.el-card__body) {
    padding: 15px !important;
  }
  
  .filter-card .el-col {
    margin-bottom: 10px !important;
  }
  
  .filter-card .el-col:last-child {
    margin-bottom: 0 !important;
  }
  
  .filter-card .el-button {
    height: auto !important;
    min-height: 32px !important;
  }
  
  .product-card {
    margin-bottom: 15px !important;
  }
  
  .product-image {
    height: 150px !important;
  }
  
  .product-info {
    padding: 10px !important;
  }
  
  .product-name {
    font-size: 14px !important;
  }
  
  .product-desc {
    font-size: 12px !important;
  }
  
  .product-price {
    font-size: 16px !important;
  }
  
  .product-stock {
    font-size: 11px !important;
  }
  
  .el-pagination {
    margin-top: 15px !important;
    padding: 10px 0 !important;
  }
  
  .el-pagination :deep(.el-pagination__sizes) {
    display: none !important;
  }
  
  .el-pagination :deep(.el-pagination__jump) {
    display: none !important;
  }
}

@media screen and (max-width: 480px) {
  .product-image {
    height: 120px !important;
  }
  
  .product-name {
    font-size: 13px !important;
  }
  
  .product-price {
    font-size: 14px !important;
  }
}
</style>