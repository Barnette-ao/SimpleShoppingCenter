# AI客服集成指南

## 当前状态
✅ 已完成基础AI客服框架
✅ 聊天界面完成
✅ 预设问答系统
⏳ 待接入真实AI API

## 接入选项

### 选项1：讯飞星火API（推荐）

#### 优势
- 免费额度：200万tokens/月
- 中文理解能力强
- 接入简单
- 国内访问稳定

#### 接入步骤

1. **注册账号**
   - 访问：https://xinghuo.xfyun.cn/
   - 注册并实名认证
   - 创建应用获取API密钥

2. **安装SDK**
```bash
cd backend
npm install ws crypto-js
```

3. **配置环境变量**
在 `backend/.env` 添加：
```env
# 讯飞星火配置
SPARK_APP_ID=your_app_id
SPARK_API_SECRET=your_api_secret
SPARK_API_KEY=your_api_key
```

4. **更新chat.js**
```javascript
import WebSocket from 'ws'
import CryptoJS from 'crypto-js'

// 讯飞星火API配置
const SPARK_CONFIG = {
  appId: process.env.SPARK_APP_ID,
  apiSecret: process.env.SPARK_API_SECRET,
  apiKey: process.env.SPARK_API_KEY,
  url: 'wss://spark-api.xf-yun.com/v3.5/chat'
}

// 调用讯飞星火API
async function callSparkAPI(message, history = []) {
  return new Promise((resolve, reject) => {
    // 生成鉴权URL
    const authUrl = getAuthUrl(SPARK_CONFIG.url)
    const ws = new WebSocket(authUrl)
    
    let fullResponse = ''
    
    ws.on('open', () => {
      // 构建请求参数
      const params = {
        header: {
          app_id: SPARK_CONFIG.appId,
          uid: 'user_' + Date.now()
        },
        parameter: {
          chat: {
            domain: 'generalv3.5',
            temperature: 0.5,
            max_tokens: 2048
          }
        },
        payload: {
          message: {
            text: [
              {
                role: 'system',
                content: '你是一个专业的电商客服助手，请友好、专业地回答用户问题。'
              },
              ...history.map(msg => ({
                role: msg.role === 'assistant' ? 'assistant' : 'user',
                content: msg.content
              })),
              {
                role: 'user',
                content: message
              }
            ]
          }
        }
      }
      
      ws.send(JSON.stringify(params))
    })
    
    ws.on('message', (data) => {
      const response = JSON.parse(data.toString())
      
      if (response.header.code !== 0) {
        reject(new Error(response.header.message))
        return
      }
      
      const text = response.payload.choices.text
      text.forEach(item => {
        fullResponse += item.content
      })
      
      if (response.header.status === 2) {
        ws.close()
        resolve(fullResponse)
      }
    })
    
    ws.on('error', (error) => {
      reject(error)
    })
  })
}

// 生成鉴权URL
function getAuthUrl(url) {
  const urlObj = new URL(url)
  const host = urlObj.host
  const path = urlObj.pathname
  const date = new Date().toUTCString()
  
  const signatureOrigin = `host: ${host}\ndate: ${date}\nGET ${path} HTTP/1.1`
  const signature = CryptoJS.HmacSHA256(signatureOrigin, SPARK_CONFIG.apiSecret)
  const signatureBase64 = CryptoJS.enc.Base64.stringify(signature)
  
  const authorizationOrigin = `api_key="${SPARK_CONFIG.apiKey}", algorithm="hmac-sha256", headers="host date request-line", signature="${signatureBase64}"`
  const authorization = Buffer.from(authorizationOrigin).toString('base64')
  
  return `${url}?authorization=${authorization}&date=${encodeURIComponent(date)}&host=${host}`
}

// 在router.post('/')中使用
router.post('/', async (req, res) => {
  try {
    const { message, history } = req.body
    
    // 调用讯飞星火API
    const reply = await callSparkAPI(message, history || [])
    
    res.json({
      reply,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('AI聊天错误:', error)
    // 降级到预设回复
    const reply = getAIReply(message)
    res.json({ reply })
  }
})
```

### 选项2：通义千问API

#### 优势
- 阿里云服务
- 免费额度：100万tokens/月
- 功能强大

#### 接入步骤

1. **注册账号**
   - 访问：https://dashscope.aliyun.com/
   - 开通服务获取API Key

2. **安装SDK**
```bash
cd backend
npm install @alicloud/dashscope
```

3. **配置环境变量**
```env
# 通义千问配置
QWEN_API_KEY=your_api_key
```

4. **更新chat.js**
```javascript
import { Generation } from '@alicloud/dashscope'

const generation = new Generation({
  apiKey: process.env.QWEN_API_KEY
})

async function callQwenAPI(message, history = []) {
  const messages = [
    {
      role: 'system',
      content: '你是一个专业的电商客服助手，请友好、专业地回答用户问题。'
    },
    ...history.map(msg => ({
      role: msg.role === 'assistant' ? 'assistant' : 'user',
      content: msg.content
    })),
    {
      role: 'user',
      content: message
    }
  ]
  
  const response = await generation.call({
    model: 'qwen-turbo',
    messages: messages,
    result_format: 'message'
  })
  
  return response.output.choices[0].message.content
}
```

## 使用建议

### 1. 系统提示词优化
```javascript
const systemPrompt = `你是一个专业的电商客服助手，名字叫"小智"。

你的职责：
1. 回答用户关于商品、订单、物流、支付等问题
2. 提供友好、专业的服务
3. 如果不确定答案，建议用户联系人工客服

回答要求：
- 简洁明了，不超过200字
- 使用友好的语气
- 提供具体的操作步骤
- 必要时使用列表格式

商城信息：
- 支持7天无理由退换货
- 24小时内发货
- 支持支付宝、微信支付
- 全国包邮（偏远地区除外）`
```

### 2. 上下文管理
- 保留最近5轮对话作为上下文
- 超过限制自动截断
- 重要信息提取和保存

### 3. 降级策略
- AI API失败时使用预设回复
- 关键词匹配快速响应
- 引导用户联系人工客服

### 4. 成本控制
- 设置每日调用上限
- 缓存常见问题答案
- 优先使用预设回复

## 测试建议

### 测试场景
1. 订单查询
2. 退换货咨询
3. 物流查询
4. 商品咨询
5. 支付问题
6. 优惠活动

### 测试用例
```
用户：我的订单什么时候发货？
期望：提供查询订单和物流的方法

用户：如何退货？
期望：详细的退货流程说明

用户：支持哪些支付方式？
期望：列出所有支付方式
```

## 下一步优化

1. **功能增强**
   - 订单信息查询集成
   - 商品推荐功能
   - 多轮对话优化
   - 情感分析

2. **用户体验**
   - 打字动画效果
   - 语音输入支持
   - 图片识别
   - 快捷回复优化

3. **数据分析**
   - 对话记录保存
   - 用户满意度统计
   - 常见问题分析
   - AI回复质量评估

## 当前功能

✅ 聊天界面
✅ 消息发送和接收
✅ 快捷问题
✅ 预设回复（降级方案）
✅ 加载状态
✅ 时间显示
✅ 滚动到底部
✅ 全局悬浮按钮

## 需要你做的

1. 选择AI服务（讯飞星火或通义千问）
2. 注册账号获取API密钥
3. 按照上面的步骤配置
4. 测试AI回复效果
5. 根据需要调整系统提示词

如有问题，随时联系我！
