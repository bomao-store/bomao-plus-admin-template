<template>
  <div style="padding: 12px; display: flex; align-items: center; gap: 20px">
    <ele-dot text="运行中" />
    <ele-dot type="danger" text="启动异常" :ripple="false" />
    <ele-dot type="info" text="已销毁" size="12px" />
  </div>
</template>
