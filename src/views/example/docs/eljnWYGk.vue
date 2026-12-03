<template>
  <div style="padding: 12px">
    <ele-modal
      :width="460"
      v-model="visible"
      title="弹窗标题"
      :footer-style="{ display: 'flex', alignItems: 'center' }"
    >
      <div>弹窗内容</div>
      <template #footer>
        <div style="flex: 1; text-align: left">
          <ele-text type="danger" :icon="CircleClose">
            表单有 6 项校验未通过, 请重新填写
          </ele-text>
        </div>
        <el-button>取消</el-button>
        <el-button type="primary">保存</el-button>
      </template>
    </ele-modal>
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { CircleClose } from '@element-plus/icons-vue';

  const visible = ref(false);
</script>
