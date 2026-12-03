<template>
  <div style="padding: 40px 0px 0px 200px">
    <ele-popconfirm
      :width="256"
      title="Delete the task"
      content="Are you sure to delete this task?"
      confirm-button-text="同意"
      :cancel-button-props="{ style: { order: -1, margin: '0 auto 0 0' } }"
      @confirm="onConfirm"
    >
      <template #reference>
        <el-button>审核</el-button>
      </template>
      <template #action>
        <el-button size="small" type="danger" @click="onRefuse">拒绝</el-button>
      </template>
    </ele-popconfirm>
  </div>
</template>

<script setup>
  const onConfirm = () => {
    console.log('点击了同意按钮');
  };

  const onRefuse = () => {
    console.log('点击了拒绝按钮');
  };
</script>
