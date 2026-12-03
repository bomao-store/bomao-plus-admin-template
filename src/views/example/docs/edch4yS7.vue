<template>
  <div style="padding: 60px 0 0 60px">
    <ele-tooltip
      content="EleAdminPlus"
      :popperOptions="{
        modifiers: [{ name: 'offset', options: { offset: [-10, 5] } }]
      }"
      placement="bottom-start"
    >
      <el-button style="padding: 0 4px">A</el-button>
    </ele-tooltip>
    <ele-tooltip content="未调整的" placement="bottom-start">
      <el-button style="padding: 0 4px; margin-left: 40px">B</el-button>
    </ele-tooltip>
  </div>
</template>
