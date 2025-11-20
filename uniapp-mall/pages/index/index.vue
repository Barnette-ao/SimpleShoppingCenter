<template>
  <view class="home">
    <!-- Banner轮播图 -->
    <swiper 
      class="banner" 
      autoplay 
      circular 
      indicator-dots 
      indicator-color="rgba(255,255,255,0.5)"
      indicator-active-color="#ffffff"
      duration="500"
      interval="3000"
    >
      <swiper-item v-for="item in banners" :key="item.id">
        <view class="banner-content" :style="{ backgroundColor: item.color }">
          <text class="banner-title">{{ item.title }}</text>
          <text class="banner-subtitle">{{ item.subtitle }}</text>
          <button class="banner-btn" @click="goToProducts">立即选购</button>
        </view>
      </swiper-item>
    </swiper>

    <!-- 分类导航 -->
    <view class="category-section">
      <text class="section-title">商品分类</text>
      <view class="category-grid">
        <view 
          v-for="category in categories" 
          :key="category.name"
          class="category-item"
          :class="{ 'category-item-active': selectedCategory === category.name }"
          @click="goToCategory(category.name)"
        >
          <view class="category-icon" :class="{ 'category-icon-active': selectedCategory === category.name }">
            <image 
              :src="selectedCategory === category.name ? category.activeIcon : category.icon" 
              class="category-icon-image" 
              mode="aspectFit"
            ></image>
          </view>
          <text 
            class="category-name" 
            :class="{ 'category-name-active': selectedCategory === category.name }"
          >{{ category.name }}</text>
          <text 
            class="category-count"
            :class="{ 'category-count-active': selectedCategory === category.name }"
          >{{ category.count }} 件商品</text>
        </view>
      </view>
    </view>

    <!-- 精选商品 -->
    <view class="featured-section">
      <text class="section-title">精选商品</text>
      <view class="product-grid" v-if="!loading">
        <view 
          v-for="product in featuredProducts" 
          :key="product.id"
          class="product-card"
          @click="goToDetail(product.id)"
        >
          <image :src="getStaticImagePath(product.image)" class="product-image" mode="aspectFill"></image>
          <view class="product-info">
            <text class="product-name">{{ product.name }}</text>
            <text class="product-desc">{{ product.description }}</text>
            <view class="product-footer">
              <text class="product-price">¥{{ product.price }}</text>
              <button class="product-btn" @click.stop="goToDetail(product.id)">查看详情</button>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 加载状态 -->
      <view v-if="loading" class="loading-container">
        <text class="loading-text">加载中...</text>
      </view>
      
      <!-- 查看更多 -->
      <view class="more-button">
        <button class="more-btn" @click="goToProducts">查看更多商品</button>
      </view>
    </view>
  </view>
</template>

<script>
import { productApi } from '../../api/index.js'

