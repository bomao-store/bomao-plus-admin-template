<template>
  <ele-page hide-footer flex-table="auto">
    <classify-search @search="(where) => reload(where)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="classifyId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        cache-key="proProductClassifyTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                title: '添加分类',
                icon: PlusOutlined,
                props: { type: 'primary' },
                onClick: () => openEdit()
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
        <template #icon="{ row }">
          <el-avatar
            v-if="row.icon"
            shape="square"
            :size="40"
            :src="row.icon"
            @click.stop=""
          />
          <el-avatar
            v-else
            shape="square"
            :size="40"
            :style="{ background: 'var(--el-color-primary)' }"
            @click.stop=""
          >
            {{
              row.name && row.name.length > 2
                ? row.name.substring(row.name.length - 2)
                : row.name
            }}
          </el-avatar>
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
              { preset: 'edit', title: '修改', onClick: () => openEdit(row) },
              {
                title: '删除',
                danger: true,
                onClick: () => remove(row)
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
    <!-- 编辑弹窗 -->
    <classify-edit v-model:visible="showEdit" :data="current" @done="reload" />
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
  import { DeleteOutlined, PlusOutlined } from '@/components/icons';
  import ClassifySearch from './components/classify-search.vue';
  import ClassifyEdit from './components/classify-edit.vue';
  import {
    pageClassifys,
    removeClassify,
    removeClassifys,
    updateClassifyStatus
  } from '@/api/product/classify';
  import type { Classify, ClassifyParam } from '@/api/product/classify/model';
  import { formatDateTime } from '../utils';

  defineOptions({ name: 'ProductClassify' });

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center',
      fixed: 'left'
    },
    {
      columnKey: 'icon',
      label: '分类图标',
      width: 80,
      align: 'center',
      slot: 'icon',
      showOverflowTooltip: false
    },
    {
      prop: 'name',
      label: '分类名称'
    },
    {
      prop: 'productCount',
      label: '商品数量',
      width: 100,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'status',
      label: '分类状态',
      width: 120,
      align: 'center',
      sortable: 'custom',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '上架' : '下架')
    },
    {
      prop: 'sortOrder',
      label: '分类排序',
      width: 120,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 175,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.createTime)
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 200,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Classify[]>([]);

  /** 当前编辑数据 */
  const current = ref<Classify | null>(null);

  /** 是否显示编辑弹窗 */
  const showEdit = ref(false);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageClassifys({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: ClassifyParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ page: 1, where });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Classify) => {
    current.value = row ?? null;
    showEdit.value = true;
  };

  /** 删除单个 */
  const remove = (row: Classify) => {
    ElMessageBox.confirm('确定要删除此分类吗？', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeClassify(row.classifyId)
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
    ElMessageBox.confirm('确定要删除选中的分类吗?', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeClassifys(selections.value.map((d) => d.classifyId))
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

  /** 修改分类状态 */
  const editStatus = (checked: boolean, row: Classify) => {
    const status = checked ? 1 : 0;
    updateClassifyStatus(row.classifyId, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>
