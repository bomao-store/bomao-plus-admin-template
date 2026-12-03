<template>
  <div style="padding: 16px">
    <ele-split-panel
      space="0px"
      size="160px"
      allow-collapse
      :custom-style="{
        background: '#E3E2F5',
        overflow: 'hidden',
        border: 'none'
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
