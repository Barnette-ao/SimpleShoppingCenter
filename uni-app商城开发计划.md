# uni-app商城开发计划（最终版）

## 🎯 项目概述

基于已完成的PC端Vue商城项目，开发功能和界面一模一样的uni-app版本，实现多端兼容（微信小程序、H5、App）。

### 核心原则
- **功能对标**：与PC端功能完全一致
- **界面还原**：保持相同的视觉风格
- **多端兼容**：支持微信小程序、H5、App
- **原生优先**：使用uni-app原生组件和API
- **响应式设计**：全部使用rpx单位，绝不写死px

## 📋 开发步骤

### 🏠 第一阶段：首页开发（2-3天）✅ **已完成**
**建立基础框架和样式规范**

#### 功能清单
- [x] 轮播图Banner（3个轮播项，自动播放，渐变背景）✅
- [x] 商品分类导航（3个分类，图标+名称+商品数量）✅
- [x] 精选商品展示（8件商品，从后端API获取真实数据）✅
- [x] 页面跳转逻辑（分类筛选、商品详情）✅
- [x] 建立完整SCSS变量系统（颜色、间距、字体、圆角等）✅
- [x] 建立SCSS混入系统（flex布局、卡片样式、按钮样式等）✅
- [x] API请求封装（uni.request，支持拦截器和错误处理）✅
- [x] 项目配置文件（pages.json、manifest.json、TabBar配置）✅

#### 技术要点
- 使用`<swiper>`替代PC端的`el-carousel`
- 使用`<view>`和`<image>`替代Element Plus组件
- 建立rpx变量系统和SCSS架构
- 封装uni.request替代axios

#### 参考文件
- `frontend/src/views/Home.vue`
- `frontend/src/api/index.js`

---

### 🛍️ 第二阶段：商品相关功能（4-5天）✅ **已完成**
**核心购物流程**

#### 2.1 商品列表页（1-2天）✅ **已完成**
- [x] 商品列表展示（商品卡片，2列网格布局）✅
- [x] 搜索功能（输入框+搜索按钮）✅
- [x] 分类筛选（全部、电子产品、服装鞋帽、家电）✅
- [x] 分页加载（上拉加载更多，点击加载更多）✅
- [x] 空状态处理（暂无商品提示）✅
- [x] 下拉刷新功能✅
- [x] 加载状态显示✅

#### 2.2 商品详情页（1-2天）✅ **已完成**
- [x] 商品图片展示（大图展示，aspectFit模式）✅
- [x] 商品信息显示（名称、价格、库存、描述、分类）✅
- [x] 数量选择器（+/-按钮，库存限制）✅
- [x] 加入购物车功能（暂时显示提示，待购物车页面完成后集成）✅
- [x] 立即购买功能（跳转到购物车页面）✅
- [x] 底部固定操作按钮✅
- [x] 加载状态和空状态处理✅

#### 2.3 购物车页面（1-2天）✅ **已完成**
- [x] 购物车商品列表（商品卡片展示，图片+信息+价格）✅
- [x] 商品数量修改（+/-按钮，库存限制）✅
- [x] 删除商品功能（单个删除，确认对话框）✅
- [x] 全选/取消全选（头部和底部都有全选）✅
- [x] 实时总价计算（选中商品的总价）✅
- [x] 结算按钮（底部固定，显示选中数量和总价）✅
- [x] 空购物车状态（空状态提示+去逛逛按钮）✅
- [x] 购物车状态管理（Pinia + uni.storage持久化）✅
- [x] 与商品详情页集成（加入购物车+立即购买）✅

#### 参考文件
- `frontend/src/views/ProductList.vue`
- `frontend/src/views/ProductDetail.vue`
- `frontend/src/views/Cart.vue`
- `frontend/src/stores/cart.js`

---

### 👤 第三阶段：用户系统（3-4天）✅ **已完成**
**用户认证和个人中心**

