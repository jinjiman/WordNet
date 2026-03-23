<script setup>
  import { defineProps } from 'vue'

  // props 控制显示/隐藏
  const props = defineProps({
    show: {
      type: Boolean,
      default: false
    }
  })
</script>

<template>
  <transition name="overlay-fade">
    <div v-if="props.show" class="overlay"></div>
  </transition>
</template>

<style>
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
  }
</style>