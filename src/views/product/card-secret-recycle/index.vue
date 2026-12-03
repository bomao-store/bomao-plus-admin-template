<template>
  <ele-page hide-footer flex-table="auto">
    <card-secret-search @search="(where) => reload(where)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="cardSecretId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200, 500] }"
        v-model:selections="selections"
        cache-key="proProductCardSecretRecycleTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                title: '彻底删除卡密',
                icon: DeleteOutlined,
                props: { type: 'danger' },
                onClick: () => removeBatch()
              },
              {
                title: '清理全部卡密',
                icon: DeleteOutlined,
                props: { type: 'danger' },
                onClick: () => removeClenaAll()
              },
              {
                title: '恢复卡密',
                icon: RecoverOutlined,
                props: { type: 'primary' },
                onClick: () => recoverBatch()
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
              <div v-if="row.skuName || row.categoryName"
                >规格: {{ row.skuName || row.categoryName }}</div
              >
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
                title: '恢复卡密',
                icon: RecoverOutlined,
                onClick: () => recover(row)
              },
              {
                title: '彻底删除',
                danger: true,
                onClick: () => remove(row)
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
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
  import { DeleteOutlined, RecoverOutlined } from '@/components/icons';
  import CardSecretSearch from './components/card-secret-search.vue';
  import {
    pageCardSecretRecycles,
    recoverCardSecret,
    recoverCardSecrets,
    removeCardSecret,
    removeCardSecrets,
    removeClenaAlls,
    updateCardSecretStatus
  } from '@/api/product/card-secret';
  import type {
    CardSecret,
    CardSecretParam
  } from '@/api/product/card-secret/model';
  import { formatDateTime } from '../utils';

  defineOptions({ name: 'ProductCardSecretRecycle' });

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
      width: 220,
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
      width: 170,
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
      label: '卡密排序',
      width: 100,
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
      width: 140,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<CardSecret[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageCardSecretRecycles({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: CardSecretParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ page: 1, where });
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

  /** 彻底删除单个 */
  const remove = (row: CardSecret) => {
    ElMessageBox.confirm('确定要删除此卡密吗？', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeCardSecret(row.cardSecretId)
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

  /** 清理全部卡密 */
  const removeClenaAll = () => {
    ElMessageBox.confirm('确定要清理回收站中全部卡密吗?', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeClenaAlls()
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

  /** 恢复单个 */
  const recover = (row: CardSecret) => {
    ElMessageBox.confirm('确定要恢复此卡密吗？', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        recoverCardSecret(row.cardSecretId)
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

  /** 批量恢复 */
  const recoverBatch = () => {
    if (!selections.value.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm('确定要恢复选中的卡密吗?', '提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        recoverCardSecrets(selections.value.map((d) => d.cardSecretId))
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
