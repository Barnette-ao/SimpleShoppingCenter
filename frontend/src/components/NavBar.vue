<template>
  <el-menu
    mode="horizontal"
    background-color="#409eff"
    text-color="#fff"
    active-text-color="#ffd04b"
    :router="false"
    class="navbar"
  >
    <el-menu-item index="/" @click="navigate('/')">
      <el-icon><HomeFilled /></el-icon>
      <span>首页</span>
    </el-menu-item>
    <el-menu-item index="/products" @click="navigate('/products')">
      <el-icon><Goods /></el-icon>
      <span>商品</span>
    </el-menu-item>
    <el-menu-item index="/cart" @click="navigate('/cart')">
      <el-badge :value="cartStore.cartCount" :hidden="cartStore.cartCount === 0" class="cart-badge">
        <el-icon><ShoppingCart /></el-icon>
      </el-badge>
      <span style="margin-left: 8px;">购物车</span>
    </el-menu-item>
    
    <div class="navbar-spacer"></div>
    
    <!-- 已登录状态 -->
    <template v-if="userStore.isLoggedIn">
      <el-menu-item index="/orders" @click="navigate('/orders')">
        <el-icon><List /></el-icon>
        <span>我的订单</span>
      </el-menu-item>
      <el-sub-menu index="user">
        <template #title>
          <el-icon><User /></el-icon>
          <span>{{ userStore.username }}</span>
        </template>
        <el-menu-item @click="handleLogout">
          <el-icon><SwitchButton /></el-icon>
          <span>退出登录</span>
        </el-menu-item>
      </el-sub-menu>
    </template>
    
    <!-- 未登录状态 -->
    <template v-else>
      <el-menu-item index="/login" @click="navigate('/login')">
        <el-icon><User /></el-icon>
        <span>登录</span>
      </el-menu-item>
      <el-menu-item index="/register" @click="navigate('/register')">
        <el-icon><UserFilled /></el-icon>
        <span>注册</span>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user.js'
import { useCartStore } from '../stores/cart.js'
import { 
  HomeFilled, 
  Goods, 
  ShoppingCart, 
  List, 
  User, 
  UserFilled,
  SwitchButton 
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

// 导航
const navigate = (path) => {
  router.push(path)
}

// 退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    // 退出登录
    userStore.logout()
    cartStore.clearCart()
    
    ElMessage.success('已退出登录')
    
    // 跳转到首页
    router.push('/')
  } catch (error) {
    // 用户取消
  }
}

// 初始化
onMounted(() => {
  userStore.init()
  cartStore.init()
})
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;

  padding: 0  1rem;
}

.navbar-spacer {
  flex: 1;
  min-width: 0;
}

/* 确保菜单项正确排列 */
.navbar :deep(.el-menu) {
  display: flex;
  align-items: center;
  width: 100%;
}

.navbar :deep(.el-menu-item):last-child,
.navbar :deep(.el-sub-menu):last-child {
  margin-left: auto;
}

/* 增大图标尺寸 */
.navbar :deep(.el-icon) {
  font-size: 1.25rem; /* 20px */
  width: 1.25rem;
  height: 1.25rem;
}

/* 增大文字尺寸 */
.navbar :deep(.el-menu-item) span {
  font-size: 1rem; /* 16px */
  margin-left: 0.5rem; /* 8px */
}

.navbar :deep(.el-sub-menu__title) span {
  font-size: 1rem; /* 16px */
  margin-left: 0.5rem; /* 8px */
}

/* 调整菜单项padding */
.navbar :deep(.el-menu-item) {
  padding: 0 1.25rem; /* 20px */
  height: 60px; /* 固定60px */
  line-height: 60px;
  display: flex;
  align-items: center;
}

.navbar :deep(.el-sub-menu__title) {
  padding: 0 1.25rem; /* 20px */
  height: 60px; /* 固定60px */
  line-height: 60px;
  display: flex;
  align-items: center;
}

.cart-badge {
  display: inline-flex;
  align-items: center;
}

:deep(.el-badge__content) {
  background-color: #f56c6c;
  border: none;
}

:deep(.el-sub-menu__title) {
  color: #fff !important;
}

:deep(.el-sub-menu__title:hover) {
  background-color: rgba(255, 255, 255, 0.1) !important;
}

/* 移动端下拉菜单样式由全局 responsive-rem.css 统一管理 */

/* 移动端样式由全局 responsive-rem.css 统一管理 */
</style>