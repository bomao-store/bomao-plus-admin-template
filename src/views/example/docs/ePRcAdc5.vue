<template>
  <div style="padding: 12px">
    <!-- 还可通过 iconProps 属性设置样式取消默认的宽高 -->
    <ele-copyable
      :icon="myIcon"
      :icon-props="{
        style: { width: 'auto', height: 'auto', fontStyle: 'normal' }
      }"
    >
      This is a copyable text.
    </ele-copyable>
  </div>
</template>

<script setup>
  import { h } from 'vue';
  // 例如使用自定义组件, 引入组件
  //import xxx from './xxx.vue';

  // 例如使用简单的文字
  const myIcon = h('span', {}, '我是文字');
  // 例如使用复杂的自定义组件, 如果需要监听事件或传递属性插槽等查看 h 语法
  //const myIcon = h(xxx, {});  // 如果开启了 jsx 也可使用 jsx 语法

  // 如果要修改复制成功后的图标也是一样的操作使用 copiedIcon 和 copiedIconProps 属性
</script>
