<script setup>
  import CenterBox from '@/views/Layout/components/CenterBox.vue'
  import Nav from '@/views/Layout/components/Nav.vue'
  import { ref } from 'vue'
  import Overlay from '@/views/Layout/components/Overlay.vue'
  import Logo from '@/views/Layout/components/Logo.vue'
  const showNav = ref(false)

  // 打开
  const openNav = () => {
    showNav.value = true
  }

  // 关闭
  const closeNav = () => {
    showNav.value = false
  }


</script>

<template>
  <div class="page">
    <Nav 
      @mouseenter="openNav"
      @mouseleave="closeNav">
    </Nav>
    <Overlay :show="showNav" />
    <div class="header">
      <Logo />
    </div>
    <div class="content">
      <CenterBox/>
    </div>

  </div>
</template>

<style scoped>

/* 整体背景 */
.page {
  margin: 0;
  height: 100vh;
  background: linear-gradient(to bottom, #284e3b 0%, #1a1c22 300px, #1a1c22 100%);
  display: flex;
  /* justify-content: center;
  align-items: center; */
}

.content{
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 100px;
}

.header{
  position: absolute;
  display: flex;
  justify-content: flex-start;  /* 内容从左侧开始 */
  width: 1418px;
  height: 100px;
  margin-left: 110px;
  background: rgba(255, 255, 255, 0.1);
}




</style>