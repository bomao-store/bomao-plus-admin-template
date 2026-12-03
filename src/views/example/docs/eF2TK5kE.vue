<template>
  <div style="padding: 12px">
    <ele-segmented
      v-model="active"
      :items="items"
      style="--ele-segmented-height: 68px"
    >
      <template #label="{ item }">
        <div
          style="
            line-height: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
          "
        >
          <el-avatar :src="item.avatar" :size="32" />
          <div style="margin-top: 6px">{{ item.label }}</div>
        </div>
      </template>
    </ele-segmented>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref(1);

  const items = ref([
    {
      label: 'Daily',
      value: 1,
      avatar:
        'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg'
    },
    {
      label: 'Weekly',
      value: 2,
      avatar:
        'https://cdn.eleadmin.com/20200609/b6a811873e704db49db994053a5019b2.jpg'
    },
    {
      label: 'Monthly',
      value: 3,
      avatar:
        'https://cdn.eleadmin.com/20200609/f6bc05af944a4f738b54128717952107.jpg'
    }
  ]);
</script>
