<!-- 这两个辅助类是使用 ::-webkit-scrollbar 和火狐的 scrollbar-width 实现的 -->
<template>
  <div style="padding: 12px">
    <!-- 隐藏滚动条, 可用鼠标滚轮滚动 -->
    <div class="ele-scrollbar-hide" style="height: 68px; overflow: auto">
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
    </div>
    <!-- 鼠标移入才显示滚动条 -->
    <div
      class="ele-scrollbar-hover"
      style="height: 68px; overflow: auto; margin-top: 20px"
    >
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
      <div>Text</div>
    </div>
  </div>
</template>
