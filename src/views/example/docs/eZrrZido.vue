<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    >
      <template #toolbar>
        <el-button type="primary" @click="openEdit()">添加</el-button>
      </template>
      <template #action="{ row }">
        <el-link type="primary" underline="never" @click="openEdit(row)"
          >修改</el-link
        >
        <el-link type="danger" underline="never" @click="remove(row)">
          删除</el-link
        >
      </template>
    </ele-pro-table>
    <!-- 编辑弹窗 -->
    <user-edit v-model="showEdit" :data="current" @done="onEditDone" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { uuid } from 'ele-admin-plus';
  import UserEdit from './eZrrZido/user-edit.vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const tableRef = ref(null);

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    },
    {
      label: '操作',
      columnKey: 'action',
      slot: 'action'
    }
  ]);

  // 当前编辑数据
  const current = ref(null);

  // 是否显示编辑弹窗
  const showEdit = ref(false);

  /* 表格数据源 */
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  /* 打开编辑弹窗 */
  const openEdit = (row) => {
    current.value = row ?? null; // 表格的行数据赋值给 current
    showEdit.value = true;
  };

  /* 编辑完成事件 */
  const onEditDone = (form) => {
    // 编辑弹窗编辑完成后 done 事件回传表单数据, 然后赋值给 current 即可修改表格的行数据
    if (current.value && form.userId) {
      Object.assign(current.value, form);
    } else {
      // 可以使用 getData 和 setData 操作当前页数据(不推荐)
      const data = tableRef.value?.getData?.() ?? [];
      tableRef.value?.setData?.([...data, { ...form, userId: uuid() }]);
    }
  };

  /* 删除单个 */
  const remove = (row) => {
    const data = tableRef.value?.getData?.() ?? [];
    tableRef.value?.setData?.(data.filter((d) => d !== row));
  };
</script>
