<template>
  <ele-tabs :items="items" v-model="active">
    <template #user>
      <div style="padding: 20px 0">User</div>
    </template>
    <template #role="{ item }">
      <div style="padding: 20px 0">Role {{ item.meta?.badge }}</div>
    </template>
    <!-- 页签标题 -->
    <template #label="{ label, item }">
      <el-icon :size="16" style="vertical-align: -3px">
        <user v-if="item.name === 'user'" />
        <postcard v-else-if="item.name === 'role'" />
      </el-icon>
      <span style="padding-left: 6px">{{ label }}</span>
      <el-badge
        v-if="item.meta && item.meta.badge"
        :value="item.meta.badge"
        :type="item.meta.badgeType"
        style="
          line-height: 1;
          display: inline-flex;
          vertical-align: 1px;
          margin-left: 4px;
        "
      />
    </template>
  </ele-tabs>
</template>

<script setup>
  import { ref } from 'vue';
  import { User, Postcard } from '@element-plus/icons-vue';

  const active = ref('user');

  const items = ref([
    { name: 'user', label: '用户管理', meta: { badge: 12 } },
    {
      name: 'role',
      label: '角色管理',
      meta: { badge: 3, badgeType: 'warning' }
    }
  ]);
</script>
