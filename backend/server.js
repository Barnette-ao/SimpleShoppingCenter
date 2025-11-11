import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { sequelize } from './config/database.js'
import userRoutes from './routes/users.js'
import productRoutes from './routes/products.js'
import cartRoutes from './routes/cart.js'
import orderRoutes from './routes/orders.js'
import chatRoutes from './routes/chat.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// 中间件
app.use(cors())
app.use(express.json({ charset: 'utf-8' }))
app.use(express.urlencoded({ extended: true, charset: 'utf-8' }))

// 路由
app.use('/api/users', userRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/chat', chatRoutes)

// 测试路由
app.get('/api/test', (req, res) => {
  res.json({ message: '后端服务运行正常' })
})

// 数据库连接和服务器启动
async function startServer() {
  try {
    // 先启动服务器
    app.listen(PORT, () => {
      console.log(`服务器运行在端口 ${PORT}`)
    })
    
    // 然后尝试连接数据库
    try {
      await sequelize.authenticate()
      console.log('数据库连接成功')
      
      // 同步数据库模型
      await sequelize.sync({ force: false })
      console.log('数据库模型同步完成')
    } catch (dbError) {
      console.warn('数据库连接失败，请检查数据库配置:', dbError.message)
      console.log('服务器仍在运行，但数据库功能不可用')
    }
    
  } catch (error) {
    console.error('启动服务器失败:', error)
  }
}

startServer()