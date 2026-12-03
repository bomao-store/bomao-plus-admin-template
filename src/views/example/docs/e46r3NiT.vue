<template>
  <DocLayout hash="e46r3NiT">
    <ele-page flex-table>
      <ele-card>搜索栏</ele-card>
      <ele-card flex-table>
        <ele-pro-table
          virtual
          row-key="userId"
          :columns="columns"
          :datasource="datasource"
        />
      </ele-card>
    </ele-page>
  </DocLayout>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import DocLayout from './common/doc-layout.vue';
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
