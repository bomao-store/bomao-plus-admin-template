<template>
  <div>
    <!-- 全局右键菜单 -->
    <ele-dropdown
      ref="ctxMenuRef"
      :items="[
        { title: '菜单一', command: 'menu1' },
        { title: '菜单2', command: 'menu2' }
      ]"
      trigger="click"
      @command="onCtxMenuClick"
      @visible-change="(v) => (visible = v)"
    >
      <div ref="ctxTriggerRef" :style="ctxTriggerStyle"></div>
    </ele-dropdown>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { useEventListener } from '@vueuse/core';

  const ctxMenuRef = ref(null);

  const ctxTriggerRef = ref(null);

  const ctxTriggerStyle = reactive({
    position: 'fixed',
    top: 0,
    left: 0
  });

  const visible = ref(false);

  useEventListener(document, 'contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    ctxTriggerStyle.top = e.clientY + 'px';
    ctxTriggerStyle.left = e.clientX + 'px';
    if (!visible.value) {
      ctxTriggerRef.value?.click?.();
    } else {
      ctxMenuRef.value?.dropdownRef?.popperRef?.updatePopper?.();
    }
  });

  const onCtxMenuClick = (command) => {
    console.log(command);
  };

  //......省略其它代码
</script>
