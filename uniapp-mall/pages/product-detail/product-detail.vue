<template>
  <view class="product-detail">
    <!-- 统一的商品容器 -->
    <view v-if="product && !loading" class="product-container">
      <!-- 商品详情内容 -->
      <view class="detail-content">
        <!-- 商品图片 -->
        <view class="image-section">
          <image :src="getStaticImagePath(product.image)" class="product-image" mode="aspectFit"></image>
        </view>
        
        <!-- 商品信息 -->
        <view class="info-section">
          <!-- 商品名称 -->
          <text class="product-title">{{ product.name }}</text>
          
          <!-- 商品描述 -->
          <text class="product-description">{{ product.description }}</text>
          
          <!-- 价格 -->
          <view class="price-section">
            <text class="price-label">价格：</text>
            <text class="price-value">¥{{ product.price }}</text>
          </view>
          
          <!-- 库存 -->
          <view class="stock-section">
            <text class="stock-label">库存：</text>
            <text :class="['stock-value', product.stock > 0 ? 'in-stock' : 'out-stock']">
              {{ product.stock > 0 ? `${product.stock} 件` : '缺货' }}
            </text>
          </view>
          
          <!-- 分类 -->
          <view class="category-section">
            <text class="category-label">分类：</text>
            <text class="category-value">{{ product.category }}</text>
          </view>
          
          <!-- 数量选择 -->
          <view class="quantity-section">
            <text class="quantity-label">数量：</text>
            <view class="quantity-controls">
              <button 
                class="quantity-btn" 
                :disabled="quantity <= 1"
                @click="decreaseQuantity"
              >-</button>
              <text class="quantity-value">{{ quantity }}</text>
              <button 
                class="quantity-btn" 
                :disabled="quantity >= product.stock || product.stock === 0"
                @click="increaseQuantity"
              >+</button>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 底部操作按钮 -->
      <view v-if="product && !loading && contentReady " class="action-buttons">
        <button 
          class="cart-btn"
          :disabled="product.stock === 0"
          @click="addToCart"
        >
          加入购物车
        </button>
        <button 
          class="buy-btn"
          :disabled="product.stock === 0"
          @click="buyNow"
        >
          立即购买
        </button>
      </view>
    </view> 
    
    <!-- 加载状态 -->
    <view v-if="loading" class="loading-container">
      <text class="loading-text">加载中...</text>
    </view>
    
    <!-- 商品不存在 -->
    <view v-if="!product && !loading" class="empty-container">
      <text class="empty-text">商品不存在</text>
    </view>
  </view>
</template>

<script>
import { productApi } from '../../api/index.js'

