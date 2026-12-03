<!-- 例如修改默认每页数量、布局, 修改样式靠右显示, autoAmend 是自动修正页码 -->
<template>
  <div style="padding: 12px">
    <ele-pro-table
      :pagination="{
        pageSize: 6,
        pageSizes: [6, 12, 24, 48],
        layout: 'total, prev, pager, next, sizes',
        style: { margin: '0 0 0 auto' },
        autoAmend: false
      }"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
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
