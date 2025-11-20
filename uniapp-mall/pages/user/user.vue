<template>
  <view class="user-container">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view v-if="userStore.isLoggedIn" class="user-info">
        <!-- 头像 -->
        <view class="avatar">
          <text class="avatar-text">{{ avatarText }}</text>
        </view>
        
        <!-- 用户信息 -->
        <view class="info">
          <text class="username">{{ userStore.username }}</text>
          <text class="email">{{ userStore.email }}</text>
        </view>
      </view>
      
      <!-- 未登录状态 -->
      <view v-else class="login-prompt">
        <text class="prompt-text">您还未登录</text>
        <button class="login-btn" @click="goToLogin">立即登录</button>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <!-- 我的订单 -->
      <view class="menu-item" @click="goToOrders">
        <view class="menu-left">
          <text class="menu-icon">📋</text>
          <text class="menu-text">我的订单</text>
        </view>
        <text class="menu-arrow">›</text>
      </view>

      <!-- 联系客服 -->
      <view class="menu-item" @click="contactService">
        <view class="menu-left">
          <text class="menu-icon">💬</text>
          <text class="menu-text">联系客服</text>
        </view>
        <text class="menu-arrow">›</text>
      </view>

      <!-- 关于我们 -->
      <view class="menu-item" @click="showAbout">
        <view class="menu-left">
          <text class="menu-icon">ℹ️</text>
          <text class="menu-text">关于我们</text>
        </view>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 退出登录按钮 -->
    <view v-if="userStore.isLoggedIn" class="logout-section">
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </view>
  </view>
</template>

<script>
import { useUserStore } from '../../store/user.js'

export default {
  data() {
    return {
      userStore: useUserStore()
    }
  },

  computed: {
    // 头像文字（用户名首字母）
    avatarText() {
      return this.userStore.username ? this.userStore.username.charAt(0).toUpperCase() : 'U'
    }
  },

  onShow() {
    // 每次显示页面时刷新用户状态
    this.userStore.init()
  },

  methods: {
    // 跳转到登录页
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    },

    // 跳转到订单页
    goToOrders() {
      if (!this.userStore.isLoggedIn) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        })
        setTimeout(() => {
          this.goToLogin()
        }, 1000)
        return
      }

      uni.navigateTo({
        url: '/pages/orders/orders'
      })
    },

    // 联系客服
    contactService() {
      uni.navigateTo({
        url: '/pages/chat/chat'
      })
    },

    // 跳转到设置页
    goToSettings() {
      uni.showToast({
        title: '设置功能开发中',
        icon: 'none'
      })
      // TODO: 跳转到设置页面
    },

    // 显示关于我们
    showAbout() {
      uni.showModal({
        title: '关于我们',
        content: '简易商城 v1.0.0\n\n一个基于uni-app开发的多端商城应用',
        showCancel: false,
        confirmText: '知道了'
      })
    },

    // 退出登录
    handleLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            this.userStore.logout()
            uni.showToast({
              title: '已退出登录',
              icon: 'success'
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.user-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: $spacing-xl;
}

/* 用户信息卡片 */
.user-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: $spacing-xl $spacing-lg;
  margin-bottom: $spacing-md;
}

.user-info {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-text {
  font-size: 48rpx;
  color: #ffffff;
  font-weight: bold;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.username {
  font-size: $font-size-lg;
  color: #ffffff;
  font-weight: bold;
}

.email {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.8);
}

/* 未登录状态 */
.login-prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-lg 0;
}

.prompt-text {
  font-size: $font-size-md;
  color: #ffffff;
}

.login-btn {
  background-color: #ffffff;
  color: #667eea;
  border: none;
  border-radius: $border-radius-md;
  padding: $spacing-sm $spacing-xl;
  font-size: $font-size-md;
  font-weight: bold;
}

.login-btn:active {
  opacity: 0.8;
}

/* 功能菜单 */
.menu-section {
  background-color: #ffffff;
  border-radius: $border-radius-md;
  margin: 0 $spacing-md;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-lg $spacing-md;
  border-bottom: 2rpx solid #f0f0f0;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background-color: #f5f5f5;
}

.menu-left {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.menu-icon {
  font-size: 40rpx;
}

.menu-text {
  font-size: $font-size-md;
  color: #333333;
}

.menu-arrow {
  font-size: 48rpx;
  color: #cccccc;
  font-weight: 300;
}

/* 退出登录按钮 */
.logout-section {
  margin: $spacing-lg $spacing-md 0;
}

.logout-btn {
  width: 100%;
  height: 88rpx;
  background-color: #ffffff;
  color: $danger-color;
  font-size: $font-size-md;
  font-weight: bold;
  border: none;
  border-radius: $border-radius-md;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logout-btn:active {
  background-color: #f5f5f5;
}
</style>
