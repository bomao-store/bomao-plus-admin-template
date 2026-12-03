<template>
  <DocLayout hash="e8Y1vIHo">
    <div
      style="
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto;
        padding: 12px;
      "
    >
      <div>
        <div>其它内容</div>
        <div>其它内容</div>
        <div>其它内容</div>
      </div>
      <ele-pro-table
        virtual
        row-key="userId"
        :columns="columns"
        :datasource="datasource"
        style="flex: 1; display: flex; flex-direction: column; overflow: auto"
        :table-style="{ flex: 1, height: '100%', overflow: 'hidden' }"
      />
      <div>
        <div>其它内容</div>
        <div>其它内容</div>
        <div>其它内容</div>
      </div>
    </div>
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