export default {
  data() {
    return {
      productId: '',
      product: null,
      loading: false,
      quantity: 1,
      cartStore: null,
      contentReady: false 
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
    // 接收商品ID参数
    if (options.id) {
      this.productId = options.id
      this.fetchProductDetail()
    }
  },

  methods: {
    // 获取商品详情
    async fetchProductDetail() {
      if (!this.productId) return
      
      this.loading = true
      this.contentReady = false  // 重置状态
      console.log('🔄 获取商品详情，ID:', this.productId, this.contentReady)
      
      try {
        const response = await productApi.getProductById(this.productId)
        console.log('✅ 商品详情获取成功:', response)
        
        if (response && response.id) {
          this.product = response

          // 延迟设置contentReady，确保DOM渲染完成
          this.$nextTick(() => {
            setTimeout(() => {
              this.contentReady = true
            }, 100) // 延迟100ms确保内容区域先渲染
          })
        } else {
          console.error('❌ 商品数据格式异常:', response)
          uni.showToast({
            title: '商品不存在',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('❌ 获取商品详情失败:', error)
        uni.showToast({
          title: '获取商品详情失败：' + error.message,
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },

    // 增加数量
    increaseQuantity() {
      if (this.quantity < this.product.stock) {
        this.quantity++
      }
    },

    // 减少数量
    decreaseQuantity() {
      if (this.quantity > 1) {
        this.quantity--
      }
    },

    // 加入购物车
    addToCart() {
      if (!this.product) return
      
      // 检查登录状态
      const { useUserStore } = require('../../store/user.js')
      const userStore = useUserStore()
      userStore.init()
      
      if (!userStore.isLoggedIn) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        })
        setTimeout(() => {
          uni.navigateTo({
            url: '/pages/login/login'
          })
        }, 1000)
        return
      }
      
      // 初始化购物车store（如果还没有）
      if (!this.cartStore) {
        const { useCartStore } = require('../../store/cart.js')
        this.cartStore = useCartStore()
        this.cartStore.init()
      }
      
      // 添加到购物车
      this.cartStore.addToCart(this.product, this.quantity)
      
      console.log('🛒 加入购物车:', {
        product: this.product,
        quantity: this.quantity
      })
      
      uni.showToast({
        title: `已将 ${this.quantity} 件商品加入购物车`,
        icon: 'success'
      })
    },

    // 立即购买
    buyNow() {
      if (!this.product) return
      
      // 检查登录状态
      const { useUserStore } = require('../../store/user.js')
      const userStore = useUserStore()
      userStore.init()
      
      if (!userStore.isLoggedIn) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        })
        setTimeout(() => {
          uni.navigateTo({
            url: '/pages/login/login'
          })
        }, 1000)
        return
      }
      
      // 初始化购物车store（如果还没有）
      if (!this.cartStore) {
        const { useCartStore } = require('../../store/cart.js')
        this.cartStore = useCartStore()
        this.cartStore.init()
      }
      
      // 添加到购物车并跳转
      this.cartStore.addToCart(this.product, this.quantity)
      
      console.log('💰 立即购买:', {
        product: this.product,
        quantity: this.quantity
      })
      
      // 跳转到购物车页面
      uni.switchTab({
        url: '/pages/cart/cart'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.product-detail {
  background-color: #fafafa;
  min-height: 100vh;
}

/* 统一的商品容器 */
.product-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 商品详情内容 */
.detail-content {
  background-color: #ffffff;
  /* flex: 1; 占据剩余空间 */
}

/* 商品图片区域 */
.image-section {
  width: 100%;
  height: 500rpx;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image {
  width: 100%;
  height: 100%;
}

/* 商品信息区域 */
.info-section {
  padding: 32rpx;
}

.product-title {
  font-size: 36rpx;
  color: #333333;
  font-weight: bold;
  margin-bottom: 16rpx;
  line-height: 1.4;
  display: block;
}

.product-description {
  font-size: 28rpx;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 32rpx;
  display: block;
}

/* 信息行样式 */
.price-section,
.stock-section,
.category-section,
.quantity-section {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
  font-size: 28rpx;
}

.price-label,
.stock-label,
.category-label,
.quantity-label {
  width: 120rpx;
  color: #666666;
  flex-shrink: 0;
}

.price-value {
  font-size: 48rpx;
  color: #f56c6c;
  font-weight: bold;
}

.stock-value {
  font-size: 28rpx;
}

.in-stock {
  color: #67c23a;
}

.out-stock {
  color: #f56c6c;
}

.category-value {
  color: #333333;
  background-color: #f0f0f0;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  font-size: 24rpx;
}

/* 数量选择器 */
.quantity-controls {
  display: flex;
  align-items: center;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  overflow: hidden;
}

.quantity-btn {
  width: 60rpx;
  height: 60rpx;
  background-color: #f5f5f5;
  border: none;
  font-size: 32rpx;
  color: #333333;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-btn:disabled {
  color: #cccccc;
  background-color: #f9f9f9;
}

.quantity-btn:not(:disabled):active {
  background-color: #e0e0e0;
}

.quantity-value {
  width: 80rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #333333;
  background-color: #ffffff;
}

/* 加载状态 */
.loading-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100rpx;
  min-height: 50vh;
}

.loading-text {
  font-size: 28rpx;
  color: #999999;
}

/* 空状态 */
.empty-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100rpx;
  min-height: 50vh;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

/* 底部操作按钮 */
.action-buttons {
  background-color: #ffffff;
  padding: 24rpx;
  display: flex;
  gap: 24rpx;
  /* box-shadow: 0 -4rpx 12rpx rgba(0, 0, 0, 0.1);  */
  margin-top: 32rpx; /* 推到容器底部 */
}

.cart-btn,
.buy-btn {
  line-height:80rpx ;
  flex: 1;
  height: 80rpx;
  border: none;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-weight: bold;
  transition: all 0.3s;
}

.cart-btn {
  background-color: #409eff;
  color: #ffffff;
}

.cart-btn:not(:disabled):active {
  background-color: #337ecc;
}

.buy-btn {
  background-color: #f56c6c;
  color: #ffffff;
}

.buy-btn:not(:disabled):active {
  background-color: #dd6161;
}

.cart-btn:disabled,
.buy-btn:disabled {
  background-color: #cccccc;
  color: #999999;
}
</style>