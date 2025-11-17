<template>
  <div class="home">
    <!-- Banner区域 -->
    <el-carousel height="400px" class="banner">
      <el-carousel-item v-for="item in banners" :key="item.id">
        <div class="banner-content" :style="{ backgroundColor: item.color }">
          <h2>{{ item.title }}</h2>
          <p>{{ item.subtitle }}</p>
          <el-button type="primary" size="large" @click="goToProducts">
            立即选购
          </el-button>
        </div>
      </el-carousel-item>
    </el-carousel>

    <!-- 分类导航 -->
    <div class="category-section">
      <h2 class="section-title">商品分类</h2>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" v-for="category in categories" :key="category.name" class="category-col">
          <el-card class="category-card" @click="goToCategory(category.name)">
            <div class="category-content">
              <el-icon :size="40" color="#409eff">
                <component :is="category.icon" />
              </el-icon>
              <h3>{{ category.name }}</h3>
              <p>{{ category.count }} 件商品</p>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 精选商品 -->
    <div class="featured-section">
      <h2 class="section-title">精选商品</h2>
      <el-row :gutter="20" v-loading="loading">
        <el-col :xs="12" :sm="8" :md="6" v-for="product in featuredProducts" :key="product.id" class="product-col">
          <el-card :body-style="{ padding: '0px' }" class="product-card" @click="goToDetail(product.id)">
            <img :src="product.image" class="product-image" />
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-footer">
                <span class="product-price">¥{{ product.price }}</span>
                <el-button type="primary" size="small">查看详情</el-button>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
      
      <!-- 查看更多 -->
      <div class="more-button">
        <el-button type="primary" size="large" @click="goToProducts">
          查看更多商品
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProducts } from '../api/index.js'
import { Cellphone, ShoppingBag, Monitor } from '@element-plus/icons-vue'

const router = useRouter()

// Banner数据
const banners = ref([
  {
    id: 1,
    title: '欢迎来到简易商城',
    subtitle: '精选优质商品，品质保证',
    color: '#409eff'
  },
  {
    id: 2,
    title: '新品上市',
    subtitle: '最新款式，限时优惠',
    color: '#67c23a'
  },
  {
    id: 3,
    title: '热销推荐',
    subtitle: '人气商品，不容错过',
    color: '#e6a23c'
  }
])

// 分类数据
const categories = ref([
  {
    name: '电子产品',
    icon: Cellphone,
    count: 0
  },
  {
    name: '服装鞋帽',
    icon: ShoppingBag,
    count: 0
  },
  {
    name: '家电',
    icon: Monitor,
    count: 0
  }
])

// 精选商品
const featuredProducts = ref([])
const loading = ref(false)

// 获取精选商品
const fetchFeaturedProducts = async () => {
  loading.value = true
  try {
    const response = await getProducts({ page: 1, limit: 8 })
    featuredProducts.value = response.data.products
    
    // 统计分类商品数量
    categories.value.forEach(cat => {
      cat.count = response.data.products.filter(p => p.category === cat.name).length
    })
  } catch (error) {
    console.error('获取商品失败:', error)
  } finally {
    loading.value = false
  }
}

// 跳转到商品列表
const goToProducts = () => {
  router.push('/products')
}

// 跳转到分类
const goToCategory = (category) => {
  router.push({ path: '/products', query: { category } })
}

// 跳转到详情
const goToDetail = (id) => {
  router.push(`/product/${id}`)
}

// 初始化
onMounted(() => {
  fetchFeaturedProducts()
})
</script>

<style scoped>
.home {
  padding-bottom: 40px;
}

/* Banner样式 */
.banner {
  margin-bottom: 40px;
}

.banner-content {
  height: 80%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
}

.banner-content h2 {
  font-size: 48px;
  margin: 0 0 20px 0;
}

.banner-content p {
  font-size: 24px;
  margin: 0 0 30px 0;
}

/* 分类区域 */
.category-section {
  max-width: 1200px;
  margin: 0 auto 60px;
  padding: 0 20px;
}

.section-title {
  font-size: 28px;
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.category-col{
   margin-bottom: 10px;     
}

.category-card {
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.category-content {
  padding: 30px;
}

.category-content h3 {
  margin: 15px 0 5px 0;
  font-size: 20px;
  color: #333;
}

.category-content p {
  margin: 0;
  color: #999;
  font-size: 16px;
}

/* 精选商品区域 */
.featured-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.product-card {
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 20px;
  height: 100%;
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
  font-size: 15px;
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

.product-col{
    margin-bottom: 20px
}

.product-price {
  font-size: 20px;
  color: #ff4d4f;
  font-weight: bold;
}

.more-button {
  text-align: center;
  margin-top: 40px;
}

/* 移动端样式由全局 responsive-rem.css 统一管理 */
</style>