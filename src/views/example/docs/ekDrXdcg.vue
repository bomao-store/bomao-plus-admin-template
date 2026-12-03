<template>
  <div style="padding: 12px">
    <!-- 在 label 的左侧增加图标 -->
    <ele-segmented
      v-model="active"
      :items="[
        {
          label: 'User',
          value: 1,
          icon: User,
          iconStyle: { transform: 'translateY(-1px)' }
        },
        {
          label: 'Setting',
          value: 2,
          icon: Setting,
          iconStyle: { transform: 'translateY(-1px)' }
          // 图标样式也可以通过 iconProps 设置
          //iconProps: { style: { transform: 'translateY(-1px)' } }
        }
      ]"
    />
    <!-- 只显示图标不显示 label -->
    <ele-segmented
      v-model="active"
      :items="[
        {
          value: 1,
          icon: User,
          iconProps: { size: 16 }
        },
        {
          value: 2,
          icon: Setting,
          iconProps: { size: 16 }
        }
      ]"
      style="margin-top: 16px"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { User, Setting } from '@element-plus/icons-vue';

  const active = ref(1);
</script>
