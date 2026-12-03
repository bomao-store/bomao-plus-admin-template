<template>
  <div style="padding: 12px">
    <div style="max-width: 180px">
      <ele-ellipsis :tooltip="false"
        >文本省略组件支持单行和多行省略</ele-ellipsis
      >
      <ele-ellipsis :tooltip="{ original: true }" style="margin-top: 20px"
        >文本省略组件支持单行和多行省略</ele-ellipsis
      >
    </div>
  </div>
</template>
