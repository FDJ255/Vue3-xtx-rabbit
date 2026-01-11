<script setup lang="ts">
import { useRouter } from 'vue-router'
defineOptions({
  name: 'NotFoundIndex',
})
const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="not-found-content">
      <h1>404</h1>
      <h2>页面不存在</h2>
      <p>抱歉，您访问的页面不存在或已被移除</p>
      <el-button type="primary" @click="router.push('/')">返回首页</el-button>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
}

.not-found-content {
  text-align: center;
}

.not-found-content h1 {
  font-size: 120px;
  margin: 0;
  color: #409eff;
  line-height: 1;
}

.not-found-content h2 {
  font-size: 30px;
  margin: 20px 0;
  color: #333;
}

.not-found-content p {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
}
</style>
