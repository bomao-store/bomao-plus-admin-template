<!-- 搜索表单 -->
<template>
  <ele-card search-form>
    <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="兑换码">
            <el-input
              clearable
              v-model.trim="form.content"
              placeholder="请输入兑换码"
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
  import { useFormData } from '@/utils/use-form-data';
  import type { VoucherParam } from '@/api/marketing/voucher/model';

  /** 搜索条件 */
  type VoucherSearchParam = VoucherParam;

  const props = defineProps<{
    /** 默认搜索条件 */
    where?: VoucherParam;
  }>();

  const emit = defineEmits<{
    (e: 'search', where?: VoucherParam): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<VoucherSearchParam>({
    content: void 0,
    status: void 0,
    ...props.where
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
