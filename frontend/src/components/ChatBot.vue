<template>
  <div class="chatbot-container" v-if="shouldShowChatBot">
    <!-- 聊天按钮 - 独立定位 -->
    <el-button
      class="chat-button"
      type="primary"
      circle
      size="large"
      @click="toggleChat"
    >
      <el-icon :size="24"><ChatDotRound /></el-icon>
    </el-button>

    <!-- 聊天窗口 - 独立定位 -->
    <el-card v-if="showChat" class="chat-window" shadow="always">
      <!-- 头部 -->
      <template #header>
        <div class="chat-header">
          <div class="header-left">
            <el-icon color="#409eff"><Service /></el-icon>
            <span>AI客服助手</span>
          </div>
          <el-button text @click="toggleChat">
            <el-icon><Close /></el-icon>
          </el-button>
        </div>
      </template>

      <div class="chatBox">
        <!-- 消息列表 -->
        <div class="message-list" ref="messageListRef">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="['message-item', msg.role]"
          >
            <div class="message-avatar">
              <el-icon v-if="msg.role === 'assistant'" color="#409eff">
                <Service />
              </el-icon>
              <el-icon v-else color="#67c23a">
                <User />
              </el-icon>
            </div>
            <div class="message-content">
              <div class="message-text">{{ msg.content }}</div>
              <div class="message-time">{{ msg.time }}</div>
            </div>
          </div>
          
          <!-- 加载中 -->
          <div v-if="loading" class="message-item assistant">
            <div class="message-avatar">
              <el-icon color="#409eff"><Service /></el-icon>
            </div>
            <div class="message-content">
              <div class="message-text typing">正在思考中...</div>
            </div>
          </div>
        </div>

        <!-- 快捷问题 -->
        <div v-if="messages.length === 1" class="quick-questions">
          <el-tag
            v-for="(q, index) in quickQuestions"
            :key="index"
            class="quick-tag"
            @click="sendQuickQuestion(q)"
          >
            {{ q }}
          </el-tag>
        </div>

        <!-- 输入框 -->
        <div class="chat-input">
          <el-input
            v-model="inputMessage"
            placeholder="请输入您的问题..."
            @keyup.enter="sendMessage"
            :disabled="loading"
          >
            <template #append>
              <el-button
                type="primary"
                @click="sendMessage"
                :loading="loading"
                :disabled="!inputMessage.trim()"
              >
                发送
              </el-button>
            </template>
          </el-input>
        </div>
      </div>

      
    </el-card>
  </div>
</template>

<script setup>
import { ref, nextTick, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ChatDotRound, Service, User, Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'

// 路由信息
const route = useRoute()

// 判断是否显示客服按钮（除了登录和注册页面，其他页面都显示）
const shouldShowChatBot = computed(() => {
  const hiddenRoutes = ['/login', '/register']
  return !hiddenRoutes.includes(route.path)
})

// 显示聊天窗口
const showChat = ref(false)
const loading = ref(false)
const inputMessage = ref('')
const messageListRef = ref(null)

// 消息列表
const messages = ref([
  {
    role: 'assistant',
    content: '您好！我是AI客服助手，有什么可以帮您的吗？',
    time: getCurrentTime()
  }
])

// 快捷问题
const quickQuestions = ref([
  '如何查询订单？',
  '如何退换货？',
  '商品什么时候发货？',
  '支付方式有哪些？'
])

// 切换聊天窗口
const toggleChat = () => {
  showChat.value = !showChat.value
}

// 获取当前时间
function getCurrentTime() {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (messageListRef.value) {
      messageListRef.value.scrollTop = messageListRef.value.scrollHeight
    }
  })
}

// 发送快捷问题
const sendQuickQuestion = (question) => {
  inputMessage.value = question
  sendMessage()
}

