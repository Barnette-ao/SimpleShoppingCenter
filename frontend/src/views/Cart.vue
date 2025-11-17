<template>
  <div class="cart-container">
    <el-card class="cart-card">
      <template #header>
        <div class="cart-header">
          <h2>购物车</h2>
          <span class="cart-count">共 {{ cartStore.cartCount }} 件商品</span>
        </div>
      </template>

      <!-- 购物车列表 -->
      <div v-if="cartStore.cartItems.length > 0">
        <!-- 全选 -->
        <div class="select-all">
          <el-checkbox
            :model-value="cartStore.allSelected"
            @change="cartStore.toggleSelectAll"
          >
            全选
          </el-checkbox>
        </div>

        <!-- 商品列表 -->
        <div class="cart-items">
          <div
            v-for="item in cartStore.cartItems"
            :key="item.id"
            class="cart-item"
          >
            <el-checkbox
              :model-value="item.selected"
              @change="cartStore.toggleSelect(item.id)"
            />
            
            <img :src="item.image" :alt="item.name" class="item-image" />
            
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-price">¥{{ item.price }}</p>
            </div>
            
            <div class="item-quantity">
              <el-input-number
                :model-value="item.quantity"
                :min="1"
                :max="item.stock"
                @change="(val) => cartStore.updateQuantity(item.id, val)"
              />
            </div>
            
            <div class="item-subtotal">
              <span class="subtotal-label">小计：</span>
              <span class="subtotal-price">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            
            <el-button
              type="danger"
              text
              @click="handleRemove(item)"
            >
              删除
            </el-button>
          </div>
        </div>

        <!-- 结算栏 -->
        <div class="cart-footer">
          <div class="footer-left">
            <el-checkbox
              :model-value="cartStore.allSelected"
              @change="cartStore.toggleSelectAll"
            >
              全选
            </el-checkbox>
            <el-button text type="danger" @click="handleClearSelected">
              删除选中商品
            </el-button>
          </div>
          
          <div class="footer-right">
            <div class="total-info">
              <span>已选择 {{ cartStore.selectedItems.length }} 件商品</span>
              <span class="total-label">总价：</span>
              <span class="total-price">¥{{ cartStore.totalPrice }}</span>
            </div>
            <el-button
              type="primary"
              size="large"
              :disabled="cartStore.selectedItems.length === 0"
              @click="handleCheckout"
            >
              结算
            </el-button>
          </div>
        </div>
      </div>

      <!-- 空购物车 -->
      <el-empty v-else description="购物车是空的">
        <el-button type="primary" @click="goToProducts">去逛逛</el-button>
      </el-empty>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart.js'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const cartStore = useCartStore()

// 删除商品
const handleRemove = async (item) => {
  try {
    await ElMessageBox.confirm(`确定要删除 ${item.name} 吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    cartStore.removeItem(item.id)
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消
  }
}

// 删除选中商品
const handleClearSelected = async () => {
  if (cartStore.selectedItems.length === 0) {
    ElMessage.warning('请先选择要删除的商品')
    return
  }
  
  try {
    await ElMessageBox.confirm(
      `确定要删除选中的 ${cartStore.selectedItems.length} 件商品吗？`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    cartStore.selectedItems.forEach(item => {
      cartStore.removeItem(item.id)
    })
    
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消
  }
}

// 结算
const handleCheckout = () => {
  ElMessage.info('结算功能开发中，将跳转到订单页面')
  // TODO: 实现结算功能
}

// 去商品列表
const goToProducts = () => {
  router.push('/products')
}

// 初始化
onMounted(() => {
  cartStore.init()
})
</script>

<style scoped>
.cart-container {
  padding: 1.25rem; /* 20px */
  max-width: 75rem; /* 1200px */
  margin: 0 auto;
}

.cart-card {
  min-height: 25rem; /* 400px */
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cart-header h2 {
  margin: 0;
  font-size: 1.5rem; /* 24px */
}

.cart-count {
  color: #999;
  font-size: 0.875rem; /* 14px */
}

.select-all {
  padding: 0.9375rem 0; /* 15px */
  border-bottom: 1px solid #eee;
}

.cart-items {
  margin: 1.25rem 0; /* 20px */
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 1.25rem 0; /* 20px */
  border-bottom: 1px solid #eee;
  gap: 1.25rem; /* 20px */
}

.item-image {
  width: 6.25rem; /* 100px */
  height: 6.25rem; /* 100px */
  object-fit: cover;
  border-radius: 0.25rem; /* 4px */
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  margin: 0 0 0.625rem 0; /* 10px */
  font-size: 1rem; /* 16px */
  font-weight: normal;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-price {
  margin: 0;
  font-size: 1rem; /* 16px */
  color: #ff4d4f;
  font-weight: bold;
}

.item-quantity {
  width: 7.5rem; /* 120px */
}

.item-subtotal {
  width: 7.5rem; /* 120px */
  text-align: right;
}

.subtotal-label {
  font-size: 0.875rem; /* 14px */
  color: #666;
}

.subtotal-price {
  font-size: 1.125rem; /* 18px */
  color: #ff4d4f;
  font-weight: bold;
  margin-left: 0.3125rem; /* 5px */
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 0; /* 20px */
  border-top: 2px solid #eee;
  margin-top: 1.25rem; /* 20px */
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 1.25rem; /* 20px */
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 1.25rem; /* 20px */
}

.total-info {
  display: flex;
  align-items: center;
  gap: 0.9375rem; /* 15px */
  font-size: 0.875rem; /* 14px */
}

.total-label {
  font-size: 1rem; /* 16px */
  color: #666;
}

.total-price {
  font-size: 1.5rem; /* 24px */
  color: #ff4d4f;
  font-weight: bold;
}

/* 移动端样式由全局 responsive-rem.css 统一管理 */
</style>