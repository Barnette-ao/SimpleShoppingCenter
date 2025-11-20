<template>
  <view class="products">
    <!-- 搜索和筛选区域 -->
    <view class="filter-section">
      <!-- 搜索框 -->
      <view class="search-box">
        <input 
          v-model="searchQuery" 
          placeholder="搜索商品名称" 
          class="search-input"
          @confirm="handleSearch"
        />
        <button class="search-btn" @click="handleSearch">搜索</button>
      </view>
      
      <!-- 分类筛选 -->
      <view class="category-filter">
        <text class="filter-label">分类筛选：</text>
        <view class="category-tags">
          <text 
            class="category-tag" 
            :class="{ active: selectedCategory === '' }"
            @click="handleCategoryChange('')"
          >全部</text>
          <text 
            v-for="cat in categories" 
            :key="cat"
            class="category-tag"
            :class="{ active: selectedCategory === cat }"
            @click="handleCategoryChange(cat)"
          >{{ cat }}</text>
        </view>
      </view>
    </view>

    <!-- 商品列表 -->
    <view class="product-list" v-if="!loading">
      <view 
        v-for="product in products" 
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
            <text class="product-stock">库存: {{ product.stock }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-container">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 空状态 -->
    <view v-if="!loading && products.length === 0" class="empty-container">
      <text class="empty-text">暂无商品</text>
    </view>

    <!-- 分页 - 上拉加载更多 -->
    <view v-if="hasMore && !loading" class="load-more" @click="loadMore">
      <text class="load-more-text">点击加载更多</text>
    </view>
    
    <view v-if="!hasMore && products.length > 0" class="no-more">
      <text class="no-more-text">没有更多商品了</text>
    </view>
  </view>
</template>

<script>
import { productApi } from '../../api/index.js'

export default {
  data() {
    return {
      // 商品数据
      products: [],
      categories: ['电子产品', '服装鞋帽', '家电'],
      
      // 搜索和筛选
      searchQuery: '',
      selectedCategory: '',
      
      // 分页
      currentPage: 1,
      pageSize: 12,
      total: 0,
      hasMore: true,
      
      // 状态
      loading: false
    }
  },

  computed: {
    // 获取静态图片路径的计算属性方法
    getStaticImagePath() {
      return (imagePath) => {
        if (!imagePath) return ''
        
        // 如果已经是完整路径，直接返回
        if (imagePath.startsWith('http') || imagePath.startsWith('/static')) {
          return imagePath
        }
        
        // 在路径前添加 /static 前缀
        return '/static' + imagePath
      }
    }
  },

  onLoad(options) {
    console.log('📱 商品列表页加载，参数:', options)
    
    // 接收分类参数
    if (options.category) {
      this.selectedCategory = decodeURIComponent(options.category)
      console.log('🏷️ 设置分类筛选:', this.selectedCategory)
    }
    
    // 加载商品数据
    this.fetchProducts()
  },

  // 上拉加载更多
  onReachBottom() {
    if (this.hasMore && !this.loading) {
      this.loadMore()
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.currentPage = 1
    this.products = []
    this.hasMore = true
    this.fetchProducts().then(() => {
      uni.stopPullDownRefresh()
    })
  },

  methods: {
    // 获取商品列表
    async fetchProducts(isLoadMore = false) {
      if (this.loading) return
      
      this.loading = true
      console.log('🔄 获取商品列表，页码:', this.currentPage)
      
      try {
        const params = {
          page: this.currentPage,
          limit: this.pageSize
        }
        
        // 添加搜索条件
        if (this.searchQuery.trim()) {
          params.search = this.searchQuery.trim()
        }
        
        // 添加分类筛选
        if (this.selectedCategory) {
          params.category = this.selectedCategory
        }
        
        const response = await productApi.getProducts(params)
        console.log('✅ 商品数据获取成功:', response)
        
        if (response && response.products) {
          if (isLoadMore) {
            // 加载更多：追加到现有列表
            this.products = [...this.products, ...response.products]
          } else {
            // 首次加载或刷新：替换列表
            this.products = response.products
          }
          
          this.total = response.total || 0
          
          // 判断是否还有更多数据
          this.hasMore = response.products.length === this.pageSize && 
                         this.products.length < this.total
          
          console.log('📊 商品列表更新:', {
            当前商品数: this.products.length,
            总数: this.total,
            还有更多: this.hasMore
          })
        } else {
          console.error('❌ 商品数据格式异常:', response)
          uni.showToast({
            title: '数据格式错误',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('❌ 获取商品失败:', error)
        uni.showToast({
          title: '获取商品失败：' + error.message,
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },

    // 搜索商品
    handleSearch() {
      console.log('🔍 搜索商品:', this.searchQuery)
      this.currentPage = 1
      this.products = []
      this.hasMore = true
      this.fetchProducts()
    },

    // 分类筛选
    handleCategoryChange(category) {
      console.log('🏷️ 分类筛选:', category)
      this.selectedCategory = category
      this.currentPage = 1
      this.products = []
      this.hasMore = true
      this.fetchProducts()
    },

    // 加载更多
    loadMore() {
      if (this.hasMore && !this.loading) {
        this.currentPage++
        this.fetchProducts(true)
      }
    },

    // 跳转到商品详情
    goToDetail(id) {
      console.log('🔗 跳转到商品详情:', id)
      uni.navigateTo({
        url: `/pages/product-detail/product-detail?id=${id}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../../styles/variables.scss';
@import '../../styles/mixins.scss';

.products {
  background-color: $bg-color-lighter;
  min-height: 100vh;
}

/* 搜索和筛选区域 */
.filter-section {
  background: $bg-color-white;
  border-radius: $border-radius-md;
  box-shadow: $box-shadow-light;
  margin: $spacing-md;
  padding: $spacing-lg;
  box-sizing: border-box;
}

.search-box {
  display: flex;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  align-items: center;
}

.search-input {
  flex: 1;
  height: 80rpx;
  padding: 0 $spacing-md;
  border: 2rpx solid $border-color-light;
  border-radius: $border-radius-md;
  font-size: $font-size-md;
  background-color: $bg-color-white;
  min-width: 0;
  box-sizing: border-box;
}

.search-btn {
  @include button-style;
  height: 80rpx;
  /* padding: 0 $spacing-lg; */
  text-align: center;
  font-size: $font-size-md;
  border-radius: $border-radius-md;
  white-space: nowrap;
  flex-shrink: 0;
  min-width: 120rpx;
  box-sizing: border-box;
}

.category-filter {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.filter-label {
  font-size: $font-size-md;
  color: $text-color-primary;
  font-weight: bold;
}

.category-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
}

.category-tag {
  padding: $spacing-xs $spacing-md;
  background-color: $bg-color-light;
  color: $text-color-regular;
  border-radius: $border-radius-lg;
  font-size: $font-size-sm;
  border: 2rpx solid transparent;
  transition: all 0.3s;
  
  &.active {
    background-color: $primary-color;
    color: $bg-color-white;
    border-color: $primary-color;
  }
}

/* 商品列表 */
.product-list {
  padding: 0 $spacing-md $spacing-md;
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-md;
  justify-content: space-between;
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
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: $font-size-lg;
  color: $danger-color;
  font-weight: bold;
}

.product-stock {
  font-size: $font-size-sm;
  color: $text-color-secondary;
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

/* 空状态 */
.empty-container {
  @include flex-center;
  padding: $spacing-xxl;
}

.empty-text {
  font-size: $font-size-md;
  color: $text-color-secondary;
}

/* 加载更多 */
.load-more {
  @include flex-center;
  padding: $spacing-lg;
  margin: $spacing-md;
  background-color: $bg-color-light;
  border-radius: $border-radius-md;
}

.load-more-text {
  font-size: $font-size-md;
  color: $primary-color;
}

.no-more {
  @include flex-center;
  padding: $spacing-lg;
}

.no-more-text {
  font-size: $font-size-sm;
  color: $text-color-secondary;
}
</style>