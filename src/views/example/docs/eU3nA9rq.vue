<template>
  <div style="padding: 12px">
    <user-select
      multiple
      clearable
      v-model="dictDataIds"
      placeholder="请选择字典"
      popper-title="字典选择"
      value-key="dictDataId"
      label-key="dictDataName"
      :table-props="{ datasource, columns }"
      :componentLang="{
        searchPlaceholder: '输入字典分类名搜索',
        labelNickname: '数据名',
        labelPhone: '数据值'
      }"
      :tree-list-api="treeListApi"
      :item-icon="BookOutlined"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import UserSelect from '@/components/UserSelect/index.vue';
  import { BookOutlined } from '@/components/icons';
  import { pageDictionaryData } from '@/api/system/dictionary-data';
  import { listDictionaries } from '@/api/system/dictionary';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const dictDataIds = ref();

  /** 表格数据源 */
  const datasource = ({ pages, where, orders }) => {
    return pageDictionaryData({
      dictDataName: where.nickname,
      dictDataCode: where.phone,
      dictId: where.organizationId,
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
      prop: 'dictDataName',
      label: '字典数据名',
      sortable: 'custom',
      minWidth: 120
    },
    {
      prop: 'dictDataCode',
      label: '字典数据值',
      sortable: 'custom',
      minWidth: 120
    },
    {
      prop: 'sortNumber',
      label: '排序号',
      sortable: 'custom',
      width: 100,
      align: 'center'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      sortable: 'custom',
      width: 180,
      align: 'center'
    }
  ]);

  /** 左侧树数据源 */
  const treeListApi = async () => {
    const data = await listDictionaries();
    return (data || []).map((d) => ({
      ...d,
      organizationId: d.dictId,
      organizationName: d.dictName
    }));
  };
</script>
