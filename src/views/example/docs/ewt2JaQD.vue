<template>
  <div style="padding: 12px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="投诉内容" prop="content">
        <el-input
          type="textarea"
          v-model="form.content"
          placeholder="请输入投诉内容"
        />
      </el-form-item>
      <el-form-item label="附件" prop="files">
        <file-upload ref="filesUploadRef" :limit="8" v-model="form.files" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="save">提交</el-button>
        <el-button type="primary" @click="setData">回显数据</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  // 引入二次封装的上传组件
  import FileUpload from '@/components/FileUpload/index.vue';

  // 表单实例
  const formRef = ref(null);

  // 表单数据
  const [form, _resetFields, assignFields] = useFormData({
    id: void 0,
    content: '',
    // 附件
    files: ''
  });

  // 表单验证规则
  const rules = reactive({
    content: [
      {
        required: true,
        message: '请输入投诉内容',
        type: 'string',
        trigger: 'blur'
      }
    ],
    files: [
      {
        required: true,
        message: '请上传现场附件',
        type: 'string',
        trigger: 'change'
      },
      {
        type: 'string',
        trigger: 'change',
        validator: (_rule, _value, callback) => {
          if (!filesUploadRef.value?.isDone?.()) {
            return callback(new Error('附件还未上传完毕'));
          }
          callback();
        }
      }
    ]
  });

  /** 现场附件上传组件 */
  const filesUploadRef = ref(null);

  /* 保存编辑 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      console.log(form);
    });
  };

  /* 回显数据 */
  const setData = () => {
    const data = {
      id: 1,
      content: '2栋楼下的路灯已经坏了几天了都没人来维修一下',
      files:
        '[{"url":"https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg","name":"c184eef391ae48dba87e3057e70238fb.jpg"},{"url":"https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg","name":"WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg"},{"url":"https://cdn.eleadmin.com/20200610/20200708224450.pdf","name":"20200708224450.pdf"}]'
    };
    assignFields(data);
    formRef.value?.clearValidate?.();
    // 这里后端的多文件上传不是再建一个关联表, 而是一个 varchar 字段存 json
    // 如果这种格式与自己的后端不一样可自行修改, 或者参考 FileUpload 组件再封装一个
  };
</script>
