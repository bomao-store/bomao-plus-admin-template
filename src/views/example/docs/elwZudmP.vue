<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :tools="['reload', 'print', 'maximized']"
    >
      <template #username="{ row }">
        <span>{{ row.username }}</span>
        <!-- 例如加了一个编辑图标, 打印的时候不想显示这个图标 -->
        <el-icon class="demo-table-hide-print">
          <EditPen />
        </el-icon>
      </template>
      <template #nickname="{ row }">
        <!-- 例如正常是一个蓝色文本链接, 打印时只想为普通黑色文本 -->
        <span class="demo-table-hide-print">
          <router-link :to="'/system/user/details/' + row.userId">
            <el-link type="primary">{{ row.nickname }}</el-link>
          </router-link>
        </span>
        <span class="demo-table-show-print">{{ row.nickname }}</span>
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { EditPen } from '@element-plus/icons-vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username',
      slot: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname',
      slot: 'nickname'
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };
</script>

<style lang="scss">
  /* 增加样式, 隐藏需要在打印时才显示的元素 */
  .demo-table-show-print {
    display: none !important;
  }

  /* 此段样式在打印时才会起作用 */
  @media print {
    .demo-table-hide-print {
      display: none !important;
    }

    .demo-table-show-print {
      display: unset !important;
    }
  }

  /* 如果需要某些内容打印时不显示就给它加 class="demo-table-hide-print" */
  /* 如果需要某些内容只在打印时显示就给它加 class="demo-table-show-print" */
</style>
