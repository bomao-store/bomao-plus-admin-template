<!-- ElePage 和 EleCard 以及 EleSplitPanel 以及 EleTabs 等组件都已支持 -->
<template>
  <DocLayout hash="e1HXqEEh">
    <ele-page flex-table>
      <ele-card>搜索栏</ele-card>
      <ele-card flex-table :body-style="{ paddingBottom: 0 }">
        <ele-pro-table
          row-key="userId"
          :columns="columns"
          :datasource="datasource"
          :footer-style="{ paddingBottom: '20px' }"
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
