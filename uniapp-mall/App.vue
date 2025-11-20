<script>
export default {
  onLaunch: function() {
    console.log('商城应用启动')
    // 初始化应用配置
    this.initApp()
  },
  onShow: function() {
    console.log('商城应用显示')
  },
  onHide: function() {
    console.log('商城应用隐藏')
  },
  
  methods: {
    initApp() {
      // 检查网络状态
      uni.getNetworkType({
        success: (res) => {
          console.log('网络类型：', res.networkType)
        }
      })
      
      // 获取系统信息
      uni.getSystemInfo({
        success: (res) => {
          console.log('系统信息：', res)
          // 可以根据系统信息做一些适配
        }
      })
    }
  }
}
</script>

<style lang="scss">
/* 引入全局样式 */
@import './styles/variables.scss';

/* 全局基础样式 */
page {
  background-color: #fafafa;
  font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', SimSun, sans-serif;
  font-size: 28rpx;
  line-height: 1.5;
}

/* 全局重置样式 */
view, text, image, button, input, textarea {
  box-sizing: border-box;
}

/* 按钮重置 */
button {
  border: none;
  outline: none;
  background: none;
  padding: 0;
  margin: 0;
  font-size: inherit;
  line-height: inherit;
}

button::after {
  border: none;
}

/* 输入框重置 */
input, textarea {
  border: none;
  outline: none;
  background: none;
  padding: 0;
  margin: 0;
  font-size: inherit;
  line-height: inherit;
}

/* 图片默认样式 */
image {
  display: block;
}

/* 文本默认样式 */
text {
  display: block;
}

/* 通用工具类 */
.flex {
  display: flex;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.flex-column {
  display: flex;
  flex-direction: column;
}

.text-center {
  text-align: center;
}

.text-left {
  text-align: left;
}

.text-right {
  text-align: right;
}
</style>