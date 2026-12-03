<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="dictId"
      :columns="columns"
      :datasource="datasource"
      :pagination="false"
    >
      <template #expand="{ row, $index }">
        <!-- ElTable 的插槽会存在 $index 为 -1 的一些无用的调用, 建议用插槽渲染复杂内容都做下判断, v1.1.4开始无需加 -->
        <ele-pro-table
          v-if="$index != -1"
          row-key="dictDataId"
          :where="{ dictId: row.dictId }"
          :columns="dictDataColumns"
          :datasource="dictDataDatasource"
          :toolbar="false"
          :pagination="false"
        >
          <template #action="{ row: d }">
            <el-link type="primary" underline="never" @click="onEdit(d)"
              >修改</el-link
            >
          </template>
        </ele-pro-table>
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { listDictionaries } from '@/api/system/dictionary';
  import { listDictionaryData } from '@/api/system/dictionary-data';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格列配置
  const columns = ref([
    {
      type: 'expand',
      columnKey: 'expand',
      width: 48,
      align: 'center',
      slot: 'expand'
    },
    {
      prop: 'dictName',
      label: '字典名称'
    },
    {
      prop: 'dictCode',
      label: '字典代码'
    }
  ]);

  // 表格数据源
  const datasource = ({ orders }) => {
    return listDictionaries({ ...orders });
  };

  // 字典项列配置
  const dictDataColumns = ref([
    {
      prop: 'dictDataName',
      label: '字典项名称'
    },
    {
      prop: 'dictDataCode',
      label: '字典项代码'
    },
    {
      columnKey: 'action',
      label: '操作',
      slot: 'action'
    }
  ]);

  // 字典项数据源
  const dictDataDatasource = ({ where, orders }) => {
    return listDictionaryData({ ...where, ...orders });
  };

  /* 修改 */
  const onEdit = (row) => {
    console.log('点击了修改', row);
  };
</script>
