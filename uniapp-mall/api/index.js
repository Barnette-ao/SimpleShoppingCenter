// uni-app API接口定义
import { http } from './request.js'

// 商品相关接口
export const productApi = {
  // 获取商品列表
  getProducts: (params = {}) => {
    return http.get('/api/products', params)
  },

  // 获取商品详情
  getProductById: (id) => {
    return http.get(`/api/products/${id}`)
  }
}

// 用户相关接口
export const userApi = {
  // 用户登录
  login: (data) => {
    return http.post('/api/users/login', data)
  },

  // 用户注册
  register: (data) => {
    return http.post('/api/users/register', data)
  }
}

// 聊天相关接口
export const chatApi = {
  // 发送消息
  sendMessage: (data) => {
    return http.post('/api/chat', data)
  }
}

// 兼容PC端的接口名称
export const getProducts = productApi.getProducts
export const getProductById = productApi.getProductById
export const login = userApi.login
export const register = userApi.register
export const sendChatMessage = chatApi.sendMessage