<template>
  <div style="padding: 12px">
    <ele-edit-tag
      v-model="tags"
      type="info"
      :validator="validator"
      :tooltip-props="{ effect: 'danger' }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const tags = ref(['标签一', '标签二', '标签三']);

  /* 限制不能重复添加 */
  const validator = (tag) => {
    return new Promise((resolve, reject) => {
      if (tags.value.includes(tag)) {
        reject(new Error(tag + '已经存在'));
        return;
      }
      resolve();
    });
  };
</script>
