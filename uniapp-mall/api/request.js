// uni-app API请求封装

// 基础配置
const baseURL = 'http://localhost:3002'

// 获取Token
const getToken = () => {
  return uni.getStorageSync('token') || ''
}

// 请求拦截器
const request = (options) => {
  return new Promise((resolve, reject) => {
    const fullUrl = baseURL + options.url
    console.log('🌐 发起请求:', {
      url: fullUrl,
      method: options.method || 'GET',
      data: options.data
    })

    // 显示加载提示
    if (options.showLoading !== false) {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
    }

    uni.request({
      url: fullUrl,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': getToken() ? `Bearer ${getToken()}` : '',
        ...options.header
      },
      success: (res) => {
        console.log('📡 请求成功回调:', {
          statusCode: res.statusCode,
          data: res.data
        })

        // 隐藏加载提示
        if (options.showLoading !== false) {
          uni.hideLoading()
        }

        // 2xx 状态码都视为成功
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log('✅ 请求成功，resolve数据')
          resolve(res.data)
        } else {
          // 处理HTTP错误
          const errorMsg = res.data?.message || `请求失败 (${res.statusCode})`
          console.error('❌ HTTP错误，reject错误:', errorMsg)
          reject(new Error(errorMsg))
        }
      },
      fail: (err) => {
        console.error('❌ 请求失败回调:', err)

        // 隐藏加载提示
        if (options.showLoading !== false) {
          uni.hideLoading()
        }

        // 处理网络错误
        const errorMsg = '网络连接失败，请检查网络设置'
        console.error('❌ 网络错误，reject错误:', errorMsg)
        reject(new Error(errorMsg))
      }
    })
  })
}

// 封装常用请求方法
export const http = {
  get: (url, data = {}, options = {}) => {
    return request({
      url,
      method: 'GET',
      data,
      ...options
    })
  },

  post: (url, data = {}, options = {}) => {
    return request({
      url,
      method: 'POST',
      data,
      ...options
    })
  },

  put: (url, data = {}, options = {}) => {
    return request({
      url,
      method: 'PUT',
      data,
      ...options
    })
  },

  delete: (url, data = {}, options = {}) => {
    return request({
      url,
      method: 'DELETE',
      data,
      ...options
    })
  }
}

export default request