export default {
  data() {
    return {
      // Banner数据
      banners: [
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
      ],
      
      // 分类数据
      categories: [
        {
          name: '电子产品',
          icon: '/static/icons/category-electronics.png',
          activeIcon: '/static/icons/category-electronics-active.png',
          count: 0
        },
        {
          name: '服装鞋帽',
          icon: '/static/icons/category-clothing.png',
          activeIcon: '/static/icons/category-clothing-active.png',
          count: 0
        },
        {
          name: '家电',
          icon: '/static/icons/category-appliances.png',
          activeIcon: '/static/icons/category-appliances-active.png',
          count: 0
        }
      ],
      
      // 精选商品
      featuredProducts: [],
      loading: false,
      
      // 选中的分类
      selectedCategory: ''
    }
  },

  computed: {
    // 获取静态图片路径的计算属性方法
    getStaticImagePath() {
      return (imagePath) => {
        if (!imagePath) return ''
        
        // 在路径前添加 /static 前缀
        const processedPath = '/static' + imagePath
        return processedPath
      }
    }
  },

  onLoad() {
    this.fetchFeaturedProducts()
  },
  

  methods: {
    // 获取精选商品
    async fetchFeaturedProducts() {
      this.loading = true
      console.log('🚀 开始获取精选商品...')
      
      try {
        console.log('📡 调用API: productApi.getProducts')
        const response = await productApi.getProducts({ page: 1, limit: 8 })
        console.log('✅ API调用成功，响应数据:', response)
        
        // 检查响应数据结构
        if (response && response.products) {
          console.log('✅ 数据结构正确，商品数量:', response.products.length)
          this.featuredProducts = response.products
          
          // 统计分类商品数量
          this.categories.forEach(cat => {
            cat.count = response.products.filter(p => p.category === cat.name).length
          })
          console.log('✅ 分类统计完成:', this.categories)
        } else {
          // 数据结构异常
          console.error('❌ API响应数据结构异常:', response)
          uni.showToast({
            title: '数据格式错误',
            icon: 'none',
            duration: 2000
          })
        }
      } catch (error) {
        console.error('❌ catch块被触发，获取商品失败:', error)
        console.error('❌ 错误类型:', typeof error)
        console.error('❌ 错误消息:', error.message)
        console.error('❌ 错误堆栈:', error.stack)
        
        uni.showToast({
          title: '获取商品失败：' + error.message,
          icon: 'none',
          duration: 3000
        })
        
        // 设置空数据，避免页面显示异常
        this.featuredProducts = []
      } finally {
        console.log('🏁 fetchFeaturedProducts 执行完成')
        this.loading = false
      }
    },

    // 跳转到商品列表
    goToProducts() {
      uni.navigateTo({
        url: '/pages/products/products'
      })
    },

    // 跳转到分类
    goToCategory(category) {
      // 设置选中状态
      this.selectedCategory = category
      
      // 延迟跳转，让用户看到选中效果
      setTimeout(() => {
        uni.navigateTo({
          url: `/pages/products/products?category=${encodeURIComponent(category)}`
        })
        // 跳转后重置选中状态
        this.selectedCategory = ''
      }, 200)
    },

    // 跳转到商品详情
    goToDetail(id) {
      uni.navigateTo({
        url: `/pages/product-detail/product-detail?id=${id}`
      })
    },

    // 测试错误处理
    async testError() {
      try {
        // 故意调用一个不存在的API
        const response = await productApi.getProducts({ page: 1, limit: 8, test: 'error' })
        console.log('不应该到这里:', response)
      } catch (error) {
        console.error('捕获到错误:', error)
        uni.showToast({
          title: '这是页面级错误提示',
          icon: 'none',
          duration: 3000
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../../styles/variables.scss';
@import '../../styles/mixins.scss';

.home {
  background-color: $bg-color-lighter;
  min-height: 100vh;
}

/* Banner轮播图 */
.banner {
  width: 750rpx;
  height: 400rpx;
  margin-bottom: $spacing-xl;
}

.banner-content {
  width: 100%;
  height: 100%;
  @include flex-column-center;
  color: $bg-color-white;
}

.banner-title {
  font-size: $font-size-xxl;
  font-weight: bold;
  margin-bottom: $spacing-md;
}

.banner-subtitle {
  font-size: $font-size-lg;
  margin-bottom: $spacing-xl;
}

.banner-btn {
  @include button-style;
  font-size: $font-size-md;
  padding: $spacing-md $spacing-xl;
  border-radius: $border-radius-lg;
}

/* 分类导航 */
.category-section {
  padding: 0 $spacing-xl $spacing-xxl;
}

.section-title {
  @include section-title;
  margin-bottom: 4rpx;
}

.category-grid {
  display: flex;
  justify-content: space-between;
  gap: $spacing-md;
}

.category-item {
  flex: 1;
  @include card-style;
  @include flex-column-center;
  padding: $spacing-xl $spacing-md;
  transition: all 0.3s;
  margin-top: 25rpx;
  border: 2rpx solid transparent;
  
  &:active {
    transform: translateY(4rpx);
    box-shadow: $box-shadow-base;
  }
}

.category-item-active {
  border-color: $primary-color !important;
  box-shadow: 0 0 20rpx rgba(64, 158, 255, 0.3) !important;
}

.category-icon {
  width: 80rpx;
  height: 80rpx;
  @include flex-center;
  background-color: white;
  border-radius: 50%;
  margin-bottom: $spacing-md;
  transition: all 0.3s;
}


.category-icon-image {
  width: 48rpx;
  height: 48rpx;
}

.category-name {
  font-size: $font-size-lg;
  color: $text-color-primary;
  font-weight: bold;
  margin-bottom: $spacing-xs;
  transition: all 0.3s;
}

.category-name-active {
  color: $primary-color !important;
}

.category-count {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  transition: all 0.3s;
}

.category-count-active {
  color: $primary-color !important;
}

/* 精选商品 */
.featured-section {
  padding: 0 $spacing-xl $spacing-xxl;
}

.product-grid {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-md;
  justify-content: space-between;
  margin-top:25rpx;  

}

.product-card {
  /* width: 340rpx; */
  @include product-card;
  margin-bottom: $spacing-md;
}

.product-image {
  width: 100%;
  height: 240rpx;
  border-radius: $border-radius-md $border-radius-md 0 0;
}

.product-info {
  padding: $spacing-md;
}

.product-name {
  font-size: $font-size-md;
  color: $text-color-primary;
  font-weight: bold;
  margin-bottom: $spacing-xs;
  @include text-ellipsis(1);
}

.product-desc {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  margin-bottom: $spacing-sm;
  @include text-ellipsis(1);
}

.product-footer {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: $spacing-md;
}



.product-price {
  font-size: $font-size-lg;
  color: $danger-color;
  font-weight: bold;
}

.product-btn {
  @include button-style;
  font-size: $font-size-sm;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-sm;
  width: 100%;
}

/* 加载状态 */
.loading-container {
  @include flex-center;
  padding: $spacing-xxl;
}

.loading-text {
  font-size: $font-size-md;
  color: $text-color-secondary;
}

/* 查看更多按钮 */
.more-button {
  @include flex-center;
  margin-top: $spacing-xl;
}

.more-btn {
  @include button-style;
  font-size: $font-size-md;
  padding: $spacing-md $spacing-xxl;
  border-radius: $border-radius-lg;
}
</style>
