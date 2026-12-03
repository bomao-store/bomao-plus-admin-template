<template>
  <div style="padding: 12px">
    <div style="max-width: 320px">
      <ele-icon-select
        clearable
        filterable
        :data="icons"
        v-model="selectedIcon"
        placeholder="请选择"
      >
        <template #icon="{ icon }">
          <el-icon>
            <component :is="icon" />
          </el-icon>
        </template>
      </ele-icon-select>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const selectedIcon = ref('');

  const icons = ref([
    {
      title: '线框风格',
      children: [
        {
          title: 'System',
          icons: ['CircleCheck', 'CircleClose']
        },
        {
          title: 'Arrow',
          icons: ['ArrowLeft', 'ArrowUp']
        }
      ]
    },
    {
      title: '实底风格',
      children: [
        {
          title: 'System',
          icons: ['CircleCheckFilled', 'CircleCloseFilled']
        },
        {
          title: 'Arrow',
          icons: ['CaretLeft', 'CaretTop']
        }
      ]
    }
  ]);
</script>

<script>
  import {
    CircleCheck,
    CircleClose,
    ArrowLeft,
    ArrowUp,
    CircleCheckFilled,
    CircleCloseFilled,
    CaretLeft,
    CaretTop
  } from '@element-plus/icons-vue';

  export default {
    components: {
      CircleCheck,
      CircleClose,
      ArrowLeft,
      ArrowUp,
      CircleCheckFilled,
      CircleCloseFilled,
      CaretLeft,
      CaretTop
    }
  };
</script>
