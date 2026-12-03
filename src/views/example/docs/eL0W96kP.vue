<template>
  <div style="padding: 16px 16px 0 16px">
    <ele-pro-table row-key="userId" :columns="columns" :datasource="datasource">
      <template #sex="{ row }">
        <dict-data code="sex" :model-value="row.sex" type="text" />
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格列配置
  const columns = ref([
    {
      prop: 'username',
      label: '用户账号'
    },
    {
      prop: 'sex',
      label: '性别',
      slot: 'sex'
    }
  ]);

  // 表格数据源
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };
</script>
