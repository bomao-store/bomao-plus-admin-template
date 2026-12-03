<template>
  <div style="padding: 16px">
    <ele-avatar-group
      hover-open
      :data="data"
      :item-style="{ background: '#1677ff' }"
    >
      <template #item="{ item }">
        {{
          item.label.length > 2
            ? item.label.substring(item.label.length - 2)
            : item.label
        }}
      </template>
    </ele-avatar-group>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const data = ref([
    { label: '张敏' },
    { label: '赵宏' },
    { label: '孙玉婷' },
    { label: '王俊' },
    { label: '马浩宇' },
    { label: '赵子怡' }
  ]);
</script>
