<template>
  <div style="padding: 12px">
    <ele-modal v-model="visible" title="Tips" :width="460">
      <div>This is a message</div>
      <template #closeIcon>
        <el-icon>
          <circle-close-filled />
        </el-icon>
      </template>
    </ele-modal>
    <el-button @click="onOpen">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { CircleCloseFilled } from '@element-plus/icons-vue';

  const visible = ref(false);

  const onOpen = () => {
    visible.value = true;
  };
</script>
