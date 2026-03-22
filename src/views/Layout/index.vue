<script setup>
  import CenterBox from '@/views/Layout/components/CenterBox.vue'
  import Nav from '@/views/Layout/components/Nav.vue'
</script>

<template>
  <div class="page">
    <Nav></Nav>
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
}


</style>