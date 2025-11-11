<template>
  <div id="app">
    <el-container>
      <el-header>
        <nav-bar />
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
    
    <!-- 全局AI客服 -->
    <chat-bot />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import ChatBot from './components/ChatBot.vue'
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.el-header {
  background-color: #409eff;
  color: white;
  padding: 0;
}

.el-main {
  padding: 20px;
}
</style>