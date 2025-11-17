# uni-app多端商城搭建指南

## 前提条件

1. 安装HBuilderX（推荐）或使用Vue CLI
2. 已有后端API（当前项目的backend）
3. 已有数据库（MySQL）

## 方式一：使用HBuilderX（推荐新手）

### 1. 下载安装HBuilderX
- 官网：https://www.dcloud.io/hbuilderx.html
- 下载标准版即可

### 2. 创建uni-app项目
1. 打开HBuilderX
2. 文件 -> 新建 -> 项目
3. 选择 uni-app
4. 选择 Vue3 模板
5. 项目名称：uniapp-mall
6. 创建

### 3. 项目结构
```
uniapp-mall/
├── pages/              # 页面目录
│   ├── index/         # 首页
│   │   └── index.vue
│   ├── product/       # 商品
│   │   ├── list.vue   # 商品列表
│   │   └── detail.vue # 商品详情
│   ├── cart/          # 购物车
│   │   └── cart.vue
│   ├── order/         # 订单
│   │   └── order.vue
│   └── user/          # 用户中心
│       ├── login.vue
│       └── profile.vue
├── components/        # 组件
├── static/           # 静态资源
├── store/            # 状态管理
├── api/              # API接口
├── utils/            # 工具函数
├── App.vue          # 应用配置
├── main.js          # 入口文件
├── manifest.json    # 应用配置
└── pages.json       # 页面路由配置
```

## 方式二：使用Vue CLI（推荐有经验的开发者）

### 1. 安装Vue CLI和uni-app插件
```bash
npm install -g @vue/cli
vue create -p dcloudio/uni-preset-vue uniapp-mall
```

选择：
- Vue 3
- 默认模板

### 2. 进入项目
```bash
cd uniapp-mall
npm install
```

### 3. 运行项目
```bash
# H5端
npm run dev:h5

# 微信小程序
npm run dev:mp-weixin

# App
npm run dev:app
```

## 核心文件配置

### 1. pages.json（页面路由配置）
```json
{
  "pages": [
    {
      "path": "pages/index/index",
      "style": {
        "navigationBarTitleText": "商城首页"
      }
    },
    {
      "path": "pages/product/list",
      "style": {
        "navigationBarTitleText": "商品列表"
      }
    },
    {
      "path": "pages/product/detail",
      "style": {
        "navigationBarTitleText": "商品详情"
      }
    },
    {
      "path": "pages/cart/cart",
      "style": {
        "navigationBarTitleText": "购物车"
      }
    },
    {
      "path": "pages/order/order",
      "style": {
        "navigationBarTitleText": "我的订单"
      }
    },
    {
      "path": "pages/user/login",
      "style": {
        "navigationBarTitleText": "登录"
      }
    }
  ],
  "tabBar": {
    "color": "#7A7E83",
    "selectedColor": "#409eff",
    "borderStyle": "black",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "iconPath": "static/tabbar/home.png",
        "selectedIconPath": "static/tabbar/home-active.png",
        "text": "首页"
      },
      {
        "pagePath": "pages/product/list",
        "iconPath": "static/tabbar/product.png",
        "selectedIconPath": "static/tabbar/product-active.png",
        "text": "商品"
      },
      {
        "pagePath": "pages/cart/cart",
        "iconPath": "static/tabbar/cart.png",
        "selectedIconPath": "static/tabbar/cart-active.png",
        "text": "购物车"
      },
      {
        "pagePath": "pages/user/profile",
        "iconPath": "static/tabbar/user.png",
        "selectedIconPath": "static/tabbar/user-active.png",
        "text": "我的"
      }
    ]
  },
  "globalStyle": {
    "navigationBarTextStyle": "black",
    "navigationBarTitleText": "简易商城",
    "navigationBarBackgroundColor": "#409eff",
    "backgroundColor": "#F8F8F8"
  }
}
```

### 2. manifest.json（应用配置）
```json
{
  "name": "简易商城",
  "appid": "",
  "description": "基于uni-app的多端商城",
  "versionName": "1.0.0",
  "versionCode": "100",
  "transformPx": false,
  "h5": {
    "devServer": {
      "port": 8080,
      "proxy": {
        "/api": {
          "target": "http://localhost:3001",
          "changeOrigin": true
        }
      }
    }
  },
  "mp-weixin": {
    "appid": "你的小程序AppID",
    "setting": {
      "urlCheck": false
    }
  }
}
```

