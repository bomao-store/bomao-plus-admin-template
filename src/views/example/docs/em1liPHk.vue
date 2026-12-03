<template>
  <div style="background: var(--el-bg-color-page); padding: 12px">
    <ele-card
      collapsable="header"
      :header-style="{ cursor: 'pointer' }"
      :body-style="{ padding: 0 }"
      header="Card title"
    >
      <div style="padding: 20px">
        <div>Card content</div>
        <div>Card content</div>
        <div>Card content</div>
      </div>
      <template #collapseIcon="{ collapse }">
        <el-icon>
          <CaretBottom v-if="collapse" />
          <CaretTop v-else />
        </el-icon>
      </template>
    </ele-card>
  </div>
</template>

<script setup>
  import { CaretTop, CaretBottom } from '@element-plus/icons-vue';
</script>
