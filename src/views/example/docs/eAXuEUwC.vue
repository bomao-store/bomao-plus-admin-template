<template>
  <div style="padding: 12px">
    <ele-steps
      :active="active"
      finish-status="success"
      :items="[{ title: '第一步' }, { title: '第二步' }, { title: '第三步' }]"
    >
      <template #description="{ item }">
        <span style="color: red">{{ item.title }}的描述</span>
      </template>
    </ele-steps>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref(0);
</script>
