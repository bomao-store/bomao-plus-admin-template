<template>
  <div style="padding: 12px">
    <!-- 要注意是通过 `items` 属性配置步骤条数据而不再是用默认插槽写 ElStep 组件 -->
    <ele-steps
      :active="active"
      finish-status="success"
      :items="[
        { title: '第一步', description: '填写转账信息' },
        { title: '第二步', description: '确认转账信息' },
        { title: '第三步', description: '转账成功' }
      ]"
    />
    <!--  竖直方向 -->
    <div style="height: 320px; margin-top: 20px">
      <ele-steps
        :active="active"
        finish-status="success"
        direction="vertical"
        :items="[
          { title: '第一步', description: '填写转账信息' },
          { title: '第二步', description: '确认转账信息' },
          { title: '第三步', description: '转账成功' }
        ]"
      />
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref(0);
</script>
