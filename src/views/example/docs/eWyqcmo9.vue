<template>
  <div style="padding: 12px">
    <user-select
      multiple
      clearable
      v-model="userIds"
      :cache-data="cacheData"
      placeholder="请选择用户"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div style="margin-bottom: 16px">{{ userIds }}</div>
    <el-button @click="handelSet">回显数据</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import UserSelect from '@/components/UserSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userIds = ref();

  const cacheData = ref([]);

  const handelSet = () => {
    cacheData.value = [
      { userId: 40, nickname: '管理员' },
      { userId: 41, nickname: '用户一' }
    ];
    userIds.value = [40, 41];
  };
</script>