#### 3.1 登录页面（1天）✅ **已完成**
- [x] 登录表单（邮箱、密码）✅
- [x] 表单验证（邮箱格式、密码长度）✅
- [x] API调用和Token管理✅
- [x] 登录状态保存（uni.storage持久化）✅
- [x] 登录后页面跳转✅

#### 3.2 注册页面（1天）✅ **已完成**
- [x] 注册表单（用户名、邮箱、密码、确认密码）✅
- [x] 表单验证（包括密码一致性）✅
- [x] 注册API调用✅
- [x] 注册成功跳转✅

#### 3.3 用户中心页面（1-2天）✅ **已完成**
- [x] 用户信息展示（头像、昵称、邮箱）✅
- [x] 登录状态管理（Pinia + uni.storage）✅
- [x] 我的订单快捷入口✅
- [x] 联系客服入口✅
- [x] 设置菜单✅
- [x] 关于我们✅
- [x] 退出登录功能✅
- [x] 未登录状态提示✅

#### 参考文件
- `frontend/src/views/Login.vue`
- `frontend/src/views/Register.vue`
- `frontend/src/stores/user.js`

---

### 📋 第四阶段：完善功能（2-3天）✅ **已完成**
**其他功能模块**

#### 4.1 订单管理（1-2天）✅ **已完成**
- [x] 订单列表展示（订单卡片，商品信息）✅
- [x] 订单状态管理（待支付、已支付、已发货、已完成、已取消）✅
- [x] 订单筛选（标签页切换）✅
- [x] 订单操作（去支付、确认收货、取消订单、删除订单）✅
- [x] 空订单状态（空状态提示+去逛逛按钮）✅
- [x] 从用户中心跳转到订单页面✅

#### 4.2 AI客服功能（1天）✅ **已完成**
- [x] 聊天页面（从用户中心跳转）✅
- [x] 聊天界面（消息列表、输入框）✅
- [x] 消息发送和接收✅
- [x] 快捷问题（常见问题快捷回复）✅
- [x] AI回复集成（通义千问API + 预设回复降级）✅
- [x] 消息历史记录✅
- [x] 自动滚动到底部✅

#### 4.3 细节优化（已完成）✅
- [x] 加载状态优化（所有页面都有加载提示）✅
- [x] 错误处理完善（API错误、表单验证）✅
- [x] 用户体验优化（确认对话框、成功提示）✅
- [x] 响应式设计（100%使用rpx单位）✅

#### 参考文件
- `frontend/src/views/Orders.vue`
- `frontend/src/components/ChatBot.vue`

## 🎨 技术规范

### 核心技术栈
```
框架：uni-app (Vue 3)
组件：100% uni-app原生组件
API：100% uni-app原生API
样式：SCSS + rpx响应式单位
状态管理：Pinia
后端：复用现有Node.js + MySQL
```

### 组件映射规则
```javascript
// PC端 Element Plus → uni-app原生组件
el-button     → <button>
el-input      → <input>
el-card       → <view class="card">
el-carousel   → <swiper>
el-row/el-col → <view class="flex">
el-image      → <image>
el-checkbox   → <checkbox>
el-pagination → 自定义分页组件
```

### 样式规范
```scss
// ✅ 全部使用rpx - 响应式单位
.container {
  width: 750rpx;        // 屏幕宽度
  padding: 30rpx;       // 内边距
  margin: 20rpx;        // 外边距
  font-size: 28rpx;     // 字体大小
  border-radius: 16rpx; // 圆角
  height: 200rpx;       // 高度
}

// ❌ 绝对不用px - 固定单位
.container {
  width: 375px;  // ❌ 在不同设备显示不一致
  padding: 15px; // ❌ 不会自动适配
}
```

