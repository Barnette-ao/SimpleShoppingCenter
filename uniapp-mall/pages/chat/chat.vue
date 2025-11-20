<template>
  <view class="chat-container">
    <!-- 消息列表 -->
    <scroll-view 
      class="message-list" 
      scroll-y 
      :scroll-top="scrollTop"
      scroll-with-animation
    >
      <view 
        v-for="(msg, index) in messages" 
        :key="index"
        :class="['message-item', msg.role]"
      >
        <view class="message-avatar">
          <text class="avatar-icon">{{ msg.role === 'assistant' ? '🤖' : '👤' }}</text>
        </view>
        <view class="message-content">
          <text class="message-text">{{ msg.content }}</text>
          <text class="message-time">{{ msg.time }}</text>
        </view>
      </view>
      
      <!-- 加载中 -->
      <view v-if="loading" class="message-item assistant">
        <view class="message-avatar">
          <text class="avatar-icon">🤖</text>
        </view>
        <view class="message-content">
          <text class="message-text typing">正在思考中...</text>
        </view>
      </view>
    </scroll-view>

    <!-- 快捷问题 -->
    <view v-if="messages.length === 1" class="quick-questions">
      <text class="quick-title">常见问题：</text>
      <view class="quick-tags">
        <view 
          v-for="(q, index) in quickQuestions" 
          :key="index"
          class="quick-tag"
          @click="sendQuickQuestion(q)"
        >
          <text class="quick-text">{{ q }}</text>
        </view>
      </view>
    </view>

    <!-- 输入框 -->
    <view class="chat-input">
      <input
        v-model="inputMessage"
        class="input"
        type="text"
        placeholder="请输入您的问题..."
        :disabled="loading"
        @confirm="sendMessage"
      />
      <button
        class="send-btn"
        :disabled="!inputMessage.trim() || loading"
        @click="sendMessage"
      >
        {{ loading ? '发送中' : '发送' }}
      </button>
    </view>
  </view>
</template>

<script>
import { http } from '../../api/request.js'

export default {
  data() {
    return {
      loading: false,
      inputMessage: '',
      scrollTop: 0,
      messages: [
        {
          role: 'assistant',
          content: '您好！我是AI客服助手，有什么可以帮您的吗？',
          time: this.getCurrentTime()
        }
      ],
      quickQuestions: [
        '如何查询订单？',
        '如何退换货？',
        '商品什么时候发货？',
        '支付方式有哪些？'
      ]
    }
  },

  methods: {
    getCurrentTime() {
      const now = new Date()
      return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    },

    scrollToBottom() {
      this.$nextTick(() => {
        this.scrollTop = 999999
      })
    },

    sendQuickQuestion(question) {
      this.inputMessage = question
      this.sendMessage()
    },

    async sendMessage() {
      if (!this.inputMessage.trim() || this.loading) return

      const userMessage = this.inputMessage.trim()
      
      // 添加用户消息
      this.messages.push({
        role: 'user',
        content: userMessage,
        time: this.getCurrentTime()
      })
      
      this.inputMessage = ''
      this.scrollToBottom()
      
      // 调用AI API
      this.loading = true
      
      try {
        const response = await http.post('/api/chat', {
          message: userMessage,
          history: this.messages.slice(0, -1)
        })
        
        // 添加AI回复
        this.messages.push({
          role: 'assistant',
          content: response.reply,
          time: this.getCurrentTime()
        })
      } catch (error) {
        console.error('AI回复失败:', error)
        
        // 使用预设回复作为降级方案
        const reply = this.getPresetReply(userMessage)
        this.messages.push({
          role: 'assistant',
          content: reply,
          time: this.getCurrentTime()
        })
      } finally {
        this.loading = false
        this.scrollToBottom()
      }
    },

    getPresetReply(question) {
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
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;
}

/* 消息列表 */
.message-list {
  flex: 1;
  padding: $spacing-md;
  overflow-y: auto;
}

.message-item {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}

.message-item.user {
  flex-direction: row-reverse;
}

.message-avatar {
  flex-shrink: 0;
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
}

.avatar-icon {
  font-size: 40rpx;
}

.message-content {
  max-width: 70%;
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.message-item.user .message-content {
  align-items: flex-end;
}

.message-text {
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-md;
  background-color: #ffffff;
  box-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
  word-wrap: break-word;
  font-size: $font-size-md;
  color: #333333;
  line-height: 1.6;
}

.message-item.user .message-text {
  background-color: $primary-color;
  color: #ffffff;
}

.message-text.typing {
  font-style: italic;
  color: #999999;
}

.message-time {
  font-size: $font-size-xs;
  color: #999999;
  padding: 0 $spacing-xs;
}

/* 快捷问题 */
.quick-questions {
  padding: $spacing-md;
  background-color: #ffffff;
  border-top: 2rpx solid #f0f0f0;
}

.quick-title {
  font-size: $font-size-sm;
  color: #666666;
  margin-bottom: $spacing-sm;
  display: block;
}

.quick-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
}

.quick-tag {
  padding: $spacing-sm $spacing-md;
  background-color: #e6f7ff;
  color: $primary-color;
  border-radius: $border-radius-md;
  font-size: $font-size-sm;
}

.quick-tag:active {
  background-color: #bae7ff;
}

/* 输入框 */
.chat-input {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md;
  background-color: #ffffff;
  border-top: 2rpx solid #f0f0f0;
}

.input {
  flex: 1;
  height: 72rpx;
  padding: 0 $spacing-md;
  background-color: #f5f5f5;
  border-radius: $border-radius-md;
  font-size: $font-size-md;
  border: 2rpx solid transparent;
}

.input:focus {
  background-color: #ffffff;
  border-color: $primary-color;
}

.send-btn {
  height: 72rpx;
  padding: 0 $spacing-lg;
  background-color: $primary-color;
  color: #ffffff;
  border: none;
  border-radius: $border-radius-md;
  font-size: $font-size-md;
  font-weight: bold;
}

.send-btn:not(:disabled):active {
  background-color: #337ecc;
}

.send-btn:disabled {
  background-color: #cccccc;
  color: #999999;
}
</style>
