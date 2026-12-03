<template>
  <div style="max-width: 360px">
    <el-space>
      <el-select
        clearable
        filterable
        v-model="where.classifyId"
        placeholder="请选择分类"
        style="width: 130px"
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
        v-model.trim="where.name"
        placeholder="输入关键字搜索"
        style="width: 165px"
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

  /** 查询商品分类 */
  listClassifys()
    .then((list) => {
      classifyList.value = list.map((d) => ({
        value: d.classifyId,
        label: d.name
      }));
    })
    .catch((e) => {
      EleMessage.error({ message: e.message, plain: true });
    });

  /** 搜索表单 */
  const where = reactive<ProductParam>({
    shippingType: 0,
    classifyId: void 0,
    name: ''
  });

  /** 搜索 */
  const search = () => {
    emit('search', { ...where });
  };
</script>
