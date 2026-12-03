<!-- 商品选择下拉框 -->
<template>
  <ele-table-select
    ref="selectRef"
    multiple
    clearable
    placeholder="请选择"
    value-key="productId"
    label-key="name"
    v-model="selectedValue"
    :table-props="tableProps"
    :popper-width="520"
  >
    <template #topExtra>
      <table-classify-select-search @search="searchProduct" />
    </template>
  </ele-table-select>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue';
  import { pageProducts } from '@/api/product/product';
  import type { TableSelectProps } from 'ele-admin-plus/es/ele-table-select/props';
  import type { EleTableSelect } from 'ele-admin-plus';
  import TableClassifySelectSearch from './table-classify-select-search.vue';
  import type { ProductParam } from '@/api/product/product/model';

  defineOptions({ name: 'CouponProductSelect' });

  type SelectTableProps = Exclude<TableSelectProps['tableProps'], undefined>;

  const props = defineProps<{
    /** 选中的商品id */
    modelValue?: number[];
  }>();

  const emit = defineEmits<{
    (e: 'update:modelValue', value: number[]): void;
  }>();

  /** 选择框实例 */
  const selectRef = ref<InstanceType<typeof EleTableSelect> | null>(null);

  /** 当前选中的值 */
  const selectedValue = ref<number[]>(props.modelValue || []);

  /** 表格配置 */
  const tableProps = reactive<SelectTableProps>({
    datasource: ({ pages, where, orders }) => {
      return pageProducts({ ...where, ...orders, ...pages });
    },
    columns: [
      {
        type: 'selection',
        columnKey: 'selection',
        width: 50,
        align: 'center',
        reserveSelection: true
      },
      {
        type: 'index',
        columnKey: 'index',
        width: 50,
        align: 'center'
      },
      {
        prop: 'productId',
        label: '商品ID',
        sortable: 'custom',
        width: 80,
        align: 'center'
      },
      {
        prop: 'name',
        label: '商品名称',
        sortable: 'custom'
      }
    ],
    showOverflowTooltip: true,
    toolbar: false,
    rowClickChecked: true,
    pagination: {
      pageSize: 5,
      pageSizes: [5, 10, 15, 20, 100, 200, 500]
    }
  });

  /** 搜索商品 */
  const searchProduct = (where: ProductParam) => {
    selectRef.value?.tableRef?.reload?.({ where, page: 1 });
  };

  /** 同步绑定值 */
  watch(
    () => props.modelValue,
    (value) => {
      selectedValue.value = value || [];
    },
    { immediate: true }
  );

  /** 选中值改变 */
  watch(
    selectedValue,
    (value) => {
      emit('update:modelValue', value || []);
    },
    { deep: true }
  );
</script>
