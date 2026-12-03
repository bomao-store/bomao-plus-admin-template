<template>
  <div style="padding: 12px">
    <user-select
      popper-type="popper"
      :popper-width="1030"
      :popper-height="580"
      multiple
      clearable
      v-model="userIds"
      placeholder="请选择用户"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div>{{ userIds }}</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import UserSelect from '@/components/UserSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userIds = ref();
</script>