### SCSS变量系统
```scss
// styles/variables.scss
$primary-color: #409eff;
$success-color: #67c23a;
$warning-color: #e6a23c;
$danger-color: #f56c6c;

// 间距系统（全部rpx）
$spacing-xs: 8rpx;
$spacing-sm: 16rpx;
$spacing-md: 24rpx;
$spacing-lg: 32rpx;
$spacing-xl: 48rpx;

// 字体系统（全部rpx）
$font-size-xs: 20rpx;
$font-size-sm: 24rpx;
$font-size-md: 28rpx;
$font-size-lg: 32rpx;
$font-size-xl: 36rpx;

// 圆角系统（全部rpx）
$border-radius-sm: 8rpx;
$border-radius-md: 16rpx;
$border-radius-lg: 24rpx;
```

### API接口封装
```javascript
// api/request.js - 使用uni.request替代axios
const request = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: baseURL + options.url,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Authorization': getToken(),
        'Content-Type': 'application/json',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          reject(res)
        }
      },
      fail: (err) => reject(err)
    })
  })
}
```

## 📱 项目配置

### TabBar配置
```json
// pages.json
"tabBar": {
  "color": "#999",
  "selectedColor": "#409eff",
  "backgroundColor": "#fff",
  "borderStyle": "black",
  "list": [
    {
      "pagePath": "pages/index/index",
      "text": "首页",
      "iconPath": "static/icons/home.png",
      "selectedIconPath": "static/icons/home-active.png"
    },
    {
      "pagePath": "pages/products/products",
      "text": "商品",
      "iconPath": "static/icons/goods.png",
      "selectedIconPath": "static/icons/goods-active.png"
    },
    {
      "pagePath": "pages/cart/cart",
      "text": "购物车",
      "iconPath": "static/icons/cart.png",
      "selectedIconPath": "static/icons/cart-active.png"
    },
    {
      "pagePath": "pages/user/user",
      "text": "我的",
      "iconPath": "static/icons/user.png",
      "selectedIconPath": "static/icons/user-active.png"
    }
  ]
}
```

### 应用配置
```json
// manifest.json
{
  "name": "商城小程序",
  "appid": "__UNI__MALL",
  "description": "基于uni-app的多端商城应用",
  "versionName": "1.0.0",
  "versionCode": "100",
  "transformPx": false,
  "mp-weixin": {
    "appid": "",
    "setting": {
      "urlCheck": false
    }
  },
  "h5": {
    "title": "商城H5",
    "router": {
      "mode": "hash"
    }
  }
}
```

## 📂 项目结构

```
uniapp-mall/
├── pages/                    # 页面目录
│   ├── index/               # 首页
│   │   ├── index.vue
│   │   └── index.scss
│   ├── products/            # 商品列表
│   ├── product-detail/      # 商品详情
│   ├── cart/                # 购物车
│   ├── orders/              # 订单
│   ├── login/               # 登录
│   ├── register/            # 注册
│   └── user/                # 用户中心
├── components/              # 组件目录
│   ├── ProductCard/         # 商品卡片
│   ├── NavBar/              # 导航栏（如需要）
│   └── ChatBot/             # AI客服
├── store/                   # 状态管理
│   ├── user.js              # 用户状态
│   └── cart.js              # 购物车状态
├── api/                     # API接口
│   ├── request.js           # 请求封装
│   └── index.js             # 接口定义
├── utils/                   # 工具函数
├── static/                  # 静态资源
│   ├── icons/               # 图标
│   └── images/              # 图片
├── styles/                  # 全局样式
│   ├── variables.scss       # 变量
│   ├── mixins.scss          # 混入
│   └── base.scss            # 基础样式
├── App.vue                  # 应用入口
├── main.js                  # 主入口文件
├── pages.json               # 页面配置
└── manifest.json            # 应用配置
```

## ⏱️ 时间规划

