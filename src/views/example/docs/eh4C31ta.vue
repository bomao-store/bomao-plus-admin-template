<template>
  <div style="padding: 12px">
    <ele-pro-table row-key="userId" :columns="columns" :datasource="datasource">
      <!-- 表头工具栏左侧 -->
      <template #toolbar>
        <el-button type="primary">添加</el-button>
        <el-button type="danger">删除</el-button>
      </template>
      <!-- 表头工具栏右侧 -->
      <template #tools>
        <!-- 普通按钮 -->
        <el-button type="primary">导出</el-button>
        <!-- 跟默认工具按钮外观一致的图标按钮 -->
        <ele-tool title="我是按钮" @click="onClick">
          <el-icon>
            <Plus style="transform: scale(1.2)" />
          </el-icon>
        </ele-tool>
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { Plus } from '@element-plus/icons-vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const onClick = () => {
    console.log('Hello');
  };
</script>
