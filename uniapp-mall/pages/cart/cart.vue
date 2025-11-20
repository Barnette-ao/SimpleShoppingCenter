<template>
  <view class="cart">
    <!-- 购物车头部 -->
    <view class="cart-header">
      <text class="cart-title">购物车</text>
      <text class="cart-count">共 {{ cartStore.cartCount }} 件商品</text>
    </view>

    <!-- 购物车内容 -->
    <view v-if="cartStore.cartItems.length > 0" class="cart-content">
      <!-- 全选 -->
      <view class="select-all-section">
        <checkbox 
          :checked="cartStore.allSelected" 
          @tap="cartStore.toggleSelectAll"
          class="select-all-checkbox"
        />
        <text class="select-all-text">全选</text>
      </view>

      <!-- 商品列表 -->
      <view class="cart-items">
        <view 
          v-for="item in cartStore.cartItems" 
          :key="item.id"
          class="cart-item"
        >
          <!-- 第一行：选择框 + 图片 + 商品信息 + 数量控制 -->
          <view class="item-row-top">
            <!-- 选择框 -->
            <checkbox 
              :checked="item.selected" 
              @tap="cartStore.toggleSelect(item.id)"
              class="item-checkbox"
            />
            
            <!-- 商品图片 -->
            <image :src="getStaticImagePath(item.image)" class="item-image" mode="aspectFill"></image>
            
            <!-- 商品信息 -->
            <view class="item-info">
              <text class="item-name">{{ item.name }}</text>
              <text class="item-price">¥{{ item.price }}</text>
            </view>
            
            <!-- 数量控制 -->
            <view class="quantity-controls">
              <button 
                class="quantity-btn" 
                :disabled="item.quantity <= 1"
                @click="decreaseQuantity(item)"
              >-</button>
              <text class="quantity-value">{{ item.quantity }}</text>
              <button 
                class="quantity-btn" 
                :disabled="item.quantity >= item.stock"
                @click="increaseQuantity(item)"
              >+</button>
            </view>
          </view>
          
          <!-- 第二行：小计 + 删除按钮 -->
          <view class="item-row-bottom">
            <text class="subtotal-label">小计：</text>
            <text class="subtotal-price">¥{{ (item.price * item.quantity).toFixed(2) }}</text>
            <button class="delete-btn" @click="handleRemove(item)">删除</button>
          </view>
        </view>
      </view>
    </view>

    <!-- 空购物车 -->
    <view v-else-if="userStore.isLoggedIn" class="empty-cart">
      <text class="empty-text">购物车是空的</text>
      <button class="go-shopping-btn" @click="goToProducts">去逛逛</button>
    </view>
    
    <!-- 未登录提示 -->
    <view v-else class="empty-cart">
      <text class="empty-text">请先登录</text>
      <button class="go-shopping-btn" @click="goToLogin">立即登录</button>
    </view>

    <!-- 底部结算栏 -->
    <view v-if="cartStore.cartItems.length > 0" class="cart-footer">
      <view class="footer-left">
        <checkbox 
          :checked="cartStore.allSelected" 
          @tap="cartStore.toggleSelectAll"
          class="footer-checkbox"
        />
        <text class="footer-select-text">全选</text>
        <button class="clear-selected-btn" @click="handleClearSelected">删除选中</button>
      </view>
      
      <view class="footer-right">
        <view class="total-info">
          <text class="selected-count">已选 {{ cartStore.selectedItems.length }} 件</text>
          <text class="total-label">总价：</text>
          <text class="total-price">¥{{ cartStore.totalPrice }}</text>
        </view>
        <button 
          class="checkout-btn"
          :disabled="cartStore.selectedItems.length === 0"
          @click="handleCheckout"
        >
          结算
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import { useCartStore } from '../../store/cart.js'
import { useUserStore } from '../../store/user.js'

