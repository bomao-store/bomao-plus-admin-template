<!-- 搜索表单 -->
<template>
  <ele-card search-form>
    <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="用户邮箱">
            <el-input
              clearable
              v-model.trim="form.email"
              placeholder="请输入用户邮箱"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="订单号">
            <el-input
              clearable
              v-model.trim="form.agentOrderId"
              placeholder="请输入订单号"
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
  import type { AgentOrdersParam } from '@/api/member/agent-orders/model';

  /** 搜索表单 */
  interface SearchForm {
    email?: string;
    agentOrderId?: string;
  }

  const props = defineProps<{
    /** 默认搜索条件 */
    where?: AgentOrdersParam;
  }>();

  const emit = defineEmits<{
    (e: 'search', where?: AgentOrdersParam): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<SearchForm>({
    email: props.where?.email ?? '',
    agentOrderId:
      props.where?.agentOrderId != null ? String(props.where.agentOrderId) : ''
  });

  /** 搜索 */
  const search = () => {
    emit('search', { ...form } as AgentOrdersParam);
  };

  /** 重置 */
  const reset = () => {
    resetFields();
    search();
  };
</script>
