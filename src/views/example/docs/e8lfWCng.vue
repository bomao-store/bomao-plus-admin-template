<template>
  <div style="padding: 12px">
    <ele-tree-table :data="data" :columns="columns">
      <!-- 自定义列内容 -->
      <template #bodyCell="{ column, row }">
        <template v-if="column.key === 'action'">
          <el-button size="small" type="primary" @click="handleEdit(row)"
            >修改</el-button
          >
          <el-button size="small" type="danger" @click="handleDel(row)"
            >删除</el-button
          >
        </template>
      </template>
    </ele-tree-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  /** 表格数据 */
  const data = ref([
    {
      key: 1,
      name: '系统管理',
      path: '/system',
      icon: 'SettingOutlined',
      children: [
        {
          key: 2,
          name: '用户管理',
          path: '/system/user',
          icon: 'LinkOutlined',
          children: [
            {
              key: 3,
              name: '添加用户',
              path: 'system:user:add'
            },
            {
              key: 4,
              name: '删除用户',
              path: 'system:user:delete'
            }
          ]
        },
        {
          key: 5,
          name: '角色管理',
          path: '/system/role',
          icon: 'LinkOutlined'
        },
        {
          key: 6,
          name: '菜单管理',
          path: '/system/menu',
          icon: 'LinkOutlined'
        }
      ]
    },
    {
      key: 7,
      name: '日志管理',
      path: '/log',
      icon: 'FileOutlined',
      children: [
        {
          key: 8,
          name: '登录日志',
          path: '/log/login',
          icon: 'LinkOutlined'
        },
        {
          key: 9,
          name: '操作日志',
          path: '/log/operation',
          icon: 'LinkOutlined'
        }
      ]
    }
  ]);

  /** 表格列 */
  const columns = ref([
    {
      label: '菜单名称',
      prop: 'name'
    },
    {
      label: '菜单地址',
      prop: 'path'
    },
    {
      label: '菜单图标',
      prop: 'icon'
    },
    {
      key: 'action',
      label: '操作',
      style: { width: '200px', textAlign: 'center' }
    }
  ]);

  /** 修改按钮点击事件 */
  const handleEdit = (row) => {
    console.log('点击了修改, 行数据:', row);
  };

  /** 删除按钮点击事件 */
  const handleDel = (row) => {
    console.log('点击了删除, 行数据:', row);
  };
</script>
