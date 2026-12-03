<template>
  <DocLayout hash="edMzUxva">
    <ele-page flex-table :multi-card="false">
      <ele-card
        flex-table
        :body-style="{ padding: '0 0 0 16px', overflow: 'hidden' }"
      >
        <ele-split-panel
          flex-table
          size="266px"
          allow-collapse
          :custom-style="{ borderWidth: '0 1px 0 0', padding: '16px 0' }"
          :body-style="{ padding: '16px 16px 0 0', overflow: 'hidden' }"
          :style="{ height: '100%', overflow: 'visible' }"
        >
          <div>侧边内容</div>
          <template #body>
            <div style="padding: 16px">搜索栏</div>
            <ele-pro-table
              row-key="userId"
              :columns="columns"
              :datasource="datasource"
              :footer-style="{ paddingBottom: '16px' }"
            />
          </template>
        </ele-split-panel>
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
