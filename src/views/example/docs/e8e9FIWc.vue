<template>
  <div style="padding: 12px">
    <ele-pro-table row-key="userId" :columns="columns" :datasource="datasource">
      <!-- 状态列, 做可编辑表格要加 v-if="$index != -1" 判断, v1.1.4版本开始不用加 -->
      <template #status="{ row, $index }">
        <el-switch
          v-if="$index != -1"
          :model-value="row.status === 0"
          @change="(checked) => editStatus(checked, row)"
        />
      </template>
      <!-- 操作列 -->
      <template #action="{ row }">
        <el-space>
          <el-link type="primary" underline="never" @click="openEdit(row)"
            >修改</el-link
          >
          <el-divider direction="vertical" style="margin: 0" />
          <el-popconfirm
            :width="190"
            title="确定要删除此用户吗？"
            placement="top-end"
            @confirm="remove(row)"
          >
            <template #reference>
              <el-link type="danger" underline="never">删除</el-link>
            </template>
          </el-popconfirm>
        </el-space>
      </template>
    </ele-pro-table>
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
      label: '状态',
      prop: 'status',
      slot: 'status'
    },
    {
      label: '操作',
      columnKey: 'action',
      slot: 'action'
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const openEdit = (row) => {
    console.log(row);
  };

  const remove = (row) => {
    console.log(row);
  };

  const editStatus = (checked, row) => {
    const status = checked ? 0 : 1;
    row.status = status;
  };
</script>
