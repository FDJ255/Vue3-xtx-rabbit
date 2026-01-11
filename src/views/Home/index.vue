<script setup lang="ts">
import HomeCategory from './components/HomeCategory.vue'
import HomeBanner from './components/HomeBanner.vue'
import HomeHot from './components/HomeHot.vue'
import HomeProduct from './components/HomeProduct.vue'
import HomeNew from './components/HomeNew.vue'
defineOptions({
  name: 'HomeIndex',
})
</script>

<template>
  <div class="container">
    <!-- 侧边导航栏 -->
    <HomeCategory />

    <!-- 轮播图 -->
    <HomeBanner />
  </div>

  <HomeNew />
  <HomeHot />
  <HomeProduct />
</template>