### 3. api/request.js（API请求封装）
```javascript
// 请求基础配置
const BASE_URL = 'http://localhost:3001/api'

// 请求封装
export function request(options) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': uni.getStorageSync('token') || ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          reject(res)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

// API接口
export const api = {
  // 商品相关
  getProducts: (params) => request({ url: '/products', data: params }),
  getProductDetail: (id) => request({ url: `/products/${id}` }),
  
  // 用户相关
  login: (data) => request({ url: '/users/login', method: 'POST', data }),
  register: (data) => request({ url: '/users/register', method: 'POST', data }),
  
  // AI客服
  chat: (data) => request({ url: '/chat', method: 'POST', data })
}
```

### 4. store/user.js（用户状态管理）
```javascript
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: uni.getStorageSync('token') || '',
    userInfo: uni.getStorageSync('userInfo') || null
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  
  actions: {
    login(token, userInfo) {
      this.token = token
      this.userInfo = userInfo
      uni.setStorageSync('token', token)
      uni.setStorageSync('userInfo', userInfo)
    },
    
    logout() {
      this.token = ''
      this.userInfo = null
      uni.removeStorageSync('token')
      uni.removeStorageSync('userInfo')
    }
  }
})
```

### 5. pages/index/index.vue（首页示例）
```vue
<template>
  <view class="container">
    <!-- 轮播图 -->
    <swiper class="banner" indicator-dots autoplay>
      <swiper-item v-for="(item, index) in banners" :key="index">
        <view class="banner-item" :style="{backgroundColor: item.color}">
          <text class="banner-text">{{ item.title }}</text>
        </view>
      </swiper-item>
    </swiper>
    
    <!-- 商品列表 -->
    <view class="product-list">
      <view class="product-item" v-for="product in products" :key="product.id"
            @click="goToDetail(product.id)">
        <image :src="product.image" class="product-image"></image>
        <view class="product-info">
          <text class="product-name">{{ product.name }}</text>
          <text class="product-price">¥{{ product.price }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '@/api/request.js'

const banners = ref([
  { title: '欢迎来到商城', color: '#409eff' },
  { title: '新品上市', color: '#67c23a' },
  { title: '热销推荐', color: '#e6a23c' }
])

const products = ref([])

onMounted(async () => {
  try {
    const res = await api.getProducts({ page: 1, limit: 10 })
    products.value = res.products
  } catch (error) {
    uni.showToast({ title: '获取商品失败', icon: 'none' })
  }
})

const goToDetail = (id) => {
  uni.navigateTo({
    url: `/pages/product/detail?id=${id}`
  })
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.banner {
  height: 300rpx;
  margin-bottom: 20rpx;
}

.banner-item {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-text {
  color: white;
  font-size: 40rpx;
  font-weight: bold;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.product-item {
  width: 48%;
  margin-bottom: 20rpx;
  background: white;
  border-radius: 10rpx;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 300rpx;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  display: block;
  font-size: 28rpx;
  margin-bottom: 10rpx;
}

.product-price {
  color: #ff4d4f;
  font-size: 32rpx;
  font-weight: bold;
}
</style>
```

## 运行和调试

### H5端
```bash
npm run dev:h5
# 访问 http://localhost:8080
```

### 微信小程序
```bash
npm run dev:mp-weixin
# 使用微信开发者工具打开 dist/dev/mp-weixin 目录
```

### App端
```bash
npm run dev:app
# 使用HBuilderX运行到手机或模拟器
```

## 注意事项

1. **API地址配置**
   - H5端：使用代理，配置在manifest.json
   - 小程序端：需要配置合法域名
   - App端：直接使用IP地址

2. **图片路径**
   - 使用绝对路径：`http://localhost:3001/images/products/product1.svg`
   - 或上传到云存储

3. **样式单位**
   - 使用rpx（响应式像素）
   - 1rpx = 屏幕宽度/750

4. **API兼容**
   - 使用uni.request替代axios
   - 使用uni.getStorageSync替代localStorage

## 后续开发

1. 完善所有页面
2. 实现购物车功能
3. 实现订单功能
4. 接入支付功能
5. 优化用户体验

## 需要帮助？

如果你需要我帮你创建具体的页面或功能，随时告诉我！
