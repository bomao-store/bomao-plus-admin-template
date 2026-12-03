<template>
  <div style="padding: 12px">
    <el-button @click="showRoleSelect = true">打开选择器</el-button>
    <role-select
      multiple
      view-type="picker"
      v-model:visible="showRoleSelect"
      v-model="roleIds"
      @select="handleSelect"
      :before-confirm="beforeConfirm"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import RoleSelect from '@/components/RoleSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const showRoleSelect = ref(false);

  const roleIds = ref();

  const handleSelect = (data) => {
    console.log(data);
    EleMessage.success(`选中了 ${data?.length} 条数据已打印在控制台`);
  };

  /** beforeConfirm 为确定按钮点击钩子, 可以 return false 阻止确定 */
  const beforeConfirm = (data) => {
    if (!data?.length) {
      EleMessage.error('请至少选择一个角色');
      return false;
    }
  };
</script>
