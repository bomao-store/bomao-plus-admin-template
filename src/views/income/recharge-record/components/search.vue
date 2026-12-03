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
              v-model.trim="form.rechargeId"
              placeholder="请输入订单号"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="支付方式">
            <el-select
              clearable
              filterable
              v-model="form.paymentType"
              placeholder="请选择支付方式"
            >
              <el-option
                v-for="item in paymentList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="订单时间">
            <el-date-picker
              type="datetimerange"
              value-format="YYYY-MM-DD HH:mm:ss"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              class="ele-fluid"
              v-model="dateRange"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="24" :md="8" :sm="24" :xs="24">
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
  import { listPayConfigs } from '@/api/settings/pay-config';
  import type { RechargeRecordParam } from '@/api/income/recharge-record/model';

  defineOptions({ name: 'RechargeRecordSearch' });

  /** 搜索表单 */
  interface SearchForm {
    email?: string;
    rechargeId?: string;
    paymentType?: string;
  }

  /** 搜索条件 */
  type SearchWhere = RechargeRecordParam & {
    createTimeStart?: string;
    createTimeEnd?: string;
  };

  const emit = defineEmits<{
    (e: 'search', where?: SearchWhere): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<SearchForm>({
    email: '',
    rechargeId: '',
    paymentType: void 0
  });

  /** 日期范围选择 */
  const dateRange = ref<[string, string] | null>(['', '']);

  /** 支付方式列表 */
  const paymentList = ref<{ value: string; label: string }[]>([]);

  /** 获取支付方式 */
  listPayConfigs()
    .then((list) => {
      paymentList.value = list.map((d) => ({
        value: d.driver ?? '',
        label: d.comment ?? d.driver ?? ''
      }));
    })
    .catch((e) => {
      EleMessage.error({ message: e.message, plain: true });
    });

  /** 搜索 */
  const search = () => {
    const [createTimeStart, createTimeEnd] = dateRange.value ?? [];
    emit('search', { ...form, createTimeStart, createTimeEnd } as SearchWhere);
  };

  /** 重置 */
  const reset = () => {
    resetFields();
    dateRange.value = ['', ''];
    search();
  };
</script>
