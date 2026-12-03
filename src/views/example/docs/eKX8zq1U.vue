<template>
  <div style="padding: 12px">
    <ele-drawer v-model="visible" title="修改角色" :size="640">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="form.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            type="textarea"
            v-model="form.comments"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button>取消</el-button>
        <el-button type="primary">保存</el-button>
      </template>
    </ele-drawer>
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  // 抽屉是否打开
  const visible = ref(false);

  // 表单数据
  const form = reactive({
    roleName: '',
    comments: ''
  });

  // 表单验证规则
  const rules = reactive({
    roleName: [
      {
        required: true,
        message: '请输入角色名称',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });
</script>
