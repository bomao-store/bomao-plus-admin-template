<template>
  <pro-crud
    :fields="fields"
    :list-api="listApi"
    :delete-api="deleteApi"
    :add-api="addApi"
    :edit-api="editApi"
    :listConfig="{ tableProps: { rowKey: 'userId' } }"
    :pageConfig="{ pageProps: { multiCard: false } }"
  >
    <template #roles="{ row }">
      <el-tag
        v-for="item in row.roles"
        :key="item.roleId"
        size="small"
        :disable-transitions="true"
      >
        {{ item.roleName }}
      </el-tag>
    </template>
  </pro-crud>
</template>

<script setup>
  import { ref } from 'vue';
  import ProCrud from '@/components/ProCrud/index.vue';
  import {
    pageUsers,
    removeUsers,
    addUser,
    updateUser
  } from '@/api/system/user';
  import { listRoles } from '@/api/system/role';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 字段数据 */
  const fields = ref([
    {
      prop: 'username',
      label: '用户账号',
      columnProps: { sortable: 'custom' },
      addItemProps: { required: true },
      editItemProps: { required: true }
    },
    {
      prop: 'nickname',
      label: '用户名',
      columnProps: { sortable: 'custom' },
      addItemProps: { required: true },
      editItemProps: { required: true }
    },
    {
      prop: 'roles',
      label: '角色',
      hideInSearch: true,
      columnProps: { slot: 'roles' },
      addItemProps: {
        required: true,
        prop: 'roleIds',
        type: 'multipleSelect',
        props: {
          options: async () => {
            const data = await listRoles();
            return data.map((d) => ({ label: d.roleName, value: d.roleId }));
          }
        }
      },
      editItemProps: {
        required: true,
        prop: 'roleIds',
        type: 'multipleSelect',
        props: {
          options: async () => {
            const data = await listRoles();
            return data.map((d) => ({ label: d.roleName, value: d.roleId }));
          }
        }
      }
    }
  ]);

  /** 表格数据接口 */
  const listApi = ({ pages, where, orders }) => {
    return pageUsers({ ...where, ...orders, ...pages });
  };

  /** 删除数据接口 */
  const deleteApi = (dataKeys) => {
    return removeUsers(dataKeys);
  };

  /** 添加数据接口 */
  const addApi = (data) => {
    return addUser(data);
  };

  /** 修改数据接口 */
  const editApi = (data) => {
    return updateUser(data);
  };
</script>
