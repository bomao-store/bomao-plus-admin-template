<template>
  <div style="padding: 12px">
    <div style="display: flex; align-items: center; margin-bottom: 12px">
      <div style="width: 200px; margin-right: 8px">
        <el-input v-model="username" placeholder="请输入用户账号" />
      </div>
      <el-button @click="reload()">搜索</el-button>
    </div>
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers /* , pageUsers2 */ } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格列配置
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

  /* 表格数据源 */
  const datasource = ref(({ pages }) => {
    return pageUsers({ ...pages });
  });

  /* 搜索 */
  const reload = () => {
    if (username.value == 'xxx') {
      datasource.value = ({ pages }) => {
        return pageUsers2({ ...pages });
      };
      // 当然重新赋值时还可以改为数组数据源类型
      /*
            datasource.value = [
                { userId: 1, username: 'admin', nickname: '管理员' },
                { userId: 2, username: 'user01', nickname: '用户一' }
            ];
            */
    } else {
      datasource.value = ({ pages }) => {
        return pageUsers({ ...pages, username: username.value });
      };
    }
  };

  const username = ref('');

  async function pageUsers2() {
    console.log('这是 pageUsers2 的 api');
    return [
      { userId: 1, username: 'admin', nickname: '管理员' },
      { userId: 2, username: 'user01', nickname: '用户一' }
    ];
  }
</script>
