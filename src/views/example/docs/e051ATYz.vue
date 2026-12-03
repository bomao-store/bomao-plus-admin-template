<template>
  <DocLayout hash="e051ATYz">
    <ele-page flex-table>
      <div>其它内容其它内容</div>
      <ele-pro-table
        row-key="userId"
        :columns="columns"
        :datasource="datasource"
        :footer-style="{ paddingBottom: '12px' }"
      />
      <div>其它内容其它内容</div>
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
