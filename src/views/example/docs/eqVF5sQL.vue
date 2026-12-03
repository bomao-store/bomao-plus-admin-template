<template>
  <pro-crud
    :fields="fields"
    :list-api="listApi"
    :delete-api="deleteApi"
    :add-api="addApi"
    :edit-api="editApi"
    :tree-list-api="treeListApi"
    :listConfig="{
      tableProps: {
        rowKey: 'userId',
        style: { paddingBottom: '16px' }
      }
    }"
    :pageConfig="{
      tableFilterField: 'organizationId',
      sideConfig: {
        treeProps: {
          nodeKey: 'organizationId',
          props: { label: 'organizationName' }
        }
      },
      splitPanelProps: { bodyStyle: { padding: '16px 16px 0 16px' } }
    }"
  />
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
  import { listOrganizationsTree } from '@/api/system/organization';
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
    }
  ]);

  /** 表格数据接口 */
  const listApi = ({ pages, where, orders }) => {
    // 表格数据接口方法同 EleProTable 的 datasource 属性一致
    return pageUsers({ ...where, ...orders, ...pages });
  };

  /** 删除数据接口 */
  const deleteApi = (dataKeys, data) => {
    console.log(dataKeys, data);
    // data 是要删除的数据
    // dataKeys 是要删除的数据的 rowKey 数组
    return removeUsers(dataKeys);
  };

  /** 添加数据接口 */
  const addApi = (data) => {
    console.log(data);
    // data 是添加表单提交的数据
    return addUser(data);
  };

  /** 修改数据接口 */
  const editApi = (data) => {
    console.log(data);
    // data 是修改表单提交的数据
    return updateUser(data);
  };

  /** 侧栏树组件数据接口 */
  const treeListApi = () => {
    return listOrganizationsTree();
  };
</script>
