<!-- 如果是垂直方向就是 height: '100%' -->
<template>
  <div style="padding: 16px">
    <ele-split-panel
      space="0px"
      size="50%"
      allow-collapse
      :custom-style="{
        background: '#E3E2F5',
        overflow: 'hidden',
        border: 'none',
        width: '100%'
      }"
      :body-style="{ background: '#CBF3FE', overflow: 'hidden' }"
      style="height: 360px"
    >
      <div>边栏</div>
      <template #body>
        <div>内容</div>
      </template>
    </ele-split-panel>
  </div>
</template>
<!-- 当 space 不为 0 时要注意减去它，例如设置了space="16px" , 尺寸就要为 width: 'calc(100% - 16px)' -->
<!-- 如果是垂直方向就是 height: 'calc(100% - 16px)' -->
