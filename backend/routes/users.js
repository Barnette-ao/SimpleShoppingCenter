import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'
import { Op } from 'sequelize'

const router = express.Router()

// 用户注册
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body
    
    // 检查用户是否已存在
    const existingUser = await User.findOne({ 
      where: { 
        [Op.or]: [{ email }, { username }] 
      } 
    })
    
    if (existingUser) {
      return res.status(400).json({ message: '用户名或邮箱已存在' })
    }
    
    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10)
    
    // 创建用户
    const user = await User.create({
      username,
      email,
      password: hashedPassword
    })
    
    res.status(201).json({ 
      message: '注册成功',
      user: { id: user.id, username: user.username, email: user.email }
    })
  } catch (error) {
    res.status(500).json({ message: '注册失败', error: error.message })
  }
})

// 用户登录
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    
    // 查找用户
    const user = await User.findOne({ where: { email } })
    if (!user) {
      return res.status(401).json({ message: '邮箱或密码错误' })
    }
    
    // 验证密码
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ message: '邮箱或密码错误' })
    }
    
    // 生成JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )
    
    res.json({
      message: '登录成功',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    })
  } catch (error) {
    res.status(500).json({ message: '登录失败', error: error.message })
  }
})

export default router