<template>
  <div style="padding: 12px">
    <ele-toolbar title="我是标题">
      <!-- 默认插槽添加左边内容 -->
      <el-button type="primary">添加</el-button>
      <el-button type="danger">删除</el-button>
      <!-- tools 插槽添加右边内容 -->
      <template #tools>
        <!-- 右侧图标按钮 -->
        <ele-tool title="我是按钮" @click="onClick">
          <el-icon>
            <plus />
          </el-icon>
        </ele-tool>
      </template>
    </ele-toolbar>
  </div>
</template>

<script setup>
  import { Plus } from '@element-plus/icons-vue';

  const onClick = () => {
    console.log('Hello');
  };
</script>