| 阶段 | 功能模块 | 预计时间 | 状态 |
|------|----------|----------|------|
| 第一阶段 | 首页开发 + 基础框架 | 2-3天 | ✅ **已完成** |
| 第二阶段 | 商品相关功能 | 4-5天 | ✅ **已完成** |
| 第三阶段 | 用户系统 + 用户中心 | 3-4天 | ✅ **已完成** |
| 第四阶段 | 订单管理 + 优化 | 2-3天 | ✅ **已完成** |
| **总计** | **完整商城应用** | **11-15天** | **100%** |

## 🎯 预期成果

完成后将拥有：
- ✅ **功能完整**：与PC端功能一模一样
- ✅ **界面一致**：保持相同的视觉风格
- ✅ **多端兼容**：支持微信小程序、H5、App
- ✅ **性能优化**：原生渲染，体验流畅
- ✅ **代码复用**：后端API完全复用
- ✅ **响应式设计**：rpx单位自动适配所有设备

## 📝 开发日志

### 2024-11-17
- ✅ 项目开发计划制定完成
- ✅ 技术规范确定
- ✅ 项目结构设计完成
- ⏳ 准备开始第一阶段开发

### 2024-11-18
- ✅ 用户确认开始实际开发工作
- ✅ 开发重点和技术规范再次确认
- ✅ 强调rpx响应式单位使用
- ✅ 确认PC端功能1:1还原要求
- ✅ **第一阶段开发完成**
  - ✅ 首页轮播图Banner（3个轮播项，自动播放，渐变背景）
  - ✅ 商品分类导航（3个分类，图标+名称+商品数量，点击效果）
  - ✅ 精选商品展示（8件商品，从后端API获取真实数据）
  - ✅ 完整的SCSS变量系统（颜色、间距、字体、圆角等）
  - ✅ SCSS混入系统（flex布局、卡片样式、按钮样式等）
  - ✅ API请求封装（uni.request，支持拦截器和错误处理）
  - ✅ 页面跳转逻辑（首页→商品列表、商品详情）
  - ✅ 项目配置完成（TabBar、导航栏、应用信息）
- ✅ **第二阶段完全完成**
  - ✅ 商品列表页完整实现（搜索、筛选、分页、下拉刷新）
  - ✅ ProductCard组件封装
  - ✅ 商品详情页完整实现（图片展示、信息显示、数量选择、操作按钮）
  - ✅ 购物车页面完整实现（商品管理、数量修改、全选、结算、状态管理）
- ✅ **第三阶段完全完成**
  - ✅ 用户状态管理（Pinia + uni.storage持久化）
  - ✅ 登录页面完整实现（表单验证、API调用、状态保存、密码显示切换）
  - ✅ 注册页面完整实现（表单验证、密码一致性检查、注册后自动登录）
  - ✅ 用户中心页面完整实现（用户信息展示、功能菜单、退出登录）
  - ✅ 购物车登录验证（未登录用户无法使用购物车）
  - ✅ API请求优化（支持2xx状态码）
- ✅ **第四阶段完全完成**
  - ✅ 订单列表页面完整实现（标签页筛选、订单卡片展示）
  - ✅ 订单状态管理（5种状态：待支付、已支付、已发货、已完成、已取消）
  - ✅ 订单操作功能（去支付、确认收货、查看详情、取消订单、删除订单）
  - ✅ 空订单状态处理
  - ✅ 从用户中心跳转到订单页面
  - ✅ AI客服功能完整实现（聊天页面、快捷问题、AI回复）
  - ✅ 用户中心优化（移除设置功能，保留核心功能）
- 🎉 **项目100%完成：所有功能已开发完毕！**

---

## 🚀 当前行动计划

### 立即开始的工作
1. **第一阶段开发启动**：首页 + 基础框架
2. **建立样式系统**：SCSS变量 + rpx响应式
3. **API接口封装**：uni.request替代axios
4. **基础组件开发**：商品卡片等复用组件

