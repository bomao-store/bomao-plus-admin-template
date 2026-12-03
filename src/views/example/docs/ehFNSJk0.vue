<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { listRoles /* , pageRoles */ } from '@/api/system/role';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    roleId: void 0
  });

  /** 表单项, 也可以使用计算属性与前面一样的操作 */
  const items = ref([
    {
      label: '角色',
      prop: 'roleId',
      type: 'tableSelect',
      props: {
        popperWidth: 580,
        valueKey: 'roleId',
        labelKey: 'roleName',
        tableProps: {
          datasource: [], // 表格数据先赋值空数组
          // 也可以使用 Function 类型的数据源
          /*
                    datasource: ({ pages, orders }) => {
                        return pageRoles({ ...orders, ...pages });
                    },
                    */
          columns: [
            { type: 'index', columnKey: 'index', width: 48 },
            { prop: 'roleName', label: '角色名' },
            { prop: 'roleCode', label: '角色标识' }
          ],
          highlightCurrentRow: true,
          toolbar: false,
          pagination: {
            pageSize: 6,
            layout: 'total, prev, pager, next, jumper'
          },
          footerStyle: { padding: '0px' },
          rowStyle: { cursor: 'pointer' }
        }
      }
    }
  ]);

  // 请求接口获取
  listRoles()
    .then((list) => {
      const roleIdItem = items.value.find((item) => item.prop === 'roleId');
      roleIdItem.props.tableProps.datasource = list;
    })
    .catch((e) => {
      console.error(e.message);
    });
</script>
