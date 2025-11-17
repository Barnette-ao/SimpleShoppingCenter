<template>
  <div class="orders-container">
    <el-card class="orders-card">
      <template #header>
        <div class="orders-header">
          <h2>我的订单</h2>
        </div>
      </template>

      <!-- 订单筛选 -->
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="全部订单" name="all" />
        <el-tab-pane label="待支付" name="pending" />
        <el-tab-pane label="已支付" name="paid" />
        <el-tab-pane label="已发货" name="shipped" />
        <el-tab-pane label="已完成" name="completed" />
        <el-tab-pane label="已取消" name="cancelled" />
      </el-tabs>

      <!-- 订单列表 -->
      <div v-if="filteredOrders.length > 0" class="orders-list">
        <el-card
          v-for="order in filteredOrders"
          :key="order.id"
          class="order-item"
          shadow="hover"
        >
          <!-- 订单头部 -->
          <div class="order-header">
            <div class="order-info">
              <span class="order-id">订单号：{{ order.id }}</span>
              <span class="order-date">{{ order.createdAt }}</span>
            </div>
            <el-tag :type="getStatusType(order.status)">
              {{ getStatusText(order.status) }}
            </el-tag>
          </div>

          <!-- 订单商品列表 -->
          <div class="order-products">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="order-product"
            >
              <img :src="item.image" :alt="item.name" class="product-image" />
              <div class="product-info">
                <h4>{{ item.name }}</h4>
                <p class="product-price">¥{{ item.price }} × {{ item.quantity }}</p>
              </div>
            </div>
          </div>

          <!-- 订单底部 -->
          <div class="order-footer">
            <div class="order-total">
              <span>订单总额：</span>
              <span class="total-price">¥{{ order.totalAmount }}</span>
            </div>
            <div class="order-actions">
              <el-button
                v-if="order.status === 'pending'"
                type="primary"
                size="small"
                @click="handlePay(order)"
              >
                去支付
              </el-button>
              <el-button
                v-if="order.status === 'shipped'"
                type="success"
                size="small"
                @click="handleConfirm(order)"
              >
                确认收货
              </el-button>
              <el-button
                size="small"
                @click="handleViewDetail(order)"
              >
                查看详情
              </el-button>
              <el-button
                v-if="order.status === 'pending'"
                type="danger"
                size="small"
                text
                @click="handleCancel(order)"
              >
                取消订单
              </el-button>
              <el-button
                v-if="order.status === 'cancelled' || order.status === 'completed'"
                type="danger"
                size="small"
                text
                @click="handleDelete(order)"
              >
                删除订单
              </el-button>
            </div>
          </div>
        </el-card>
      </div>

      <!-- 空订单 -->
      <el-empty v-else description="暂无订单">
        <el-button type="primary" @click="goToProducts">去逛逛</el-button>
      </el-empty>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

// 当前选中的标签
const activeTab = ref('all')

// 模拟订单数据
const orders = ref([
  {
    id: '202511060001',
    status: 'pending',
    totalAmount: '5999.00',
    createdAt: '2025-11-06 10:30:00',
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
    id: '202511050002',
    status: 'paid',
    totalAmount: '798.00',
    createdAt: '2025-11-05 15:20:00',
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
    id: '202511040003',
    status: 'shipped',
    totalAmount: '12999.00',
    createdAt: '2025-11-04 09:15:00',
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
    id: '202511030004',
    status: 'completed',
    totalAmount: '2999.00',
    createdAt: '2025-11-03 14:45:00',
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
])

// 筛选后的订单
const filteredOrders = computed(() => {
  if (activeTab.value === 'all') {
    return orders.value
  }
  return orders.value.filter(order => order.status === activeTab.value)
})

// 获取状态类型
const getStatusType = (status) => {
  const typeMap = {
    pending: 'warning',
    paid: 'primary',
    shipped: 'info',
    completed: 'success',
    cancelled: 'danger'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    pending: '待支付',
    paid: '已支付',
    shipped: '已发货',
    completed: '已完成',
    cancelled: '已取消'
  }
  return textMap[status] || '未知状态'
}

// 切换标签
const handleTabChange = () => {
  // 标签切换逻辑
}

// 去支付
const handlePay = (order) => {
  ElMessage.info('支付功能开发中')
  // TODO: 实现支付功能
}

// 确认收货
const handleConfirm = async (order) => {
  try {
    await ElMessageBox.confirm('确认收到商品了吗？', '确认收货', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'success'
    })
    
    order.status = 'completed'
    ElMessage.success('确认收货成功')
  } catch (error) {
    // 用户取消
  }
}

