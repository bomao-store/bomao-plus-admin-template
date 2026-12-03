<template>
  <ele-page hide-footer flex-table="auto">
    <product-search @search="(where) => reload(where)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="productId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        cache-key="proProductProductTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                title: '添加商品',
                icon: PlusOutlined,
                props: { type: 'primary' },
                onClick: () => openEdit()
              },
              {
                title: '选中复制商品',
                icon: CopyOutlined,
                props: { type: 'primary' },
                onClick: () => copyProductBatch()
              },
              {
                title: '删除',
                icon: DeleteOutlined,
                props: { type: 'danger' },
                onClick: () => removeBatch()
              }
            ]"
          />
        </template>
        <template #coverImage="{ row }">
          <el-avatar
            v-if="row.coverImage"
            shape="square"
            :size="40"
            :src="row.coverImage"
          />
          <el-avatar
            v-else
            shape="square"
            :size="40"
            :style="{ background: 'var(--el-color-primary)' }"
          >
            {{
              row.name && row.name.length > 2
                ? row.name.substring(row.name.length - 2)
                : row.name
            }}
          </el-avatar>
        </template>
        <template #shippingType="{ row }">
          <el-tag
            size="small"
            :type="shippingTypeTagType(row.shippingType)"
            :disable-transitions="true"
          >
            {{ shippingTypeText(row.shippingType) }}
          </el-tag>
        </template>
        <template #cardType="{ row }">
          <el-tag
            size="small"
            :type="row.cardType === 0 ? 'success' : 'warning'"
            :disable-transitions="true"
          >
            {{
              row.shippingType === 2
                ? '实物商品'
                : row.cardType === 0
                  ? '一次卡'
                  : '重复卡'
            }}
          </el-tag>
        </template>
        <template #cardNumber="{ row }">
          <el-space>
            <div>
              未出:
              <span :style="{ color: 'var(--el-color-success)' }">
                {{ row.unusedCount }}
              </span>
            </div>
            <el-divider direction="vertical" />
            <div>
              已出:
              <span :style="{ color: 'var(--el-color-primary)' }">
                {{ row.usedCount }}
              </span>
            </div>
          </el-space>
        </template>
        <template #status="{ row }">
          <el-switch
            size="small"
            :model-value="row.status === 1"
            @change="(checked: boolean) => editStatus(checked, row)"
          />
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              {
                preset: 'edit',
                title: '编辑商品',
                onClick: () => openEdit(row)
              },
              {
                preset: 'more',
                dropdownItems: [
                  {
                    title: '配置SKU',
                    icon: AppstoreAddOutlined,
                    onClick: () => openSkuEdit(row)
                  },
                  {
                    title: '删除商品',
                    icon: DeleteOutlined,
                    danger: true,
                    divided: true,
                    onClick: () => remove(row)
                  }
                ],
                dropdownProps: { trigger: 'click' }
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
    <!-- 编辑弹窗 -->
    <product-edit v-model:visible="showEdit" :data="current" @done="reload" />
    <!-- 配置SKU -->
    <product-sku-editor
      v-model:visible="showSkuEdit"
      :data="skuCurrent"
      @done="reload"
    />
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    AppstoreAddOutlined,
    CopyOutlined,
    DeleteOutlined,
    PlusOutlined
  } from '@/components/icons';
  import ProductSearch from './components/product-search.vue';
  import ProductEdit from './components/product-edit.vue';
  import ProductSkuEditor from './components/product-sku-editor.vue';
  import {
    copyProducts,
    pageProducts,
    removeProduct,
    removeProducts,
    updateProductStatus
  } from '@/api/product/product';
  import type { Product, ProductParam } from '@/api/product/product/model';
  import { formatDateTime, formatMoney } from '../utils';

  /** 发货方式文本 */
  const shippingTypeText = (type?: number) => {
    if (type === 0) {
      return '自动发货';
    }
    if (type === 1) {
      return '人工发货';
    }
    if (type === 2) {
      return '实物发货';
    }
    return '未知';
  };

  /** 发货方式标签类型 */
  const shippingTypeTagType = (type?: number) =>
    type === 0 ? 'primary' : type === 1 ? 'danger' : 'success';

  defineOptions({ name: 'ProductProduct' });

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center',
      fixed: 'left'
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      columnKey: 'coverImage',
      label: '封面',
      width: 80,
      align: 'center',
      slot: 'coverImage',
      showOverflowTooltip: false
    },
    {
      prop: 'classifyName',
      label: '所属分类',
      width: 140
    },
    {
      prop: 'name',
      label: '商品名称',
      minWidth: 180
    },
    {
      prop: 'price',
      label: '商品价格',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.price)
    },
    {
      columnKey: 'shippingType',
      label: '发货类型',
      width: 100,
      align: 'center',
      slot: 'shippingType',
      formatter: (row) => shippingTypeText(row.shippingType)
    },
    {
      columnKey: 'cardType',
      label: '卡密类型',
      width: 100,
      align: 'center',
      slot: 'cardType',
      formatter: (row) =>
        row.shippingType === 2
          ? '实物商品'
          : row.cardType === 0
            ? '一次卡'
            : '重复卡'
    },
    {
      columnKey: 'cardNumber',
      label: '销售情况',
      width: 170,
      align: 'center',
      slot: 'cardNumber'
    },
    {
      prop: 'status',
      label: '商品状态',
      width: 100,
      align: 'center',
      sortable: 'custom',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '上架' : '下架')
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 175,
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.createTime)
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 180,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Product[]>([]);

  /** 当前编辑数据 */
  const current = ref<Product | null>(null);

  /** 是否显示编辑弹窗 */
  const showEdit = ref(false);

  /** 当前配置SKU的商品 */
  const skuCurrent = ref<Product | null>(null);

  /** 是否显示配置SKU弹窗 */
  const showSkuEdit = ref(false);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageProducts({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: ProductParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page: 1 });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Product) => {
    current.value = row ?? null;
    showEdit.value = true;
  };

  /** 打开配置SKU弹窗 */
  const openSkuEdit = (row?: Product) => {
    skuCurrent.value = row ?? null;
    showSkuEdit.value = true;
  };

  /** 选中复制商品 */
  const copyProductBatch = () => {
    if (!selections.value.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm('确定要复制选中的商品吗?', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        copyProducts(selections.value.map((d) => d.productId))
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  /** 删除单个 */
  const remove = (row: Product) => {
    ElMessageBox.confirm('确定要删除此商品吗？', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeProduct(row.productId)
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  /** 批量删除 */
  const removeBatch = () => {
    if (!selections.value.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm('确定要删除选中的商品吗?', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeProducts(selections.value.map((d) => d.productId))
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  /** 修改商品状态 */
  const editStatus = (checked: boolean, row: Product) => {
    const status = checked ? 1 : 0;
    updateProductStatus(row.productId, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>
