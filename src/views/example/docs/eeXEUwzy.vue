<template>
  <div style="padding: 12px">
    <ele-data-table row-key="userId" :columns="columns" :data="data">
      <!-- 状态列 -->
      <template #status="{ row }">
        <el-switch
          :model-value="row.status === 0"
          @change="(checked) => editStatus(checked, row)"
        />
      </template>
      <!-- 操作列 -->
      <template #action="{ row }">
        <el-link type="primary" underline="never" @click="openEdit(row)"
          >修改</el-link
        >
        <el-divider direction="vertical" />
        <el-link type="danger" underline="never" @click="remove(row)"
          >删除</el-link
        >
      </template>
      <!-- 用户名列自定义表头 -->
      <template #nicknameHeader="{ column }">
        <div style="display: flex; align-items: center">
          <div style="flex: 1; overflow: hidden; text-overflow: ellipsis">
            {{ column.label }}
          </div>
          <div @click.stop="">
            <ele-popover :width="200" trigger="click">
              <template #reference>
                <ele-text type="placeholder" :icon="SearchOutlined" />
              </template>
              <div style="margin-bottom: 12px">
                <el-input v-model="nickname" />
              </div>
            </ele-popover>
          </div>
        </div>
      </template>
    </ele-data-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { SearchOutlined } from '@/components/icons';
  import { listUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      prop: 'nickname',
      label: '用户名',
      headerSlot: 'nicknameHeader'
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

  const nickname = ref('');

  const data = ref([]);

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

  listUsers().then((list) => {
    data.value = list;
  });
</script>
