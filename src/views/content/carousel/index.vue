<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :pagination="{ pageSize: 10, pageSizes: [10, 20, 50] }"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        cache-key="ContentCarouselTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'add',
                title: '新增轮播图',
                onClick: () => openEdit()
              },
              { preset: 'del', onClick: () => remove() }
            ]"
          />
        </template>
        <template #image="{ row }">
          <el-image
            v-if="row.image"
            :src="row.image"
            fit="cover"
            :preview-src-list="[row.image]"
            preview-teleported
            style="width: 88px; height: 50px; border-radius: 4px"
          />
          <span v-else style="color: var(--el-text-color-placeholder)">-</span>
        </template>
        <template #link="{ row }">
          <el-link
            v-if="row.link"
            type="primary"
            underline="never"
            :href="row.link"
            target="_blank"
          >
            {{ row.link }}
          </el-link>
          <span v-else style="color: var(--el-text-color-placeholder)">-</span>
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
              { preset: 'edit', onClick: () => openEdit(row) },
              { preset: 'del', onClick: () => remove(row) }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    DatasourceFunction,
    Columns
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    pageCarousels,
    removeCarousel,
    removeCarousels,
    updateCarouselStatus
  } from '@/api/content/carousel';
  import type { Carousel } from '@/api/content/carousel/model';

  defineOptions({ name: 'ContentCarousel' });

  const { openModal } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 表格选中数据 */
  const selections = ref<Carousel[]>([]);

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center',
      showOverflowTooltip: false
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      prop: 'image',
      label: '图片',
      width: 120,
      align: 'center',
      slot: 'image',
      showOverflowTooltip: false
    },
    {
      prop: 'title',
      label: '标题',
      minWidth: 160
    },
    {
      prop: 'subtitle',
      label: '副标题',
      minWidth: 140
    },
    {
      prop: 'info',
      label: '描述',
      minWidth: 180
    },
    {
      prop: 'link',
      label: '跳转链接',
      minWidth: 180,
      slot: 'link'
    },
    {
      prop: 'sortNumber',
      label: '排序',
      width: 90,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '启用' : '禁用')
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 170,
      align: 'center',
      sortable: 'custom',
      formatter: (row) =>
        row.createTime
          ? dayjs(row.createTime).format('YYYY-MM-DD HH:mm:ss')
          : ''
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

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageCarousels({ ...where, ...orders, ...pages });
  };

  /** 刷新表格 */
  const reload = () => {
    selections.value = [];
    tableRef.value?.reload?.({ page: 1 });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Carousel) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/carousel-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除 */
  const remove = (row?: Carousel) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      `确定要删除“${rows.map((d) => d.title).join(', ')}”吗?`,
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        const request = row
          ? removeCarousel(row.id)
          : removeCarousels(rows.map((d) => d.id));
        request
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

  /** 修改状态 */
  const editStatus = (checked: boolean, row: Carousel) => {
    const status = checked ? 1 : 0;
    updateCarouselStatus(row.id, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>
