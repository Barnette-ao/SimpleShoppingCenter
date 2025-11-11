# 简易商城项目

基于 Vue.js + Node.js + MySQL 的简易商城应用

## 技术栈
- 前端：Vue 3 + Vue Router + Pinia + Element Plus
- 后端：Node.js + Express + Sequelize
- 数据库：MySQL

## 项目结构
```
simple-mall/
├── frontend/          # 前端项目
├── backend/           # 后端项目
├── database/          # 数据库脚本
└── docs/             # 项目文档
```

## 快速开始

### 前端启动
```bash
cd frontend
npm install
npm run dev
```

### 后端启动
```bash
cd backend
npm install
npm run dev
```

### 数据库初始化
```bash
mysql -u root -p < database/init.sql
```