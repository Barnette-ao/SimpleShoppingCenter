import express from 'express'

const router = express.Router()

// 订单相关路由将在后续实现
router.get('/', (req, res) => {
  res.json({ message: '订单功能开发中' })
})

export default router