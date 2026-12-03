<template>
  <div style="padding: 12px">
    <ele-edit-tag
      v-model="tags"
      :validator="validator"
      :before-remove="beforeRemove"
      :tooltip-props="{ effect: 'danger' }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const tags = ref(['标签一', '标签二', '标签三']);

  /* 添加的校验方法 */
  const validator = (tag) => {
    return new Promise((resolve, reject) => {
      if (tags.value.includes(tag)) {
        reject(new Error(tag + '已经存在'));
        return;
      }
      // 这里实际项目一般是请求接口做异步的验证
      setTimeout(() => {
        if (tag !== 'EleAdmin') {
          reject(new Error('只能输入EleAdmin'));
          return;
        }
        resolve();
      }, 1000);
    });
  };

  /* 移除的校验方法 */
  const beforeRemove = (tag) => {
    return new Promise((resolve, reject) => {
      if (tag === '标签二') {
        reject(new Error('标签二不能删除'));
        return;
      }
      resolve();
    });
  };
</script>
