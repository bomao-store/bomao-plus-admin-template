<template>
  <div style="padding: 12px">
    <ele-modal form :width="460" v-model="visible" title="添加角色">
      <el-form label-width="78px">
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
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="onSave">保存</el-button>
      </template>
    </ele-modal>
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const visible = ref(false);

  const form = reactive({
    roleName: '',
    comments: ''
  });

  const onSave = () => {
    console.log(form);
    visible.value = false;
  };
</script>
