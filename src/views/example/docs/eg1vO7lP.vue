<template>
  <div style="padding: 60px 0 0 60px">
    <ele-popover
      :width="180"
      trigger="hover"
      title="Hover title"
      content="This is content."
    >
      <template #reference>
        <el-button>Hover me</el-button>
      </template>
    </ele-popover>
    <ele-popover :width="180" trigger="click" title="Click title">
      <template #reference>
        <el-button>Click me</el-button>
      </template>
      <div>This is content.</div>
      <div>This is content.</div>
    </ele-popover>
  </div>
</template>
