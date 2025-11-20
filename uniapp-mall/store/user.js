// uni-app用户状态管理
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 状态
  const user = ref(null)
  const token = ref(null)

  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => user.value?.username || '')
  const email = computed(() => user.value?.email || '')

  // 初始化（从uni.storage加载）
  const init = () => {
    try {
      const savedToken = uni.getStorageSync('token')
      const savedUser = uni.getStorageSync('user')
      
      if (savedToken && savedUser) {
        token.value = savedToken
        user.value = JSON.parse(savedUser)
      }
    } catch (error) {
      console.error('解析用户信息失败:', error)
      logout()
    }
  }

  // 保存到uni.storage
  const saveToStorage = () => {
    try {
      uni.setStorageSync('token', token.value)
      uni.setStorageSync('user', JSON.stringify(user.value))
    } catch (error) {
      console.error('保存用户信息失败:', error)
    }
  }

  // 登录
  const login = (userData, userToken) => {
    user.value = userData
    token.value = userToken
    saveToStorage()
  }

  // 退出登录
  const logout = () => {
    user.value = null
    token.value = null
    uni.removeStorageSync('token')
    uni.removeStorageSync('user')
  }

  return {
    user,
    token,
    isLoggedIn,
    username,
    email,
    init,
    login,
    logout
  }
})
