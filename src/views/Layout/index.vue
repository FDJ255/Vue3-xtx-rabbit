<script setup lang="ts">
import LayoutFooter from './components/LayoutFooter.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutNav from './components/LayoutNav.vue';
import LayoutFixed from './components/LayoutFixed.vue';

defineOptions({
  name:'LayoutIndex'
})

</script>
<template>
  <div>
    <!-- 顶部滑动栏 -->
    <LayoutFixed/>

    <!-- 顶部导航栏 -->
    <LayoutHeader/>

    <!-- 分类栏 -->
    <LayoutNav/>

    <!-- 二级路由出口 -->
    <router-view></router-view>

    <!-- 底部信息栏 -->
    <LayoutFooter/>

  </div>
</template>
<style scoped lang="scss"></style>
