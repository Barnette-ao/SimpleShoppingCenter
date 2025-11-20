<template>
  <view class="login-container">
    <view class="login-card">
      <!-- 头部 -->
      <view class="card-header">
        <text class="title">用户登录</text>
        <text class="subtitle">欢迎回到简易商城</text>
      </view>

      <!-- 表单 -->
      <view class="login-form">
        <!-- 邮箱 -->
        <view class="form-item">
          <text class="label">邮箱</text>
          <input
            v-model="loginForm.email"
            class="input"
            type="text"
            placeholder="请输入邮箱"
            placeholder-class="placeholder"
          />
        </view>

        <!-- 密码 -->
        <view class="form-item">
          <text class="label">密码</text>
          <view class="input-wrapper">
            <input
              v-model="loginForm.password"
              class="input with-icon"
              :password="!showPassword"
              placeholder="请输入密码"
              placeholder-class="placeholder"
              @confirm="handleLogin"
            />
            <text 
              class="eye-icon" 
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? '隐藏' : '显示' }}
            </text>
          </view>
        </view>

        <!-- 登录按钮 -->
        <button
          class="login-btn"
          :disabled="loading"
          @click="handleLogin"
        >
          {{ loading ? '登录中...' : '登录' }}
        </button>

        <!-- 底部链接 -->
        <view class="login-footer">
          <text class="footer-text">还没有账号？</text>
          <text class="footer-link" @click="goToRegister">立即注册</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { useUserStore } from '../../store/user.js'
import { login } from '../../api/index.js'

export default {
  data() {
    return {
      userStore: useUserStore(),
      loading: false,
      showPassword: false,
      loginForm: {
        email: '',
        password: ''
      },
      redirectUrl: ''
    }
  },

  onLoad(options) {
    if (options.redirect) {
      this.redirectUrl = decodeURIComponent(options.redirect)
    }
  },

  methods: {
    validateForm() {
      if (!this.loginForm.email) {
        uni.showToast({
          title: '请输入邮箱',
          icon: 'none'
        })
        return false
      }

      const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailReg.test(this.loginForm.email)) {
        uni.showToast({
          title: '请输入正确的邮箱格式',
          icon: 'none'
        })
        return false
      }

      if (!this.loginForm.password) {
        uni.showToast({
          title: '请输入密码',
          icon: 'none'
        })
        return false
      }

      if (this.loginForm.password.length < 6) {
        uni.showToast({
          title: '密码长度不能少于6位',
          icon: 'none'
        })
        return false
      }

      return true
    },

    async handleLogin() {
      if (!this.validateForm()) {
        return
      }

      this.loading = true
      try {
        const response = await login(this.loginForm)
        
        this.userStore.login(response.data.user, response.data.token)
        
        uni.showToast({
          title: '登录成功',
          icon: 'success'
        })
        
        setTimeout(() => {
          if (this.redirectUrl) {
            if (this.redirectUrl.includes('pages/cart/cart') || 
                this.redirectUrl.includes('pages/user/user') ||
                this.redirectUrl.includes('pages/index/index') ||
                this.redirectUrl.includes('pages/products/products')) {
              uni.switchTab({
                url: this.redirectUrl
              })
            } else {
              uni.navigateTo({
                url: this.redirectUrl
              })
            }
          } else {
            uni.switchTab({
              url: '/pages/index/index'
            })
          }
        }, 1000)
      } catch (error) {
        uni.showToast({
          title: error.message || '登录失败',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },

    goToRegister() {
      uni.navigateTo({
        url: '/pages/register/register'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: $spacing-lg;
}

.login-card {
  width: 100%;
  max-width: 600rpx;
  background-color: #ffffff;
  border-radius: $border-radius-lg;
  padding: $spacing-xl;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
}

.card-header {
  text-align: center;
  margin-bottom: $spacing-xl;
}

.title {
  display: block;
  font-size: $font-size-xl;
  color: #333333;
  font-weight: bold;
  margin-bottom: $spacing-sm;
}

.subtitle {
  display: block;
  font-size: $font-size-sm;
  color: #999999;
}

.login-form {
  width: 100%;
}

.form-item {
  margin-bottom: $spacing-lg;
}

.label {
  display: block;
  font-size: $font-size-md;
  color: #333333;
  margin-bottom: $spacing-sm;
  font-weight: 500;
}

.input-wrapper {
  position: relative;
  width: 100%;
}

.input {
  width: 100%;
  height: 88rpx;
  padding: 0 $spacing-md;
  font-size: $font-size-md;
  color: #333333;
  background-color: #f5f5f5;
  border-radius: $border-radius-md;
  border: 2rpx solid transparent;
  box-sizing: border-box;
}

.input.with-icon {
  padding-right: 100rpx;
}

.input:focus {
  background-color: #ffffff;
  border-color: $primary-color;
}

.placeholder {
  color: #cccccc;
}

.eye-icon {
  position: absolute;
  right: $spacing-md;
  top: 50%;
  transform: translateY(-50%);
  font-size: 24rpx;
  color: $primary-color;
  padding: 8rpx 12rpx;
}

.eye-icon:active {
  opacity: 0.6;
}

.login-btn {
  width: 100%;
  height: 88rpx;
  background-color: $primary-color;
  color: #ffffff;
  font-size: $font-size-md;
  font-weight: bold;
  border: none;
  border-radius: $border-radius-md;
  margin-top: $spacing-lg;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-btn:not(:disabled):active {
  background-color: #337ecc;
}

.login-btn:disabled {
  background-color: #cccccc;
  color: #999999;
}

.login-footer {
  text-align: center;
  margin-top: $spacing-lg;
  font-size: $font-size-sm;

  display:flex;
  justify-content:center;
}

.footer-text {
  color: #666666;
}

.footer-link {
  color: $primary-color;
  margin-left: $spacing-xs;
}

.footer-link:active {
  opacity: 0.7;
}
</style>
