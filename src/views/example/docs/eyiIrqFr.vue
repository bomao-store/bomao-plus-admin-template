<template>
  <div style="padding: 12px">
    <div style="max-width: 320px">
      <icon-select
        clearable
        filterable="popper"
        placeholder="请选择图标"
        v-model="selectedIcon"
      />
      <div style="margin-top: 20px">
        <el-button @click="setIcon">赋值</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import IconSelect from '@/components/IconSelect/index.vue';

  const selectedIcon = ref('');

  const setIcon = () => {
    selectedIcon.value = 'IconElUser';
    // 注意 IconSelect 使用的是图标全局安装的方式,
    // 为了避免图标组件名称冲突, 全局安装时图标组件名称都增加了前缀,
    // 所以 IconSelect 组件选择后的值也是带了前缀的,
    // 赋值时也要注意带上前缀不能直接赋值图标原本的名称
  };
</script>
