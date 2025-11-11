<template>
  <div class="product-detail" v-loading="loading">
    <el-card v-if="product">
      <el-row :gutter="40">
        <!-- 左侧：商品图片 -->
        <el-col :span="10">
          <div class="image-container">
            <img :src="product.image" :alt="product.name" class="product-image" />
          </div>
        </el-col>

        <!-- 右侧：商品信息 -->
        <el-col :span="14">
          <div class="product-info">
            <!-- 商品名称 -->
            <h1 class="product-title">{{ product.name }}</h1>
            
            <!-- 商品描述 -->
            <p class="product-description">{{ product.description }}</p>
            
            <!-- 价格 -->
            <div class="price-section">
              <span class="price-label">价格：</span>
              <span class="price-value">¥{{ product.price }}</span>
            </div>
            
            <!-- 库存 -->
            <div class="stock-section">
              <span class="stock-label">库存：</span>
              <span :class="['stock-value', product.stock > 0 ? 'in-stock' : 'out-stock']">
                {{ product.stock > 0 ? `${product.stock} 件` : '缺货' }}
              </span>
            </div>
            
            <!-- 分类 -->
            <div class="category-section">
              <span class="category-label">分类：</span>
              <el-tag>{{ product.category }}</el-tag>
            </div>
            
            <!-- 数量选择 -->
            <div class="quantity-section">
              <span class="quantity-label">数量：</span>
              <el-input-number
                v-model="quantity"
                :min="1"
                :max="product.stock"
                :disabled="product.stock === 0"
              />
            </div>
            
            <!-- 操作按钮 -->
            <div class="action-buttons">
              <el-button
                type="primary"
                size="large"
                :disabled="product.stock === 0"
                @click="addToCart"
              >
                加入购物车
              </el-button>
              <el-button
                type="danger"
                size="large"
                :disabled="product.stock === 0"
                @click="buyNow"
              >
                立即购买
              </el-button>
              <el-button
                size="large"
                @click="goBack"
              >
                返回列表
              </el-button>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- 商品不存在 -->
    <el-empty v-else-if="!loading" description="商品不存在" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart.js'
import { getProductById } from '../api/index.js'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref(null)
const loading = ref(false)
const quantity = ref(1)

// 获取商品详情
const fetchProductDetail = async () => {
  loading.value = true
  try {
    const response = await getProductById(route.params.id)
    product.value = response.data
  } catch (error) {
    ElMessage.error('获取商品详情失败')
  } finally {
    loading.value = false
  }
}

// 加入购物车
const addToCart = () => {
  if (!product.value) return
  
  cartStore.addToCart(product.value, quantity.value)
  ElMessage.success(`已将 ${quantity.value} 件商品加入购物车`)
}

// 立即购买
const buyNow = () => {
  if (!product.value) return
  
  // 加入购物车并跳转
  cartStore.addToCart(product.value, quantity.value)
  router.push('/cart')
}

// 返回列表
const goBack = () => {
  router.push('/products')
}

// 初始化
onMounted(() => {
  cartStore.init()
  fetchProductDetail()
})
</script>

<style scoped>
.product-detail {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.image-container {
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
}

.product-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-info {
  padding: 20px 0;
}

.product-title {
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 20px 0;
  color: #333;
}

.product-description {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 30px;
}

.price-section,
.stock-section,
.category-section,
.quantity-section {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 16px;
}

.price-label,
.stock-label,
.category-label,
.quantity-label {
  width: 80px;
  color: #666;
}

.price-value {
  font-size: 32px;
  color: #ff4d4f;
  font-weight: bold;
}

.stock-value {
  font-size: 16px;
}

.in-stock {
  color: #52c41a;
}

.out-stock {
  color: #ff4d4f;
}

.action-buttons {
  margin-top: 40px;
  display: flex;
  gap: 15px;
}

.action-buttons .el-button {
  flex: 1;
}
</style>