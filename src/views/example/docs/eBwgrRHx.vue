<template>
  <div style="padding: 16px 12px 0 12px">
    <el-button @click="onStart">开始引导</el-button>
    <div style="margin-top: 20px">
      <div style="margin-bottom: 12px">
        <el-button ref="uploadRef">Upload</el-button>
        <el-button ref="saveRef">Save</el-button>
      </div>
      <div ref="moreRef" style="padding: 20px">More</div>
    </div>
    <ele-tour v-model="current" :steps="steps" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 当前步骤
  const current = ref(null);

  // 按钮
  const uploadRef = ref(null);
  const saveRef = ref(null);
  const moreRef = ref(null);

  // 步骤
  const steps = ref([
    {
      target: () => uploadRef.value?.$el,
      title: '如何进行文件上传',
      description: '点击这个按钮在弹出框中选择想要上传的文件即可.'
    },
    {
      target: () => saveRef.value?.$el,
      title: '如何提交数据',
      description: '数据录入完成后点击这个按钮即可提交数据到后台.'
    },
    {
      target: () => moreRef.value, // 组件需要 .$el 如果已经是 dom 无需再 .$el
      title: '如何进行更多的操作',
      description: '鼠标移入到此按钮上即可展示出更多的操作功能.'
    }
  ]);

  /* 开始引导 */
  const onStart = () => {
    current.value = 0;
  };
</script>