export default {
  data() {
    // 初始化 store
    const cartStore = useCartStore()
    const userStore = useUserStore()
    
    // 初始化用户状态
    userStore.init()
    
    // 检查登录状态
    if (!userStore.isLoggedIn) {
      // 未登录，跳转到登录页（带上返回地址）
      uni.showToast({
        title: '请先登录',
        icon: 'none'
      })
      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/login/login?redirect=' + encodeURIComponent('/pages/cart/cart')
        })
      }, 1000)
    } else {
      // 已登录，初始化购物车
      cartStore.init()
    }
    
    return {
      cartStore,
      userStore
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

  methods: {
    // 增加数量
    increaseQuantity(item) {
      this.cartStore.updateQuantity(item.id, item.quantity + 1)
    },

    // 减少数量
    decreaseQuantity(item) {
      this.cartStore.updateQuantity(item.id, item.quantity - 1)
    },

    // 删除单个商品
    handleRemove(item) {
      uni.showModal({
        title: '提示',
        content: `确定要删除 ${item.name} 吗？`,
        success: (res) => {
          if (res.confirm) {
            this.cartStore.removeItem(item.id)
            uni.showToast({
              title: '删除成功',
              icon: 'success'
            })
          }
        }
      })
    },

    // 删除选中商品
    handleClearSelected() {
      if (this.cartStore.selectedItems.length === 0) {
        uni.showToast({
          title: '请先选择要删除的商品',
          icon: 'none'
        })
        return
      }

      uni.showModal({
        title: '提示',
        content: `确定要删除选中的 ${this.cartStore.selectedItems.length} 件商品吗？`,
        success: (res) => {
          if (res.confirm) {
            this.cartStore.removeSelectedItems()
            uni.showToast({
              title: '删除成功',
              icon: 'success'
            })
          }
        }
      })
    },

    // 结算
    handleCheckout() {
      if (this.cartStore.selectedItems.length === 0) {
        uni.showToast({
          title: '请选择要结算的商品',
          icon: 'none'
        })
        return
      }

      uni.showToast({
        title: '结算功能开发中',
        icon: 'none'
      })
      // TODO: 实现结算功能，跳转到订单页面
    },

    // 去商品列表
    goToProducts() {
      uni.switchTab({
        url: '/pages/products/products'
      })
    },

    // 去登录页
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/login?redirect=' + encodeURIComponent('/pages/cart/cart')
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.cart {
  background-color: #fafafa;
  min-height: 100vh;
  padding-bottom: 120rpx; /* 为底部结算栏留出空间 */
}

/* 购物车头部 */
.cart-header {
  background-color: #ffffff;
  padding: 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2rpx solid #f0f0f0;
}

.cart-title {
  font-size: 36rpx;
  color: #333333;
  font-weight: bold;
}

.cart-count {
  font-size: 24rpx;
  color: #999999;
}

/* 购物车内容 */
.cart-content {
  background-color: #ffffff;
  margin-top: 16rpx;
}

/* 全选区域 */
.select-all-section {
  padding: 24rpx 32rpx;
  display: flex;
  align-items: center;
  border-bottom: 2rpx solid #f0f0f0;
}

.select-all-checkbox {
  margin-right: 16rpx;
}

.select-all-text {
  font-size: 28rpx;
  color: #333333;
}

/* 商品列表 */
.cart-items {
  padding: 0 32rpx;
}

.cart-item {
  padding: 24rpx 0;
  border-bottom: 2rpx solid #f0f0f0;
}

/* 第一行：选择框 + 图片 + 商品信息 + 数量控制 */
.item-row-top {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.item-checkbox {
  flex-shrink: 0;
}

.item-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 8rpx;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.item-name {
  font-size: 28rpx;
  color: #333333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-price {
  font-size: 28rpx;
  color: #f56c6c;
  font-weight: bold;
}

/* 数量控制 */
.quantity-controls {
  display: flex;
  align-items: center;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  overflow: hidden;
  flex-shrink: 0;
}

.quantity-btn {
  width: 56rpx;
  height: 56rpx;
  background-color: #f5f5f5;
  border: none;
  font-size: 28rpx;
  color: #333333;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
}

.quantity-btn:disabled {
  color: #cccccc;
  background-color: #f9f9f9;
}

.quantity-btn:not(:disabled):active {
  background-color: #e0e0e0;
}

.quantity-value {
  min-width: 60rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  color: #333333;
  background-color: #ffffff;
  padding: 0 8rpx;
}

/* 第二行：小计 + 删除按钮 */
.item-row-bottom {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.subtotal-label {
  font-size: 24rpx;
  color: #666666;
}

.subtotal-price {
  font-size: 28rpx;
  color: #f56c6c;
  font-weight: bold;
  flex: 1;
}

/* 删除按钮 */
.delete-btn {
  background: none;
  border: none;
  color: #f56c6c;
  font-size: 24rpx;
  padding: 8rpx 16rpx;
  flex-shrink: 0;
}

.delete-btn:active {
  opacity: 0.7;
}

/* 空购物车 */
.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 32rpx;
  background-color: #ffffff;
  margin-top: 16rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #999999;
  margin-bottom: 48rpx;
}

.go-shopping-btn {
  background-color: #409eff;
  color: #ffffff;
  border: none;
  border-radius: 16rpx;
  padding: 24rpx 48rpx;
  font-size: 28rpx;
}

.go-shopping-btn:active {
  background-color: #337ecc;
}

/* 底部结算栏 */
.cart-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  padding: 24rpx 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 -4rpx 12rpx rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.footer-checkbox {
  flex-shrink: 0;
}

.footer-select-text {
  font-size: 24rpx;
  color: #333333;
}

.clear-selected-btn {
  background: none;
  border: none;
  color: #f56c6c;
  font-size: 24rpx;
  padding: 8rpx 16rpx;
}

.clear-selected-btn:active {
  opacity: 0.7;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.total-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4rpx;
}

.selected-count {
  font-size: 20rpx;
  color: #999999;
}

.total-label {
  font-size: 24rpx;
  color: #666666;
}

.total-price {
  font-size: 32rpx;
  color: #f56c6c;
  font-weight: bold;
}

.checkout-btn {
  background-color: #f56c6c;
  color: #ffffff;
  border: none;
  border-radius: 16rpx;
  padding: 24rpx 32rpx;
  font-size: 28rpx;
  font-weight: bold;
}

.checkout-btn:not(:disabled):active {
  background-color: #dd6161;
}

.checkout-btn:disabled {
  background-color: #cccccc;
  color: #999999;
}
</style>