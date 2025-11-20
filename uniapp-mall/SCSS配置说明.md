# uni-app SCSS配置说明

## 🎯 已完成的配置

### 1. 依赖包配置
- ✅ 添加了 `sass` 依赖
- ✅ 修复了 uni-app 版本号
- ✅ 配置了正确的依赖版本

### 2. Vite配置
- ✅ 创建了 `vite.config.js`
- ✅ 配置了SCSS全局导入
- ✅ 自动导入variables.scss和mixins.scss

### 3. 样式文件结构
```
styles/
├── variables.scss  # SCSS变量
└── mixins.scss     # SCSS混入
```

## 🚀 使用方法

### 安装依赖
```bash
cd uniapp-mall
npm install
```

### 启动项目
```bash
# H5开发
npm run dev:h5

# 微信小程序开发
npm run dev:mp-weixin
```

## 📝 SCSS变量使用

### 颜色变量
```scss
$primary-color: #409eff;
$success-color: #67c23a;
$danger-color: #f56c6c;
$text-color-primary: #333333;
$bg-color-white: #ffffff;
```

### 间距变量
```scss
$spacing-xs: 8rpx;
$spacing-sm: 16rpx;
$spacing-md: 24rpx;
$spacing-lg: 32rpx;
$spacing-xl: 48rpx;
```

### 字体变量
```scss
$font-size-sm: 24rpx;
$font-size-md: 28rpx;
$font-size-lg: 32rpx;
```

## 🔧 SCSS混入使用

### 布局混入
```scss
@include flex-center;      // 居中布局
@include flex-between;     // 两端对齐
@include flex-column;      // 垂直布局
```

### 组件混入
```scss
@include product-card;     // 商品卡片样式
@include button-style;     // 按钮样式
@include text-ellipsis(1); // 文本省略
```

## ✅ 配置验证

如果SCSS变量正常工作，你应该看到：
- 搜索框有正确的样式
- 商品卡片有统一的外观
- 颜色和间距保持一致

如果仍有问题，请检查：
1. 是否正确安装了依赖
2. 是否重启了开发服务器
3. 浏览器是否清除了缓存