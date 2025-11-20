<template>
  <view class="orders-container">
    <!-- 订单筛选标签 -->
    <view class="tabs-container">
      <view 
        v-for="tab in tabs" 
        :key="tab.value"
        class="tab-item"
        :class="{ active: activeTab === tab.value }"
        @click="handleTabChange(tab.value)"
      >
        <text class="tab-text">{{ tab.label }}</text>
      </view>
    </view>

    <!-- 订单列表 -->
    <view v-if="filteredOrders.length > 0" class="orders-list">
      <view 
        v-for="order in filteredOrders" 
        :key="order.id"
        class="order-item"
      >
        <!-- 订单头部 -->
        <view class="order-header">
          <view class="order-info">
            <text class="order-id">订单号：{{ order.id }}</text>
            <text class="order-date">{{ order.createdAt }}</text>
          </view>
          <view class="status-tag" :class="'status-' + order.status">
            <text class="status-text">{{ getStatusText(order.status) }}</text>
          </view>
        </view>

        <!-- 订单商品列表 -->
        <view class="order-products">
          <view 
            v-for="item in order.items" 
            :key="item.id"
            class="order-product"
          >
            <image :src="getStaticImagePath(item.image)" class="product-image" mode="aspectFill"></image>
            <view class="product-info">
              <text class="product-name">{{ item.name }}</text>
              <text class="product-price">¥{{ item.price }} × {{ item.quantity }}</text>
            </view>
          </view>
        </view>

        <!-- 订单底部 -->
        <view class="order-footer">
          <view class="order-total">
            <text class="total-label">订单总额：</text>
            <text class="total-price">¥{{ order.totalAmount }}</text>
          </view>
          <view class="order-actions">
            <button 
              v-if="order.status === 'pending'"
              class="action-btn primary-btn"
              @click="handlePay(order)"
            >
              去支付
            </button>
            <button 
              v-if="order.status === 'shipped'"
              class="action-btn success-btn"
              @click="handleConfirm(order)"
            >
              确认收货
            </button>
            <button 
              class="action-btn default-btn"
              @click="handleViewDetail(order)"
            >
              查看详情
            </button>
            <button 
              v-if="order.status === 'pending'"
              class="action-btn danger-btn"
              @click="handleCancel(order)"
            >
              取消订单
            </button>
            <button 
              v-if="order.status === 'cancelled' || order.status === 'completed'"
              class="action-btn danger-btn"
              @click="handleDelete(order)"
            >
              删除订单
            </button>
          </view>
        </view>
      </view>
    </view>

    <!-- 空订单 -->
    <view v-else class="empty-orders">
      <text class="empty-text">暂无订单</text>
      <button class="go-shopping-btn" @click="goToProducts">去逛逛</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 'all',
      tabs: [
        { label: '全部', value: 'all' },
        { label: '待支付', value: 'pending' },
        { label: '已支付', value: 'paid' },
        { label: '已发货', value: 'shipped' },
        { label: '已完成', value: 'completed' },
        { label: '已取消', value: 'cancelled' }
      ],
      orders: [
        {
          id: '202511200001',
          status: 'pending',
          totalAmount: '5999.00',
          createdAt: '2025-11-20 10:30:00',
          items: [
            {
              id: 1,
              name: 'iPhone 14',
              price: '5999.00',
              quantity: 1,
              image: '/images/products/product1.svg'
            }
          ]
        },
        {
          id: '202511190002',
          status: 'paid',
          totalAmount: '798.00',
          createdAt: '2025-11-19 15:20:00',
          items: [
            {
              id: 3,
              name: 'Nike运动鞋',
              price: '599.00',
              quantity: 1,
              image: '/images/products/product3.svg'
            },
            {
              id: 4,
              name: 'Adidas T恤',
              price: '199.00',
              quantity: 1,
              image: '/images/products/product4.svg'
            }
          ]
        },
        {
          id: '202511180003',
          status: 'shipped',
          totalAmount: '12999.00',
          createdAt: '2025-11-18 09:15:00',
          items: [
            {
              id: 2,
              name: 'MacBook Pro',
              price: '12999.00',
              quantity: 1,
              image: '/images/products/product2.svg'
            }
          ]
        },
        {
          id: '202511170004',
          status: 'completed',
          totalAmount: '2999.00',
          createdAt: '2025-11-17 14:45:00',
          items: [
            {
              id: 5,
              name: '小米电视',
              price: '2999.00',
              quantity: 1,
              image: '/images/products/product5.svg'
            }
          ]
        }
      ]
    }
  },

  computed: {
    filteredOrders() {
      if (this.activeTab === 'all') {
        return this.orders
      }
      return this.orders.filter(order => order.status === this.activeTab)
    },

    getStaticImagePath() {
      return (imagePath) => {
        if (!imagePath) return ''
        if (imagePath.startsWith('http') || imagePath.startsWith('/static')) {
          return imagePath
        }
        return '/static' + imagePath
      }
    }
  },

  methods: {
    getStatusText(status) {
      const textMap = {
        pending: '待支付',
        paid: '已支付',
        shipped: '已发货',
        completed: '已完成',
        cancelled: '已取消'
      }
      return textMap[status] || '未知状态'
    },

    handleTabChange(tab) {
      this.activeTab = tab
    },

    handlePay(order) {
      uni.showToast({
        title: '支付功能开发中',
        icon: 'none'
      })
      // TODO: 实现支付功能
    },

    handleConfirm(order) {
      uni.showModal({
        title: '确认收货',
        content: '确认收到商品了吗？',
        success: (res) => {
          if (res.confirm) {
            order.status = 'completed'
            uni.showToast({
              title: '确认收货成功',
              icon: 'success'
            })
          }
        }
      })
    },

    handleViewDetail(order) {
      uni.showToast({
        title: '订单详情功能开发中',
        icon: 'none'
      })
      // TODO: 实现订单详情页
    },

    handleCancel(order) {
      uni.showModal({
        title: '取消订单',
        content: '确定要取消这个订单吗？',
        success: (res) => {
          if (res.confirm) {
            order.status = 'cancelled'
            uni.showToast({
              title: '订单已取消',
              icon: 'success'
            })
          }
        }
      })
    },

    handleDelete(order) {
      uni.showModal({
        title: '删除订单',
        content: '确定要删除这个订单吗？删除后无法恢复。',
        success: (res) => {
          if (res.confirm) {
            const index = this.orders.findIndex(o => o.id === order.id)
            if (index > -1) {
              this.orders.splice(index, 1)
              uni.showToast({
                title: '订单已删除',
                icon: 'success'
              })
            }
          }
        }
      })
    },

    goToProducts() {
      uni.switchTab({
        url: '/pages/products/products'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.orders-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 100rpx; /* 为底部留出空间，避免内容紧贴底部 */
}

/* 标签栏 */
.tabs-container {
  display: flex;
  background-color: #ffffff;
  border-bottom: 2rpx solid #f0f0f0;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: $spacing-md 0;
  position: relative;
}

.tab-item.active {
  color: $primary-color;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 4rpx;
  background-color: $primary-color;
}

.tab-text {
  font-size: $font-size-md;
}

/* 订单列表 */
.orders-list {
  padding: $spacing-md;
}

.order-item {
  background-color: #ffffff;
  border-radius: $border-radius-md;
  margin-bottom: $spacing-md;
  padding: $spacing-md;
}

/* 订单头部 */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: $spacing-md;
  border-bottom: 2rpx solid #f0f0f0;
  margin-bottom: $spacing-md;
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.order-id {
  font-size: $font-size-sm;
  color: #333333;
  font-weight: bold;
}

.order-date {
  font-size: $font-size-xs;
  color: #999999;
}

.status-tag {
  padding: 8rpx 16rpx;
  border-radius: $border-radius-sm;
  font-size: $font-size-xs;
}

.status-pending {
  background-color: #fff7e6;
  color: $warning-color;
}

.status-paid {
  background-color: #e6f7ff;
  color: $primary-color;
}

.status-shipped {
  background-color: #f0f0f0;
  color: #666666;
}

.status-completed {
  background-color: #f6ffed;
  color: $success-color;
}

.status-cancelled {
  background-color: #fff1f0;
  color: $danger-color;
}

/* 订单商品 */
.order-products {
  margin-bottom: $spacing-md;
}

.order-product {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-sm 0;
}

.product-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: $border-radius-sm;
  flex-shrink: 0;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.product-name {
  font-size: $font-size-md;
  color: #333333;
}

.product-price {
  font-size: $font-size-sm;
  color: #999999;
}

/* 订单底部 */
.order-footer {
  padding-top: $spacing-md;
  border-top: 2rpx solid #f0f0f0;
}

.order-total {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: $spacing-md;
}

.total-label {
  font-size: $font-size-md;
  color: #666666;
}

.total-price {
  font-size: $font-size-lg;
  color: $danger-color;
  font-weight: bold;
  margin-left: $spacing-xs;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: $spacing-sm;
  flex-wrap: wrap;
}

.action-btn {
  padding: 12rpx 24rpx;
  font-size: $font-size-sm;
  border-radius: $border-radius-sm;
  border: none;
}

.primary-btn {
  background-color: $primary-color;
  color: #ffffff;
}

.success-btn {
  background-color: $success-color;
  color: #ffffff;
}

.default-btn {
  background-color: #ffffff;
  color: #666666;
  border: 2rpx solid #e0e0e0;
}

.danger-btn {
  background-color: #ffffff;
  color: $danger-color;
  border: 2rpx solid $danger-color;
}

.action-btn:active {
  opacity: 0.8;
}

/* 空订单 */
.empty-orders {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx $spacing-lg;
}

.empty-text {
  font-size: $font-size-lg;
  color: #999999;
  margin-bottom: $spacing-xl;
}

.go-shopping-btn {
  background-color: $primary-color;
  color: #ffffff;
  border: none;
  border-radius: $border-radius-md;
  padding: $spacing-md $spacing-xl;
  font-size: $font-size-md;
}

.go-shopping-btn:active {
  background-color: #337ecc;
}
</style>
