<template>
  <div style="padding: 12px">
    <ele-timeline :data="data" />
  </div>
</template>

<script setup>
  import { ref, markRaw } from 'vue';
  import { UserFilled, BellFilled } from '@element-plus/icons-vue';

  const data = ref([
    {
      key: 1,
      type: 'primary',
      title: '1 签署输血同意书',
      description: '描述描述描述'
    },
    {
      key: 2,
      type: 'primary',
      title: '2 申请单打印',
      description: '描述描述描述'
    },
    {
      key: 3,
      type: 'primary',
      title: '3 医嘱复核',
      description: '描述描述描述',
      iconProps: { style: { color: 'yellow' } } // 通过 iconProps 属性设置图标属性
    },
    {
      key: 4,
      type: 'danger',
      title: '4 申请单送达',
      description: '描述描述描述',
      icon: markRaw(UserFilled) // 通过 icon 设置图标
    },
    {
      key: 5,
      title: '5 输血科核收',
      description: '描述描述描述',
      icon: markRaw(BellFilled), // 通过 icon 设置图标
      iconStyle: { fontSize: '22px' }
    },
    {
      key: 6,
      title: '6 交叉配血',
      description: '描述描述描述'
    }
  ]);
</script>