// 查看详情
const handleViewDetail = (order) => {
  ElMessage.info('订单详情功能开发中')
  // TODO: 实现订单详情页
}

// 取消订单
const handleCancel = async (order) => {
  try {
    await ElMessageBox.confirm('确定要取消这个订单吗？', '取消订单', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    order.status = 'cancelled'
    ElMessage.success('订单已取消')
  } catch (error) {
    // 用户取消
  }
}

// 删除订单
const handleDelete = async (order) => {
  try {
    await ElMessageBox.confirm('确定要删除这个订单吗？删除后无法恢复。', '删除订单', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    // 从订单列表中删除
    const index = orders.value.findIndex(o => o.id === order.id)
    if (index > -1) {
      orders.value.splice(index, 1)
      ElMessage.success('订单已删除')
    }
  } catch (error) {
    // 用户取消
  }
}

// 去商品列表
const goToProducts = () => {
  router.push('/products')
}

// 初始化
onMounted(() => {
  // 可以从后端API获取订单数据
})
</script>

<style scoped>
.orders-container {
  padding: 1.25rem; /* 20px */
  max-width: 75rem; /* 1200px */
  margin: 0 auto;
}

.orders-card {
  min-height: 25rem; /* 400px */
}

.orders-header h2 {
  margin: 0;
  font-size: 1.5rem; /* 24px */
}

.orders-list {
  margin-top: 1.25rem; /* 20px */
}

.order-item {
  margin-bottom: 1.25rem; /* 20px */
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.9375rem; /* 15px */
  border-bottom: 1px solid #eee;
  margin-bottom: 0.9375rem; /* 15px */
}

.order-info {
  display: flex;
  gap: 1.25rem; /* 20px */
  font-size: 0.875rem; /* 14px */
}

.order-id {
  font-weight: bold;
  color: #333;
}

.order-date {
  color: #999;
}

.order-products {
  margin-bottom: 0.9375rem; /* 15px */
}

.order-product {
  display: flex;
  align-items: center;
  gap: 0.9375rem; /* 15px */
  padding: 0.625rem 0; /* 10px */
}

.product-image {
  width: 7.5rem; /* 120px */
  height: 7.5rem; /* 120px */
  object-fit: cover;
  border-radius: 0.5rem; /* 8px */
}

.product-info {
  flex: 1;
}

.product-info h4 {
  margin: 0 0 0.5rem 0; /* 8px */
  font-size: 1rem; /* 16px */
  font-weight: normal;
}

.product-price {
  margin: 0;
  color: #999;
  font-size: 0.875rem; /* 14px */
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 0.9375rem; /* 15px */
  border-top: 1px solid #eee;
}

.order-total {
  font-size: 1rem; /* 16px */
}

.total-price {
  color: #ff4d4f;
  font-size: 1.25rem; /* 20px */
  font-weight: bold;
  margin-left: 0.625rem; /* 10px */
}

.order-actions {
  display: flex;
  gap: 0.625rem; /* 10px */
  flex-wrap: wrap; /* 允许换行 */
  align-items: center; /* 垂直居中对齐 */
}

/* 移动端样式由全局 responsive-rem.css 统一管理 */
</style>