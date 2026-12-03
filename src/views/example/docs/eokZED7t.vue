<template>
  <div style="padding: 60px 0 0 60px">
    <ele-popover
      :width="180"
      trigger="click"
      title="Click title"
      :popperOptions="{
        modifiers: [{ name: 'offset', options: { offset: [-10, 5] } }]
      }"
      placement="bottom-start"
    >
      <template #reference>
        <el-button style="padding: 0 6px">A</el-button>
      </template>
      <div>This is content.</div>
      <div>This is content.</div>
    </ele-popover>
    <ele-popover
      :width="180"
      trigger="click"
      title="未调整的"
      placement="bottom-start"
    >
      <template #reference>
        <el-button style="padding: 0 6px; margin-left: 20px">B</el-button>
      </template>
      <div>This is content.</div>
      <div>This is content.</div>
    </ele-popover>
  </div>
</template>
