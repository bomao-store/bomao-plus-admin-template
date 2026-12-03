<!-- 此示例为自定义提交和回显的格式为 url 字符串逗号分割的格式 -->
<template>
  <div style="padding: 12px">
    <el-form ref="formRef" :model="form" :rules="rules">
      <el-form-item label="投诉内容" prop="content">
        <el-input :rows="4" type="textarea" v-model="form.content" />
      </el-form-item>
      <el-form-item label="联系方式" prop="contact">
        <el-input placeholder="请输入联系方式" v-model="form.contact" />
      </el-form-item>
      <el-form-item label="现场照片" prop="images">
        <common-upload :limit="3" v-model="form.images" accept="image/*" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
        <el-button @click="handleSetData">回显</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
  import { ref, reactive, nextTick } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import CommonUpload from '@/components/CommonUpload/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表单组件 */
  const formRef = ref(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData({
    complaintId: void 0, // 投诉id
    content: '', // 投诉内容
    contact: '', // 联系方式
    images: [] // 现场照片, 格式为 CommonUpload 组件需要的数组格式
  });

  /** 表单验证规则 */
  const rules = reactive({
    content: [{ required: true, message: '请输入投诉内容', trigger: 'blur' }],
    images: [
      {
        trigger: 'change',
        validator: (_rule, value, callback) => {
          if (value && value.some((item) => item.status !== 'done')) {
            return callback(new Error('现场照片还未上传完毕'));
          }
          callback();
        }
      }
    ]
  });

  /** 提交表单 */
  const handleSubmit = () => {
    formRef.value?.validate?.((valid) => {
      if (valid) {
        console.log('表单验证通过:', form);
        // 例如接口需要 url 字符串逗号分割的格式可以这样处理后传给接口
        const data = {
          ...form,
          images: form.images.map((item) => item.url).join(',')
        };
        console.log('传给接口的数据:', data);
        // 处理后 images 就是 url 字符串逗号分割的格式
      }
    });
  };

  /** 回显表单 */
  const handleSetData = () => {
    // result 即接口返回的数据, 赋值给表单前需要处理一下格式
    const result = {
      complaintId: 1, // 投诉id
      content: '2栋楼下的路灯已经坏了几天了都没人来维修一下', // 投诉内容
      contact: '12345678901', // 联系方式
      // 现场照片, 接口返回的是字符串逗号分割的格式
      images:
        'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg,https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg'
    };
    assignFields({
      ...result,
      // 赋值表单的时候处理为 CommonUpload 组件需要的数组格式
      images: result.images.split(',').map((item, index) => {
        return {
          key: index, // key
          url: item, // 文件地址
          status: 'done' // 上传状态
        };
      })
    });
    nextTick(() => {
      formRef.value?.clearValidate?.();
    });
  };
</script>
