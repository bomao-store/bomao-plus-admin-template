<!-- 例如移动端小屏幕下一列显示, PC 尺寸下两列显示 -->
<template>
  <div style="padding: 12px">
    <el-descriptions
      :border="true"
      :column="mobile ? 1 : 2"
      class="detail-table"
    >
      <el-descriptions-item label="用户名">
        <div>{{ form.nickname }}</div>
      </el-descriptions-item>
      <el-descriptions-item label="用户账号">
        <div>{{ form.username }}</div>
      </el-descriptions-item>
      <el-descriptions-item label="性别">
        <div>{{ form.sex }}</div>
      </el-descriptions-item>
      <el-descriptions-item label="手机号">
        <div>{{ form.phone }}</div>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup>
  import { reactive } from 'vue';
  import { useMobile } from '@/utils/use-mobile';

  const { mobile } = useMobile();

  const form = reactive({
    username: 'admin',
    nickname: '管理员',
    sex: '男',
    phone: '12345678901'
  });
</script>

<style lang="scss" scoped>
  .detail-table :deep(td.el-descriptions__label.el-descriptions__cell) {
    width: 108px;
    text-align: right;
    font-weight: normal;
  }
</style>
