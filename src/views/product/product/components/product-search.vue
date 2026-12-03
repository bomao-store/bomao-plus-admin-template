<!-- 搜索表单 -->
<template>
  <ele-card search-form>
    <el-form label-width="80px" @keyup.enter="search" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="选择分类">
            <el-select
              clearable
              filterable
              v-model="form.classifyId"
              placeholder="请选择商品分类"
            >
              <el-option
                v-for="item in classifyList"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="商品名称">
            <el-input
              clearable
              v-model.trim="form.name"
              placeholder="请输入商品名称"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="12" :md="8" :sm="24" :xs="24">
          <el-form-item label-width="0px">
            <btn-items
              :wrap="false"
              :items="[
                { preset: 'search', onClick: () => search() },
                { preset: 'reset', onClick: () => reset() }
              ]"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </ele-card>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import type { ProductParam } from '@/api/product/product/model';
  import { listClassifys } from '@/api/product/classify';

  interface ClassifyOption {
    value?: number;
    label?: string;
  }

  const emit = defineEmits<{
    (e: 'search', where?: ProductParam): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<ProductParam>({
    productId: void 0,
    classifyId: void 0,
    name: ''
  });

  /** 商品分类 */
  const classifyList = ref<ClassifyOption[]>([]);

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

  /** 搜索 */
  const search = () => {
    emit('search', { ...form });
  };

  /** 重置 */
  const reset = () => {
    resetFields();
    search();
  };
</script>
