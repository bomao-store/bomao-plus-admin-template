<template>
  <div style="padding: 12px">
    <role-select
      multiple
      clearable
      v-model="roleIds"
      :cache-data="cacheData"
      placeholder="请选择角色"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div style="margin-bottom: 16px">{{ roleIds }}</div>
    <el-button @click="handelSet">回显数据</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import RoleSelect from '@/components/RoleSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const roleIds = ref();

  const cacheData = ref([]);

  const handelSet = () => {
    cacheData.value = [
      { roleId: 10, roleName: '管理员' },
      { roleId: 11, roleName: '普通用户' }
    ];
    roleIds.value = [10, 11];
  };
</script>
