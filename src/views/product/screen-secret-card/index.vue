<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card :body-style="{ padding: 0 }" flex-table="auto">
      <ele-split-panel
        size="350"
        :space="0"
        allow-collapse
        :body-style="{ overflow: 'hidden' }"
        flex-table="auto"
      >
        <card-secret-search @search="(where) => reload(where)" />
        <template #body>
          <ele-pro-table
            ref="tableRef"
            row-key="cardSecretId"
            :columns="columns"
            :datasource="datasource"
            :show-overflow-tooltip="true"
            :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200, 500] }"
            v-model:selections="selections"
            cache-key="proProductScreenSecretCardTable"
          >
            <template #toolbar>
              <btn-items
                :items="[
                  {
                    title: '彻底删除卡密',
                    icon: DeleteOutlined,
                    props: { type: 'danger' },
                    onClick: () => removeBatch()
                  }
                ]"
              />
            </template>
            <template #productName="{ row }">
              <el-tooltip placement="top-start">
                <template #content>
                  <div>商品名称: {{ row.productName }}</div>
                  <div v-if="row.skuName || row.categoryName">
                    规格: {{ row.skuName || row.categoryName }}
                  </div>
                </template>
                <div class="pro-card-secret-ellipsis">
                  <div>商品名称: {{ row.productName }}</div>
                  <div v-if="row.skuName || row.categoryName">
                    规格: {{ row.skuName || row.categoryName }}
                  </div>
                </div>
              </el-tooltip>
            </template>
            <template #cardSecret="{ row }">
              <el-tooltip placement="top-start">
                <template #content>
                  {{ row.cardSecret }}
                </template>
                <div
                  class="pro-card-secret-ellipsis"
                  @click="copyStrValue(row.cardSecret)"
                >
                  {{ row.cardSecret }}
                </div>
              </el-tooltip>
            </template>
            <template #cardType="{ row }">
              <el-tag
                size="small"
                :type="row.cardType === 0 ? 'success' : 'warning'"
                :disable-transitions="true"
              >
                {{ row.cardType === 0 ? '一次卡' : '重复卡' }}
              </el-tag>
            </template>
            <template #usage="{ row }">
              已售: {{ row.soldCount }}
              <el-divider direction="vertical" />
              未售: {{ row.totalCount }}
            </template>
            <template #status="{ row }">
              <el-switch
                size="small"
                inline-prompt
                active-text="已使用"
                inactive-text="未使用"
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
                    title: '修改',
                    onClick: () => openEdit(row)
                  },
                  {
                    title: '丢掉',
                    danger: true,
                    onClick: () => throwCard(row)
                  }
                ]"
              />
            </template>
          </ele-pro-table>
        </template>
      </ele-split-panel>
    </ele-card>
    <!-- 编辑弹窗 -->
    <card-secret-edit
      v-model:visible="showEdit"
      :data="current"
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
  import { useClipboard } from '@vueuse/core';
  import { DeleteOutlined } from '@/components/icons';
  import CardSecretSearch from './components/card-secret-search.vue';
  import CardSecretEdit from '@/views/product/card-secret/components/card-secret-edit.vue';
  import {
    pageScreenCardSecrets,
    removeCardSecrets,
    throwCardSecret,
    updateCardSecretStatus
  } from '@/api/product/card-secret';
  import type {
    CardSecret,
    CardSecretParam
  } from '@/api/product/card-secret/model';
  import { formatDateTime } from '../utils';

  defineOptions({ name: 'ProductScreenSecretCard' });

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
      align: 'center',
      fixed: 'left'
    },
    {
      prop: 'productName',
      label: '商品名称',
      width: 160,
      slot: 'productName'
    },
    {
      prop: 'cardSecret',
      label: '卡密内容',
      width: 160,
      slot: 'cardSecret'
    },
    {
      prop: 'cardType',
      label: '卡密类型',
      width: 100,
      align: 'center',
      slot: 'cardType',
      formatter: (row) => (row.cardType === 0 ? '一次卡' : '重复卡')
    },
    {
      columnKey: 'usage',
      label: '使用情况',
      width: 155,
      align: 'center',
      slot: 'usage'
    },
    {
      prop: 'status',
      label: '使用状态',
      width: 120,
      align: 'center',
      sortable: 'custom',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '已使用' : '未使用')
    },
    {
      prop: 'sortOrder',
      label: '排序',
      width: 70,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'updateTime',
      label: '出售时间',
      width: 175,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.updateTime)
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
      width: 120,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<CardSecret[]>([]);

  /** 当前编辑数据 */
  const current = ref<CardSecret | null>(null);

  /** 是否显示编辑弹窗 */
  const showEdit = ref(false);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageScreenCardSecrets({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: CardSecretParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ page: 1, where });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: CardSecret) => {
    current.value = row ?? null;
    showEdit.value = true;
  };

  /** 复制卡密内容 */
  const { copy } = useClipboard();

  const copyStrValue = async (value?: string) => {
    if (!value) {
      return;
    }
    try {
      await copy(value);
      EleMessage.success({ message: '已成功复制', plain: true });
    } catch {
      // 复制失败
    }
  };

  /** 丢入回收站 */
  const throwCard = (row: CardSecret) => {
    ElMessageBox.confirm('确定要删除此卡密吗？', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        throwCardSecret(row.cardSecretId)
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

  /** 批量彻底删除 */
  const removeBatch = () => {
    if (!selections.value.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm('确定要删除选中的卡密吗?', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeCardSecrets(selections.value.map((d) => d.cardSecretId))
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

  /** 修改卡密状态 */
  const editStatus = (checked: boolean, row: CardSecret) => {
    const status = checked ? 1 : 0;
    updateCardSecretStatus(row.cardSecretId, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>

<style lang="scss" scoped>
  .pro-card-secret-ellipsis {
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
