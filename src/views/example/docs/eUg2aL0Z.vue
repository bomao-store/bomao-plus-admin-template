<template>
  <div style="padding: 12px">
    <ele-pro-table row-key="userId" :columns="columns" :datasource="datasource">
      <template #footer>
        <div>我是左侧</div>
        <div style="order: 3">我是右侧</div>
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };
</script>
