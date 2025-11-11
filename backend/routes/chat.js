import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const router = express.Router()

// 通义千问API配置
const QWEN_API_KEY = process.env.QWEN_API_KEY

// 调用通义千问API
async function callQwenAPI(message, history = []) {
  try {
    const url = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation'
    
    // 构建消息历史
    const messages = [
      {
        role: 'system',
        content: '你是一个专业的电商客服助手。请用简洁、友好的语气回答用户问题。回答要控制在200字以内。'
      }
    ]
    
    // 添加历史消息（最多保留最近3轮）
    if (history && history.length > 0) {
      const recentHistory = history.slice(-6)
      recentHistory.forEach(msg => {
        if (msg.role === 'user' || msg.role === 'assistant') {
          messages.push({
            role: msg.role,
            content: msg.content
          })
        }
      })
    }
    
    // 添加当前用户消息
    messages.push({
      role: 'user',
      content: message
    })
    
    const requestBody = {
      model: 'qwen-turbo',
      input: {
        messages: messages
      },
      parameters: {
        result_format: 'message'
      }
    }
    
    console.log('调用通义千问API...')
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${QWEN_API_KEY}`
      },
      body: JSON.stringify(requestBody)
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    if (data.output && data.output.choices && data.output.choices.length > 0) {
      const reply = data.output.choices[0].message.content
      console.log('通义千问API回复成功')
      return reply
    } else {
      throw new Error('通义千问API返回数据格式错误')
    }
  } catch (error) {
    console.error('通义千问API调用失败:', error.message)
    throw error
  }
}

// 预设回复（降级方案）
function getPresetReply(message) {
  console.log('使用预设回复，消息:', message)
  
  if (message.includes('订单') || message.includes('查询') || message.includes('order')) {
    return '您可以在"我的订单"页面查看所有订单信息。如需查询具体订单，请提供订单号，我会帮您查询详细信息。'
  }
  
  if (message.includes('退货') || message.includes('换货') || message.includes('退款') || message.includes('退') || message.includes('换')) {
    return '我们支持7天无理由退换货服务。您可以：\n1. 在订单页面点击"申请退换货"\n2. 填写退换货原因\n3. 等待审核通过\n4. 按照指引寄回商品\n\n如有疑问，我随时为您解答。'
  }
  
  if (message.includes('发货') || message.includes('物流') || message.includes('快递') || message.includes('配送') || message.includes('送货')) {
    return '一般情况下，我们会在付款后24小时内发货。您可以：\n1. 在订单详情中查看物流信息\n2. 点击物流单号查看实时物流\n\n如果超过48小时未发货，请联系我们处理。'
  }
  
  if (message.includes('支付') || message.includes('付款') || message.includes('付') || message.includes('钱')) {
    return '我们支持以下支付方式：\n1. 支付宝\n2. 微信支付\n3. 银行卡支付\n\n所有支付都经过加密处理，安全可靠。如支付遇到问题，请截图联系客服。'
  }
  
  if (message.includes('商品') || message.includes('产品') || message.includes('价格') || message.includes('多少钱') || message.includes('买')) {
    return '关于商品信息：\n1. 商品详情页有完整的产品介绍\n2. 价格实时更新，以页面显示为准\n3. 库存充足，可放心购买\n\n如需了解具体商品，请告诉我商品名称。'
  }
  
  if (message.includes('优惠') || message.includes('活动') || message.includes('折扣') || message.includes('便宜') || message.includes('促销')) {
    return '当前优惠活动：\n1. 新用户注册送优惠券\n2. 满减活动进行中\n3. 部分商品限时折扣\n\n更多优惠请关注首页活动信息。'
  }
  
  if (message.includes('你好') || message.includes('您好') || message.includes('hi') || message.includes('hello')) {
    return '您好！我是AI客服助手，很高兴为您服务。我可以帮您解答关于订单、商品、支付、物流等问题。请问有什么可以帮您的吗？'
  }
  
  if (message.includes('谢谢') || message.includes('感谢') || message.includes('thanks')) {
    return '不客气！很高兴能帮到您。如果还有其他问题，随时欢迎咨询。祝您购物愉快！'
  }
  
  return '感谢您的咨询！我是AI客服助手，可以帮您解答关于订单、商品、支付、物流等问题。\n\n您可以问我：\n• 如何查询订单？\n• 如何退换货？\n• 什么时候发货？\n• 支持哪些支付方式？\n\n请告诉我您遇到的具体问题，我会尽力帮您解决。'
}

// AI聊天接口
router.post('/', async (req, res) => {
  try {
    const { message, history } = req.body
    
    console.log('收到聊天请求:', message)
    
    let reply
    
    // 尝试调用通义千问API
    try {
      reply = await callQwenAPI(message, history || [])
      console.log('通义千问API回复成功')
    } catch (error) {
      console.error('通义千问API调用失败，使用预设回复:', error.message)
      // 降级到预设回复
      reply = getPresetReply(message)
    }
    
    res.json({
      reply,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('AI聊天错误:', error)
    res.status(500).json({ 
      message: '抱歉，客服暂时无法回复，请稍后再试',
      error: error.message 
    })
  }
})

export default router
