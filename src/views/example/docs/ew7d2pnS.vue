<template>
  <div style="padding: 12px">
    <ele-text type="placeholder" :icon="PartlyCloudy"
      >今日多云转阴, 出门记得穿外套哦~</ele-text
    >
    <ele-text
      type="placeholder"
      :icon="Warning"
      :icon-props="{ size: 20, style: { verticalAlign: '-2px' } }"
      :icon-style="{ transform: 'scale(1.02)' }"
    />
    <div style="display: flex; align-items: center">
      <div>周同比上升12%</div>
      <ele-text type="danger" :icon="CaretTop" />
      <div>日同比下降11%</div>
      <ele-text type="success" :icon="CaretBottom" />
    </div>
  </div>
</template>

<script setup>
  import {
    PartlyCloudy,
    Warning,
    CaretTop,
    CaretBottom
  } from '@element-plus/icons-vue';
</script>
