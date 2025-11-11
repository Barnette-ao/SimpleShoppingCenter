import express from 'express'
import { Product } from '../models/Product.js'
import { Op } from 'sequelize'

const router = express.Router()

// 获取所有商品
router.get('/', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query
    const offset = (page - 1) * limit
    
    let whereClause = { status: 'active' }
    
    if (category) {
      whereClause.category = category
    }
    
    if (search) {
      whereClause.name = { [Op.like]: `%${search}%` }
    }
    
    const products = await Product.findAndCountAll({
      where: whereClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    })
    
    res.json({
      products: products.rows,
      total: products.count,
      page: parseInt(page),
      totalPages: Math.ceil(products.count / limit)
    })
  } catch (error) {
    res.status(500).json({ message: '获取商品失败', error: error.message })
  }
})

// 获取商品分类列表
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.findAll({
      attributes: ['category'],
      where: { status: 'active' },
      group: ['category']
    })
    
    res.json(categories.map(item => item.category))
  } catch (error) {
    res.status(500).json({ message: '获取分类失败', error: error.message })
  }
})

// 获取单个商品详情
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id)
    
    if (!product) {
      return res.status(404).json({ message: '商品不存在' })
    }
    
    res.json(product)
  } catch (error) {
    res.status(500).json({ message: '获取商品详情失败', error: error.message })
  }
})

// 创建商品（管理员功能）
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (error) {
    res.status(500).json({ message: '创建商品失败', error: error.message })
  }
})

export default router