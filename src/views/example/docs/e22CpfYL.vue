<template>
  <div style="padding: 12px">
    <el-button @click="showUserSelect = true">打开选择器</el-button>
    <user-select
      multiple
      view-type="picker"
      v-model:visible="showUserSelect"
      @select="handleSelect"
      :popper-props="{ destroyOnClose: true }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import UserSelect from '@/components/UserSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const showUserSelect = ref(false);

  const handleSelect = (data) => {
    console.log('选中的数据:', data);
  };
</script>
