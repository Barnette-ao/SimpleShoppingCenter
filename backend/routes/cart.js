import express from 'express'

const router = express.Router()

// 购物车相关路由将在后续实现
router.get('/', (req, res) => {
  res.json({ message: '购物车功能开发中' })
})

export default router