<template>
  <div style="padding: 20px">
    <el-button @click="visible = true">打开抽屉</el-button>
    <ele-drawer :size="430" v-model="visible" title="抽屉">
      <el-button @click="showMessage">显示提示</el-button>
      <div ref="demoMessageWrapRef" class="ele-message-wrapper"></div>
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary">保存</el-button>
      </template>
    </ele-drawer>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useMessage } from 'ele-admin-plus';

  const message = useMessage();

  const visible = ref(false);

  const demoMessageWrapRef = ref();

  const showMessage = () => {
    message.success({
      message: '这是一条成功的提示',
      plain: true,
      inner: true,
      showClose: true,
      // 通过 appendTo 设置需要显示的指定区域
      appendTo: demoMessageWrapRef.value
    });
  };
</script>
