<template>
  <div style="padding: 12px">
    <ele-data-table row-key="userId" :columns="columns" :data="data">
      <!-- 操作列 -->
      <template #action>
        <el-link v-if="hasPermission('sys:user:update')" type="primary"
          >修改</el-link
        >
        <template v-if="hasPermission('sys:user:remove')">
          <el-divider direction="vertical" />
          <el-link type="danger">删除</el-link>
        </template>
      </template>
    </ele-data-table>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import { usePermission } from '@/utils/use-permission';

  const { hasAnyPermission, hasPermission } = usePermission();

  // 使用计算属性定义列配置, EleProTable / EleVirtualTable 也是同样做法
  const columns = computed(() => {
    const cols = [
      {
        label: '用户账号',
        prop: 'username'
      },
      {
        label: '用户名',
        prop: 'nickname'
      }
    ];
    // 有修改或者删除任意一个权限才显示操作列
    if (hasAnyPermission(['sys:user:update', 'sys:user:remove'])) {
      cols.push({
        label: '操作',
        columnKey: 'action',
        slot: 'action'
      });
    }
    return cols;
  });
  // 包括实现 label 国际化都需要使用 computed 定义 columns

  const data = ref([
    { userId: 1, username: 'admin', nickname: '管理员' },
    { userId: 2, username: 'user01', nickname: '用户一' }
  ]);
</script>
