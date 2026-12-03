<template>
  <DocLayout hash="emXC9FYB">
    <ele-page flex-table>
      <ele-card>其它内容其它内容其它内容</ele-card>
      <ele-card flex-table :body-style="{ padding: '0px 16px' }">
        <ele-tabs
          flex-table
          v-model="active"
          :items="[
            { name: 'user', label: '用户管理', style: { paddingTop: '8px' } },
            { name: 'role', label: '角色管理', style: { paddingTop: '8px' } }
          ]"
          style="flex-direction: column-reverse"
        >
          <template #user>
            <ele-pro-table
              row-key="userId"
              :columns="columns"
              :datasource="datasource"
              :footer-style="{ paddingBottom: '12px' }"
            />
          </template>
          <template #role>
            <ele-pro-table
              row-key="roleId"
              :columns="columns2"
              :datasource="datasource2"
              :footer-style="{ paddingBottom: '12px' }"
            />
          </template>
        </ele-tabs>
      </ele-card>
    </ele-page>
  </DocLayout>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { pageRoles } from '@/api/system/role';
  import DocLayout from './common/doc-layout.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    { label: '用户账号', prop: 'username' },
    { label: '用户名', prop: 'nickname' }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const columns2 = ref([
    { prop: 'roleName', label: '角色名称' },
    { prop: 'roleCode', label: '角色标识' }
  ]);

  const datasource2 = ({ pages }) => {
    return pageRoles({ ...pages });
  };

  const active = ref('user');
</script>
