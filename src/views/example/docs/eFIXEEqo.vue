<template>
  <div style="padding: 12px">
    <ele-timeline :data="data">
      <template #itemDescription="{ item }">
        <div v-if="item.time">{{ item.time }}</div>
        <div>科室：{{ item.department }}</div>
        <div>执行人：{{ item.executor }}</div>
      </template>
    </ele-timeline>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const data = ref([
    {
      key: 1,
      type: 'primary',
      title: '1 签署输血同意书',
      time: '2024-06-18 14:57:00',
      department: '输血科',
      executor: '徐蕊'
    },
    {
      key: 2,
      type: 'primary',
      title: '2 申请单打印',
      time: '2024-06-18 14:58:00',
      department: '输血科',
      executor: '郭春梅'
    },
    {
      key: 3,
      type: 'primary',
      title: '3 医嘱复核',
      time: '2024-06-18 14:59:00',
      department: '肿瘤科',
      executor: '陆慧玲'
    },
    {
      key: 4,
      type: 'primary',
      title: '4 申请单送达',
      time: '2024-06-18 15:00:00',
      department: '肿瘤科',
      executor: '陆慧玲'
    },
    {
      key: 5,
      type: 'primary',
      title: '5 输血科核收',
      time: '2024-06-18 15:01:00',
      department: '南西9病区',
      executor: '陆慧玲'
    },
    {
      key: 6,
      type: 'danger',
      title: '6 交叉配血',
      time: '2024-06-18 15:02:00',
      department: '输血科',
      executor: '田永立'
    },
    {
      key: 7,
      title: '7 取血通知',
      time: '',
      department: '',
      executor: ''
    },
    {
      key: 8,
      title: '8 输血医嘱开立',
      time: '',
      department: '',
      executor: ''
    }
  ]);
</script>
