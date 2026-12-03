<!-- 属性 tools 的值在 v1.1.6 开始支持自定义名字并通过同名插槽自定义 -->
<!-- 之前版本值必须为默认的几个名称, 自定义只能通过 tools 插槽在默认的前面添加 -->
<!-- 内置的几个名称的对应的功能为 reload(刷新) size(表格尺寸) columns(列配置) maximized(全屏) -->
<!-- v1.1.9版本新增了两个内置名称 export(导出) 和 print(打印) -->
<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :tools="['reload', 'size', 'columns', 'maximized', 'myTool', 'myTool2']"
    >
      <template #myTool>
        <ele-tool title="按钮一" @click="onClick">
          <el-icon>
            <Plus />
          </el-icon>
        </ele-tool>
      </template>
      <template #myTool2>
        <ele-tool title="按钮二" @click="onClick2">
          <el-icon>
            <Delete />
          </el-icon>
        </ele-tool>
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { Plus, Delete } from '@element-plus/icons-vue';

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

  const datasource = async () => {
    return {
      list: [
        { userId: 1, username: 'admin', nickname: '管理员' },
        { userId: 2, username: 'user01', nickname: '用户一' }
      ],
      count: 2
    };
  };

  const onClick = () => {
    console.log('点击了按钮一');
  };

  const onClick2 = () => {
    console.log('点击了按钮二');
  };
</script>
