<template>
  <div style="padding: 12px">
    <ele-data-table row-key="userId" :columns="columns" :data="data">
      <template #expand="{ row }">
        <div style="padding: 12px 26px">
          <div>
            <span>手机号码：</span>
            <span>{{ row.phone }}</span>
          </div>
          <div style="margin-top: 12px">
            <span>所属机构：</span>
            <span>{{ row.organizationName }}</span>
          </div>
        </div>
      </template>
    </ele-data-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { listUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      type: 'expand',
      columnKey: 'expand',
      width: 48,
      align: 'center',
      slot: 'expand'
    },
    {
      prop: 'username',
      label: '用户账号'
    },
    {
      prop: 'nickname',
      label: '用户名'
    }
  ]);

  const data = ref([]);

  listUsers().then((list) => {
    data.value = list;
  });
</script>
