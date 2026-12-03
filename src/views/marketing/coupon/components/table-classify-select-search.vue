<template>
  <div style="max-width: 360px">
    <el-space>
      <el-select
        filterable
        clearable
        style="width: 130px"
        placeholder="请选择分类"
        v-model="where.classifyId"
        @change="search"
      >
        <el-option
          v-for="item in classifyList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-input
        clearable
        style="width: 165px"
        placeholder="输入关键字搜索"
        v-model="where.name"
        :prefix-icon="SearchOutlined"
        @change="search"
      />
    </el-space>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { SearchOutlined } from '@/components/icons';
  import { listClassifys } from '@/api/product/classify';
  import type { ProductParam } from '@/api/product/product/model';

  const emit = defineEmits<{
    (e: 'search', where: ProductParam): void;
  }>();

  /** 商品分类 */
  const classifyList = ref<{ value?: number; label?: string }[]>([]);

  /** 搜索表单 */
  const where = reactive<ProductParam>({
    shippingType: 0,
    classifyId: void 0,
    name: ''
  });

  /** 获取分类数据 */
  listClassifys()
    .then((list) => {
      classifyList.value = list.map((d) => {
        return {
          value: d.classifyId,
          label: d.name
        };
      });
    })
    .catch((e) => {
      EleMessage.error({ message: e.message, plain: true });
    });

  /** 搜索 */
  const search = () => {
    emit('search', { ...where });
  };
</script>
