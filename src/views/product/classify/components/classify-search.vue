<!-- 搜索表单 -->
<template>
  <ele-card search-form>
    <el-form label-width="80px" @keyup.enter="search" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="分类名称">
            <el-input
              clearable
              v-model.trim="form.name"
              placeholder="请输入分类名称"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="12" :md="8" :sm="12" :xs="24">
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
  import { useFormData } from '@/utils/use-form-data';
  import type { ClassifyParam } from '@/api/product/classify/model';

  const emit = defineEmits<{
    (e: 'search', where?: ClassifyParam): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<ClassifyParam>({
    classifyId: void 0,
    name: '',
    icon: '',
    status: void 0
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
