<template>
  <div style="padding: 12px">
    <el-button @click="showDepartmentSelect = true">打开选择器</el-button>
    <department-select
      multiple
      view-type="picker"
      v-model:visible="showDepartmentSelect"
      v-model="departmentIds"
      @select="handleSelect"
      :before-confirm="beforeConfirm"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import DepartmentSelect from '@/components/DepartmentSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const showDepartmentSelect = ref(false);

  const departmentIds = ref();

  const handleSelect = (data) => {
    console.log(data);
    EleMessage.success(`选中了 ${data?.length} 条数据已打印在控制台`);
  };

  /** beforeConfirm 为确定按钮点击钩子, 可以 return false 阻止确定 */
  const beforeConfirm = (data) => {
    if (!data?.length) {
      EleMessage.error('请至少选择一个部门');
      return false;
    }
  };
</script>
