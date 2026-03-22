<script>

</script>

<template>
  <div class="center-box">
  <!-- START按钮 -->
  <div class="start-btn">UNLOCK WORDS</div>

  <!-- 卡片 -->
  <div class="card">
    <div class="card-top"></div>
    <div class="card-bottom"></div>
  </div>
</div>
</template>

<style>
  /* 中间容器 */
  .center-box {
    position: relative;
  }

  .start-btn {
    position: absolute;
    top: -40px;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px 10px;
    white-space: nowrap;
    border: 2px solid #ffe9a8;
    border-radius: 12px;

    color: #eaeaea;
    font-size: 32px;
    letter-spacing: 4px;

    /* 🔥 呼吸动画 */
    animation: glow 0.1s infinite alternate;

    /* 🔥 内 + 外 发光 */
    box-shadow:
      /* 外发光 */
      0 0 6px #f5b800,
      0 0 12px #ffcc00,

      /* 内发光（关键） */
      inset 0 0 6px #f5b800,
      inset 0 0 12px #ffcc00;

    /* 🔥 文字发光 */ 
    text-shadow:
    0 0 5px #eaeaea, 
    0 0 10px #eaeaea;

    
  }
  @keyframes glow {
    from {
      box-shadow:
        0 0 3px #f5b800,
        0 0 6px #ffcc00,
        inset 0 0 3px #f5b800,
        inset 0 0 6px #ffcc00;
    }
    to {
      box-shadow:
        0 0 6px #f5b800,
        0 0 12px #ffcc00,
        inset 0 0 6px #f5b800,
        inset 0 0 12px #ffcc00;
    }
  }
  /* 卡片整体 */
  .card {
    width: 380px;
    height: 500px;
    border-radius: 12px;
    overflow: hidden;
    background-color: #3f5f4f;
  }

  /* 上半部分 */
  .card-top {
    height: 40%;
    background-color: #4e6f5f;
  }

  /* 下半部分 */
  .card-bottom {
    height: 60%;
    background-color: #3a574a;
  }
</style>