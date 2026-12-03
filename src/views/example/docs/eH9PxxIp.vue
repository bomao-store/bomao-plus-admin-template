<template>
  <div style="padding: 20px">
    <el-button @click="showMessage">限制在指定区域展示</el-button>
    <!-- 为指定区域增加 ref 以便能获取到区域引用 -->
    <div
      ref="demoMessageWrapRef"
      class="ele-message-wrapper"
      :style="{
        width: '600px',
        height: '280px',
        border: '1px solid red',
        position: 'relative',
        marginTop: '12px'
      }"
    >
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useMessage } from 'ele-admin-plus';

  const message = useMessage();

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
