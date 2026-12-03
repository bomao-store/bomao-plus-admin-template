<template>
  <div style="padding: 16px 12px 0 12px">
    <el-button @click="onStart">开始引导</el-button>
    <div style="margin-top: 20px">
      <el-button ref="uploadRef">Upload</el-button>
      <el-button ref="saveRef">Save</el-button>
    </div>
    <ele-tour v-model="currentStep" :steps="steps">
      <template #text="{ step, current }">
        <template v-if="current === 0">
          <div style="margin-bottom: 10px">
            <img
              src="https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg"
              style="height: 184px; width: 100%; object-fit: cover"
            />
          </div>
          <div>{{ step.description }}</div>
        </template>
      </template>
    </ele-tour>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 当前步骤
  const currentStep = ref(null);

  // 按钮
  const uploadRef = ref(null);
  const saveRef = ref(null);

  // 步骤
  const steps = ref([
    {
      title: '欢迎使用 EleAdminPlus 系统',
      description:
        '下面将为您介绍一些常用功能的操作说明, 如果之前已经为您介绍过, 您可以直接点击跳过结束指引.'
    },
    {
      target: () => uploadRef.value?.$el,
      title: '如何进行文件上传',
      description: '点击这个按钮在弹出框中选择想要上传的文件即可.'
    },
    {
      target: () => saveRef.value?.$el,
      title: '如何提交数据',
      description: '数据录入完成后点击这个按钮即可提交数据到后台.'
    }
  ]);

  /* 开始引导 */
  const onStart = () => {
    currentStep.value = 0;
  };
</script>
