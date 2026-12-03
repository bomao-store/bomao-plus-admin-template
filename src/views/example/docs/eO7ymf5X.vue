<template>
  <div style="padding: 12px">
    <div style="max-width: 480px">
      <!-- 单行省略 -->
      <ele-ellipsis :tooltip="true">
        文本省略组件 `ele-ellipsis` 支持单行和多行省略,
        当鼠标移入时会提示全部内容, 且支持使用 Tooltip 组件进行提示.
      </ele-ellipsis>
      <!-- 多行省略 -->
      <ele-ellipsis :max-line="3" :tooltip="true" style="margin-top: 20px">
        文本省略组件 `ele-ellipsis` 支持单行和多行省略,
        当鼠标移入时会提示全部内容, 且支持使用 Tooltip 组件进行提示,
        并且支持设置 Tooltip 组件的其它属性, 如提示位置和主题等,
        还可以单独设置提示的内容与展示的内容完全不一样,
        默认会获取展示的文本内容为提示内容.
      </ele-ellipsis>
    </div>
  </div>
</template>
