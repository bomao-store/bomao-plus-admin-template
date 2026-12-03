<template>
  <div style="padding: 60px 0 0 60px">
    <ele-popover :offset="5" :width="180" trigger="click" title="Click title">
      <template #reference>
        <el-button>Click me</el-button>
      </template>
      <div>This is content.</div>
      <div>This is content.</div>
    </ele-popover>
  </div>
</template>
