<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :tools="['reload', 'print', 'maximized']"
    >
      <!-- 用户账号列正常使用的插槽 -->
      <template #username="{ row }">
        <router-link :to="'/system/user/details/' + row.userId">
          <el-link type="primary">{{ row.username }}</el-link>
        </router-link>
      </template>
      <!-- 用户账号列打印时使用的插槽 -->
      <template #usernamePrint="{ row }">
        <span style="color: red; background: yellow">{{ row.username }}</span>
      </template>
      <!-- 用户名列打印时使用的插槽 -->
      <template #nicknamePrint="{ row }">
        <div style="background: yellow">
          <span style="color: red">^_^</span>
          <span>{{ row.nickname }}</span>
        </div>
      </template>
      <!-- 用户名列表头打印时使用的插槽 -->
      <template #nicknameHeaderPrint>
        <div style="color: red">
          <span>^_^</span>
          <span>用户名</span>
          <span>^_^</span>
        </div>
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
      prop: 'username',
      slot: 'username',
      // 使用 printSlot 设置打印时使用的插槽名称, v1.2.0新增
      printSlot: 'usernamePrint'
    },
    {
      label: '用户名',
      prop: 'nickname',
      printSlot: 'nicknamePrint',
      // 使用 printHeaderSlot 设置打印时表头使用的插槽名称, v1.2.1新增
      printHeaderSlot: 'nicknameHeaderPrint'
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };
</script>
