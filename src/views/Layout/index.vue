<script setup>
  import CenterBox from '@/views/Layout/components/CenterBox.vue'
  import Nav from '@/views/Layout/components/Nav.vue'
  import { ref } from 'vue'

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
    <transition name="overlay-fade">
      <div v-if="showNav" class="overlay"></div>
    </transition>    
    <div class="header">
        <div class="logo"></div>
        {{showNav}}{{showNav}}{{showNav}}{{showNav}}{{showNav}}{{showNav}}{{showNav}}
    </div>
    <div class="content">
      <CenterBox/>
      <!-- <CenterBox/> -->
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

/* 进入 + 离开 的过渡过程 */
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: all 0.3s ease;

}

/* 初始状态（进入前 / 离开后） */
.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
  backdrop-filter: blur(0px);
  background: rgba(0, 0, 0, 0);
}


.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  backdrop-filter: blur(15px);
  /* background: rgba(0, 0, 0, 0.3); */
}

.header{
  position: absolute;
  width: 1418px;
  height: 100px;
  margin-left: 110px;
  background: rgba(255, 255, 255, 0.1);
}

.logo{
  width: 150px;
  height: 100px;
  background-color: #62cb44;
}
</style>