// 发送消息
const sendMessage = async () => {
  if (!inputMessage.value.trim() || loading.value) return

  const userMessage = inputMessage.value.trim()
  
  // 添加用户消息
  messages.value.push({
    role: 'user',
    content: userMessage,
    time: getCurrentTime()
  })
  
  inputMessage.value = ''
  scrollToBottom()
  
  // 调用AI API
  loading.value = true
  
  try {
    // 这里调用后端API，后端再调用AI服务
    const response = await axios.post('/api/chat', {
      message: userMessage,
      history: messages.value.slice(0, -1) // 发送历史消息作为上下文
    })
    
    // 添加AI回复
    messages.value.push({
      role: 'assistant',
      content: response.data.reply,
      time: getCurrentTime()
    })
  } catch (error) {
    console.error('AI回复失败:', error)
    
    // 使用预设回复作为降级方案
    const reply = getPresetReply(userMessage)
    messages.value.push({
      role: 'assistant',
      content: reply,
      time: getCurrentTime()
    })
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

// 预设回复（降级方案）
const getPresetReply = (question) => {
  const presets = {
    '订单': '您可以在"我的订单"页面查看所有订单信息，包括订单状态、物流信息等。如需帮助，请提供订单号。',
    '退换货': '我们支持7天无理由退换货。请在订单页面申请退换货，或联系人工客服处理。',
    '发货': '一般情况下，我们会在24小时内发货。您可以在订单详情中查看物流信息。',
    '支付': '我们支持支付宝、微信支付等多种支付方式。支付过程安全可靠。',
    '商品': '您可以在商品详情页查看商品的详细信息、价格、库存等。如有疑问，欢迎咨询。'
  }
  
  for (const [key, value] of Object.entries(presets)) {
    if (question.includes(key)) {
      return value
    }
  }
  
  return '抱歉，我暂时无法回答这个问题。您可以尝试换个方式提问，或联系人工客服获取帮助。'
}
</script>

<style scoped>
.chatbot-container {
  position: fixed;
  z-index: 1000;
}

.chat-button {
  position: fixed;
  bottom: 1.875rem; /* 30px */
  right: 1.875rem; /* 30px */
  width: 3.75rem; /* 60px */
  height: 3.75rem; /* 60px */
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.15);
  z-index: 1001;
}

.chat-window {
  position: fixed;
  bottom: 6.25rem; /* 100px */
  right: 1.875rem; /* 30px */
  width: 23.75rem; /* 380px */
  height: 30rem; /* 480px */
  display: flex;
  flex-direction: column;
  box-shadow: 0 0.25rem 1.25rem rgba(0, 0, 0, 0.2);
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 1.25rem /*20px*/;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* 8px */
  font-weight: bold;
}

.chatBox{
  display: flex;
  flex-direction: column;

  flex: 1;
  position: relative;
}

.message-list {
  height: 17.5rem; /*280px*/;
  overflow-y: auto;
  padding: 0.9375rem; /* 15px */
  background-color: #f5f7fa;
}

.message-item {
  display: flex;
  gap: 0.625rem; /* 10px */
  margin-bottom: 0.9375rem; /* 15px */
}

.message-item.user {
  flex-direction: row-reverse;
}

.message-avatar {
  flex-shrink: 0;
  width: 2.25rem; /* 36px */
  height: 2.25rem; /* 36px */
  border-radius: 50%;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.1);
}

.message-content {
  max-width: 70%;
}

.message-item.user .message-content {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.message-text {
  padding: 0.625rem 0.9375rem; /* 10px 15px */
  border-radius: 0.5rem; /* 8px */
  background-color: #fff;
  box-shadow: 0 0.0625rem 0.125rem rgba(0, 0, 0, 0.1);
  word-wrap: break-word;
}

.message-item.user .message-text {
  background-color: #409eff;
  color: #fff;
}

.message-text.typing {
  font-style: italic;
  color: #999;
}

.message-time {
  font-size: 0.75rem; /* 12px */
  color: #999;
  margin-top: 0.3125rem; /* 5px */
}

.quick-questions {
  padding: 0.5rem 0.9375rem; /* 8px 15px */
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem; /* 8px */
  flex: 0 0 auto;
}

.quick-tag {
  cursor: pointer;
  transition: all 0.3s;
}

.quick-tag:hover {
  transform: translateY(-0.125rem); /* -2px */
  box-shadow: 0 0.125rem 0.5rem rgba(0, 0, 0, 0.15);
}

.chat-input {
  flex: 0 0 auto;
  padding: 0.625rem 0.9375rem; /* 10px 15px */
  background-color: #fff;
  border-top: 1px solid #eee;
}

:deep(.el-card__body) {
  padding: 0;
  display: flex;
  flex-direction: column;
  height: calc(100% - 3.75rem); /* 60px */
  overflow: hidden;
}

.message-list {
  flex-shrink: 0;
}

.quick-questions {
  flex-shrink: 0;
}

.chat-input {
  margin-top: auto;
}


/* 响应式样式由全局 responsive-rem.css 统一管理 */
</style>