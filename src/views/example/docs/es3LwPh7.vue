<template>
  <div style="padding: 12px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="真实姓名" prop="realName">
        <el-input v-model="form.realName" placeholder="请输入真实姓名" />
      </el-form-item>
      <el-form-item label="身份证正面" prop="idCardImg1">
        <!-- 单选的使用场景, 就像普通输入框一样简单, 只需一个 v-model -->
        <image-upload
          :limit="1"
          v-model="form.idCardImg1"
          :item-style="{ width: '260px', height: '160px', margin: 0 }"
          :button-style="{ width: '260px', height: '160px', margin: 0 }"
        />
      </el-form-item>
      <el-form-item label="身份证反面" prop="idCardImg2">
        <image-upload
          :limit="1"
          v-model="form.idCardImg2"
          :item-style="{ width: '260px', height: '160px', margin: 0 }"
          :button-style="{ width: '260px', height: '160px', margin: 0 }"
        />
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
  // 引入二次封装的上传组件(位于 src/components/ImageUpload 中)
  import ImageUpload from '@/components/ImageUpload/index.vue';

  // 表单实例
  const formRef = ref(null);

  // 表单数据
  const [form, _resetFields, assignFields] = useFormData({
    id: void 0,
    realName: '',
    idCardImg1: '', // 身份证正面
    idCardImg2: '' // 身份证反面
  });

  // 表单验证规则
  const rules = reactive({
    realName: [
      {
        required: true,
        message: '请输入真实姓名',
        type: 'string',
        trigger: 'blur'
      }
    ],
    idCardImg1: [
      {
        required: true,
        message: '请上传身份证正面',
        type: 'string',
        trigger: 'change'
      }
    ],
    idCardImg2: [
      {
        required: true,
        message: '请上传身份证反面',
        type: 'string',
        trigger: 'change'
      }
    ]
  });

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
    // 单选时回显也和普通输入框一样赋值一个字符串即可
    const data = {
      id: 1,
      realName: '张三',
      idCardImg1:
        'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg',
      idCardImg2:
        'https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg'
    };
    assignFields(data);
    formRef.value?.clearValidate?.();
  };
</script>
