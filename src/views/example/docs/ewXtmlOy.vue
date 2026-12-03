<template>
  <div style="padding: 12px">
    <department-select
      multiple
      clearable
      v-model="departmentIds"
      :cache-data="cacheData"
      placeholder="请选择部门"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div style="margin-bottom: 16px">{{ departmentIds }}</div>
    <el-button @click="handelSet">回显数据</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import DepartmentSelect from '@/components/DepartmentSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const departmentIds = ref();

  const cacheData = ref([]);

  const handelSet = () => {
    cacheData.value = [
      { roleId: 34, roleName: '研发二组' },
      { roleId: 37, roleName: '测试部' }
    ];
    departmentIds.value = [34, 37];
  };
</script>
