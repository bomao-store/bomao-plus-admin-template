<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :export-config="exportConfig"
      :tools="['reload', 'export', 'maximized']"
    />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers /* , exportUsers */ } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      type: 'index',
      columnKey: 'index',
      width: 48,
      align: 'center'
    },
    {
      label: '用户账号',
      prop: 'username',
      sortable: 'custom'
    },
    {
      label: '用户名',
      prop: 'nickname',
      sortable: 'custom'
    }
  ]);

  const datasource = ({ pages, where, orders }) => {
    return pageUsers({ ...pages, ...where, ...orders });
  };

  const exportConfig = reactive({
    // 数据源方法加 async 然后 return null
    datasource: async ({ where, orders }) => {
      console.log({ where, orders });
      // 这里就可以调用后端接口下载文件, 还可以传递表格当前的搜索、排序参数等
      /* const loading = EleMessage.loading({
        message: '正在下载文件..',
        plain: true
      });
      exportUsers({ ...where, ...orders })
        .then(() => {
          loading.close();
        })
        .catch((e) => {
          loading.close();
          EleMessage.error(e.message);
        }); */
      window.open('https://cdn.eleadmin.com/20200610/20200708224450.docx');
      // 上面代码会异步执行, 这里会立即返回
      return null;
    },
    // 例如设置导出默认的文件名
    fileName: '用户数据列表'
  });

  // exportUsers 的 api 方法就是请求接口返回 blob 然后下载
  /*
import request from '@/utils/request';
import { download } from '@/utils/common';

export async function exportUsers(data) {
    const res = await request({
        url: '/system/user/export',
        method: 'POST',
        data: data,
        responseType: 'blob'
    });
    download(res.data, 'user.xlsx');
}
*/
</script>
