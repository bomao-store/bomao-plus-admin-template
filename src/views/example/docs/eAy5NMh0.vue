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
      <el-form-item label="现场照片" prop="images">
        <image-upload ref="imagesUploadRef" :limit="3" v-model="form.images" />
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
  import ImageUpload from '@/components/ImageUpload/index.vue';

  // 表单实例
  const formRef = ref(null);

  // 表单数据
  const [form, _resetFields, assignFields] = useFormData({
    id: void 0,
    content: '',
    images: '' // 现场照片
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
    images: [
      {
        required: true,
        message: '请上传现场照片',
        type: 'string',
        trigger: 'change'
      },
      {
        type: 'string',
        trigger: 'change',
        validator: (_rule, _value, callback) => {
          if (!imagesUploadRef.value?.isDone?.()) {
            return callback(new Error('现场照片还未上传完毕'));
          }
          callback();
        }
      }
    ]
  });

  /** 现场照片上传组件 */
  const imagesUploadRef = ref(null);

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
      images:
        '["https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg","https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg"]'
    };
    assignFields(data);
    formRef.value?.clearValidate?.();
    // 这里后端的多图上传不是再建一个关联表, 而是与单图上传一样一个 varchar 字段存 json
    // 如果这种格式与自己的后端不一样可自行修改, 或者参考 ImageUpload 组件再封装一个
  };
</script>
