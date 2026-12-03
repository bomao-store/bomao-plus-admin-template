<!-- 分两个表格还要给两个表格设置相同宽度和列宽, 否则列会对不齐 -->
<!-- 为了方便建议封装成一个组件, 这里新建一个 `sticky-table.vue` -->
<template>
  <div>
    <!-- 表头 -->
    <div
      ref="headerRef"
      style="position: sticky; top: 0; z-index: 99; overflow: hidden"
    >
      <ele-table :class="tableClass" :style="tableStyle">
        <colgroup>
          <slot name="colgroup"></slot>
        </colgroup>
        <thead>
          <slot name="thead"></slot>
        </thead>
      </ele-table>
    </div>
    <!-- 主体 -->
    <div style="overflow-x: auto" @scroll="onScroll">
      <ele-table :class="tableClass" :style="tableStyle">
        <colgroup>
          <slot name="colgroup"></slot>
        </colgroup>
        <tbody>
          <slot name="tbody"></slot>
        </tbody>
      </ele-table>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  defineProps({
    // 自定义表格样式
    tableStyle: Object,
    // 自定义表格类名
    tableClass: String
  });

  // 表头
  const headerRef = ref(null);

  /* 滚动事件, 同步滚动表头 */
  const onScroll = (e) => {
    const el = headerRef.value;
    const scrollLeft = e.currentTarget.scrollLeft;
    if (el.scrollLeft != scrollLeft) {
      el.scrollLeft = scrollLeft;
    }
  };
</script>
