<template>
  <div style="padding: 16px 16px 0 16px">
    <el-form :model="form" :rules="rules" label-width="80px">
      <el-form-item label="用户名" prop="nickname">
        <el-input v-model="form.nickname" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item label="性别" prop="sex">
        <!-- 使用字典组件直接渲染为性别的下拉选择框 -->
        <dict-data code="sex" v-model="form.sex" placeholder="请选择性别" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
  import { reactive } from 'vue';

  // 表单数据
  const form = reactive({
    nickname: '',
    sex: void 0
  });

  // 表单验证规则
  const rules = reactive({
    nickname: [
      {
        required: true,
        message: '请输入用户名',
        type: 'string',
        trigger: 'blur'
      }
    ],
    sex: [
      {
        required: true,
        message: '请选择性别',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });
</script>