### 开发重点确认
- ✅ **功能对标**：与PC端功能完全一致
- ✅ **界面还原**：保持相同的视觉风格  
- ✅ **响应式设计**：全部使用rpx单位，绝不写死px
- ✅ **原生优先**：100%使用uni-app原生组件和API
- ✅ **多端兼容**：支持微信小程序、H5、App

### 技术规范强调
```scss
// ✅ 正确做法 - 使用rpx响应式单位
.container {
  width: 750rpx;        // 屏幕宽度
  padding: 30rpx;       // 内边距
  font-size: 28rpx;     // 字体大小
}

// ❌ 错误做法 - 不要使用固定px
.container {
  width: 375px;  // ❌ 在不同设备显示不一致
  padding: 15px; // ❌ 不会自动适配
}
```

**� 第一阶作段已完成，开始第二阶段开发！** 🚀

## 📊 当前开发进度总结

### ✅ 已完成的核心功能

#### 第一阶段：首页 + 基础架构（100%完成）
1. **首页完整实现**
   - 轮播图Banner（3个轮播项，自动播放，渐变背景）
   - 商品分类导航（3个分类，图标+名称+商品数量，点击效果）
   - 精选商品展示（8件商品，从后端API获取真实数据）
   - 页面跳转逻辑（分类筛选、商品详情）

2. **基础架构建立**
   - 完整SCSS变量系统（颜色、间距、字体、圆角等）
   - SCSS混入系统（flex布局、卡片样式、按钮样式等）
   - API请求封装（uni.request，支持拦截器和错误处理）
   - 项目配置文件（pages.json、manifest.json、TabBar配置）

3. **技术规范落实**
   - 100%使用rpx响应式单位
   - 使用uni-app原生组件（swiper、view、image、button等）
   - 复用PC端后端API接口
   - 保持与PC端一致的视觉风格

#### 第二阶段：商品功能（50%完成）
1. **商品列表页（100%完成）**
   - 商品列表展示（2列网格布局，商品卡片）
   - 搜索功能（输入框+搜索按钮，实时搜索）
   - 分类筛选（全部、电子产品、服装鞋帽、家电）
   - 分页加载（上拉加载更多，点击加载更多）
   - 下拉刷新功能
   - 空状态处理（暂无商品提示）
   - 加载状态显示

2. **ProductCard组件（100%完成）**
   - 可复用的商品卡片组件
   - 支持自定义按钮文本和事件
   - 统一的样式和交互效果

#### 第四阶段：订单管理 + 完善（100%完成）
1. **订单管理页面（100%完成）**
   - 订单列表展示（标签页筛选、订单卡片）
   - 订单状态管理（5种状态，颜色标签区分）
   - 订单操作（去支付、确认收货、查看详情、取消、删除）
   - 空订单状态处理
   - 从用户中心跳转

2. **用户体验优化（100%完成）**
   - 登录/注册密码显示切换功能
   - 注册成功后自动登录并跳转
   - 购物车登录验证
   - API请求支持2xx状态码
   - 完善的错误提示和确认对话框

### 🎉 项目完成总结

**uni-app商城项目已100%完成！**

#### 核心功能清单：
✅ 首页（轮播图、分类导航、商品展示）
✅ 商品列表（搜索、筛选、分页、下拉刷新）
✅ 商品详情（图片展示、数量选择、加入购物车）
✅ 购物车（商品管理、全选、结算、登录验证）
✅ 用户系统（登录、注册、用户中心、状态管理）
✅ 订单管理（订单列表、状态筛选、订单操作）
✅ AI客服（智能对话、快捷问题、历史记录）

#### 技术亮点：
✅ 100%使用rpx响应式单位
✅ 完整的SCSS变量和混入系统
✅ Pinia状态管理 + uni.storage持久化
✅ 统一的API请求封装（支持2xx状态码）
✅ 与PC端功能完全一致
✅ 支持微信小程序、H5、App多端
✅ AI客服集成（通义千问API）
✅ 完善的用户体验（加载提示、错误处理、确认对话框）