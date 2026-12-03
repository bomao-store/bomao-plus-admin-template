<template>
  <div style="padding: 12px">
    <role-select
      multiple
      clearable
      v-model="fileIds"
      placeholder="请选择文件"
      popper-title="文件选择"
      value-key="id"
      label-key="name"
      :table-props="{ datasource, columns }"
      :componentLang="{
        labelRoleName: '文件名称',
        labelRoleCode: '上传人'
      }"
      :item-icon="FileOutlined"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import RoleSelect from '@/components/RoleSelect/index.vue';
  import { FileOutlined } from '@/components/icons';
  import { pageFiles } from '@/api/system/file';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const fileIds = ref();

  /** 表格数据源 */
  const datasource = ({ pages, where, orders }) => {
    return pageFiles({
      name: where.roleName,
      createNickname: where.roleCode,
      ...orders,
      ...pages
    });
  };

  /** 表格列配置 */
  const columns = ref([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center',
      showOverflowTooltip: false,
      reserveSelection: true
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      prop: 'name',
      label: '文件名称',
      sortable: 'custom',
      minWidth: 140
    },
    {
      prop: 'length',
      label: '文件大小',
      width: 120,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => {
        if (row.length < 1024) {
          return row.length + 'B';
        } else if (row.length < 1024 * 1024) {
          return (row.length / 1024).toFixed(1) + 'KB';
        } else if (row.length < 1024 * 1024 * 1024) {
          return (row.length / 1024 / 1024).toFixed(1) + 'M';
        } else {
          return (row.length / 1024 / 1024 / 1024).toFixed(1) + 'G';
        }
      }
    },
    {
      prop: 'createNickname',
      label: '上传人',
      width: 120,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'createTime',
      label: '上传时间',
      width: 180,
      align: 'center',
      sortable: 'custom'
    }
  ]);
</script>
