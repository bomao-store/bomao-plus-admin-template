<!-- 搜索表单 -->
<template>
  <ele-card search-form>
    <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="订单号">
            <el-input
              clearable
              v-model.trim="form.orderId"
              placeholder="请输入订单号"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="下单者">
            <el-input
              clearable
              v-model.trim="form.lowerEmail"
              placeholder="请输入用户邮箱"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="邀请人">
            <el-input
              clearable
              v-model.trim="form.superiorEmail"
              placeholder="请输入邀请人"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="24" :xs="24">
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
  import type { RebateRecordParam } from '@/api/member/rebate-record/model';

  const props = defineProps<{
    /** 默认搜索条件 */
    where?: RebateRecordParam;
  }>();

  const emit = defineEmits<{
    (e: 'search', where?: RebateRecordParam): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<RebateRecordParam>({
    superiorEmail: void 0,
    lowerEmail: void 0,
    orderId: void 0,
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
