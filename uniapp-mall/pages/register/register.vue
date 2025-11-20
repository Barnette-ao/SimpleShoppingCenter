<template>
  <view class="register-container">
    <view class="register-card">
      <!-- 头部 -->
      <view class="card-header">
        <text class="title">用户注册</text>
        <text class="subtitle">加入简易商城，开启购物之旅</text>
      </view>

      <!-- 表单 -->
      <view class="register-form">
        <!-- 用户名 -->
        <view class="form-item">
          <text class="label">用户名</text>
          <input
            v-model="registerForm.username"
            class="input"
            type="text"
            placeholder="请输入用户名"
            placeholder-class="placeholder"
          />
        </view>

        <!-- 邮箱 -->
        <view class="form-item">
          <text class="label">邮箱</text>
          <input
            v-model="registerForm.email"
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
              v-model="registerForm.password"
              class="input with-icon"
              :password="!showPassword"
              placeholder="请输入密码（至少6位）"
              placeholder-class="placeholder"
            />
            <text 
              class="eye-icon" 
              @click="togglePasswordVisibility('password')"
            >
              {{ showPassword ? '隐藏' : '显示' }}
            </text>
          </view>
        </view>

        <!-- 确认密码 -->
        <view class="form-item">
          <text class="label">确认密码</text>
          <view class="input-wrapper">
            <input
              v-model="registerForm.confirmPassword"
              class="input with-icon"
              :password="!showConfirmPassword"
              placeholder="请再次输入密码"
              placeholder-class="placeholder"
              @confirm="handleRegister"
            />
            <text 
              class="eye-icon" 
              @click="togglePasswordVisibility('confirm')"
            >
              {{ showConfirmPassword ? '隐藏' : '显示' }}
            </text>
          </view>
        </view>

        <!-- 注册按钮 -->
        <button
          class="register-btn"
          :disabled="loading"
          @click="handleRegister"
        >
          {{ loading ? '注册中...' : '注册' }}
        </button>

        <!-- 底部链接 -->
        <view class="register-footer">
          <text class="footer-text">已有账号？</text>
          <text class="footer-link" @click="goToLogin">立即登录</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { register } from '../../api/index.js'

export default {
  data() {
    return {
      loading: false,
      showPassword: false,
      showConfirmPassword: false,
      registerForm: {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      }
    }
  },

  methods: {
    togglePasswordVisibility(type) {
      if (type === 'password') {
        this.showPassword = !this.showPassword
      } else if (type === 'confirm') {
        this.showConfirmPassword = !this.showConfirmPassword
      }
    },

    validateForm() {
      if (!this.registerForm.username) {
        uni.showToast({
          title: '请输入用户名',
          icon: 'none'
        })
        return false
      }

      if (this.registerForm.username.length < 3 || this.registerForm.username.length > 20) {
        uni.showToast({
          title: '用户名长度在3到20个字符',
          icon: 'none'
        })
        return false
      }

      if (!this.registerForm.email) {
        uni.showToast({
          title: '请输入邮箱',
          icon: 'none'
        })
        return false
      }

      const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailReg.test(this.registerForm.email)) {
        uni.showToast({
          title: '请输入正确的邮箱格式',
          icon: 'none'
        })
        return false
      }

      if (!this.registerForm.password) {
        uni.showToast({
          title: '请输入密码',
          icon: 'none'
        })
        return false
      }

      if (this.registerForm.password.length < 6) {
        uni.showToast({
          title: '密码长度不能少于6位',
          icon: 'none'
        })
        return false
      }

      if (!this.registerForm.confirmPassword) {
        uni.showToast({
          title: '请再次输入密码',
          icon: 'none'
        })
        return false
      }

      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        uni.showToast({
          title: '两次输入的密码不一致',
          icon: 'none'
        })
        return false
      }

      return true
    },

    async handleRegister() {
      if (!this.validateForm()) {
        return
      }

      this.loading = true
      try {
        const { confirmPassword, ...registerData } = this.registerForm
        
        console.log('🔄 开始注册...', registerData)
        
        // 1. 先注册
        await register(registerData)
        console.log('✅ 注册成功')
        
        // 2. 注册成功后自动登录
        const { login } = require('../../api/index.js')
        const { useUserStore } = require('../../store/user.js')
        
        console.log('🔄 开始自动登录...')
        const loginResponse = await login({
          email: this.registerForm.email,
          password: this.registerForm.password
        })
        console.log('✅ 登录成功', loginResponse)
        
        // 3. 保存用户信息
        // 后端直接返回数据，不是嵌套在data中
        const userStore = useUserStore()
        const userData = loginResponse.user || loginResponse.data?.user
        const token = loginResponse.token || loginResponse.data?.token
        
        if (!userData || !token) {
          console.error('❌ 登录响应数据格式错误:', loginResponse)
          throw new Error('登录数据格式错误')
        }
        
        userStore.login(userData, token)
        console.log('✅ 用户信息已保存')
        
        // 4. 跳转到首页
        console.log('🔄 准备跳转到首页...')
        uni.switchTab({
          url: '/pages/index/index',
          success: () => {
            console.log('✅ 跳转成功')
            // 跳转成功后再显示提示
            uni.showToast({
              title: '注册成功',
              icon: 'success',
              duration: 2000
            })
          },
          fail: (err) => {
            console.error('❌ 跳转失败', err)
            uni.showToast({
              title: '注册成功，但跳转失败',
              icon: 'none'
            })
          }
        })
      } catch (error) {
        console.error('❌ 注册或登录失败', error)
        uni.showToast({
          title: error.message || '注册失败',
          icon: 'none',
          duration: 2000
        })
      } finally {
        this.loading = false
      }
    },

    goToLogin() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.register-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: $spacing-lg;
}

.register-card {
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

.register-form {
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

.register-btn {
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

.register-btn:not(:disabled):active {
  background-color: #337ecc;
}

.register-btn:disabled {
  background-color: #cccccc;
  color: #999999;
}

.register-footer {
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
