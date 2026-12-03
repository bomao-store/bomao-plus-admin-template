<template>
  <div style="padding: 12px">
    <div style="display: flex; align-items: center; max-width: 280px">
      <div style="flex: 1; margin-right: 12px">
        <el-input v-model="search.sortNumber" placeholder="请输入排序号" />
      </div>
      <el-button type="primary" @click="onSearch">查询</el-button>
    </div>
    <ele-pro-table
      ref="tableRef"
      row-key="dictId"
      :columns="columns"
      :datasource="datasource"
      :pagination="false"
      @done="onDone"
    >
      <template #expand="{ row, $index }">
        <ele-pro-table
          v-if="$index != -1"
          ref="subTableRefs"
          ref_key="subTableRefs"
          :ref_for="true"
          row-key="dictDataId"
          :where="{ ...search, dictId: row.dictId }"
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
  import { ref, reactive, nextTick } from 'vue';
  import { listDictionaries } from '@/api/system/dictionary';
  import { listDictionaryData } from '@/api/system/dictionary-data';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格实例
  const tableRef = ref(null);

  // 子表格实例(子表格应该用数组, 因为子表格可能同时展开的有多个)
  const subTableRefs = ref([]);

  // 搜索表单
  const search = reactive({
    sortNumber: ''
  });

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
    },
    {
      prop: 'sortNumber',
      label: '排序号'
    }
  ]);

  // 表格数据源
  const datasource = ({ where, orders }) => {
    return listDictionaries({ ...where, ...orders });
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
      prop: 'sortNumber',
      label: '排序号'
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

  /* 搜索 */
  const onSearch = () => {
    tableRef?.value?.reload?.({ where: { ...search } });
    // 可以在这里让子表格也搜索, 但是建议在主表格的 done 回调里面搜索子表格
    // 因为主表格搜索后可能有些子表格都不存在了, 再请求接口搜索也是浪费资源
    /*
        subTableRefs.value.forEach((ref) => {
            ref?.fetch?.(({ where }) => {
                ref?.reload?.({ where: { ...where, ...search } });
            });
        });
        */
  };

  /* 主表格数据加载完成回调 */
  const onDone = () => {
    // 子表格的搜索, 子表格先调用 fetch 获取到子表格原来的 where 然后与 search 合并
    // 因为子表格默认 where 是写的有主表格对应行的数据 row 的 id (dictId: row.dictId)
    nextTick(() => {
      subTableRefs.value.forEach((ref) => {
        ref?.fetch?.(({ where }) => {
          ref?.reload?.({ where: { ...where, ...search } });
        });
      });
    });
    // 表格的实例方法 fetch 在文档 5.2.6 有具体介绍
  };
</script>
