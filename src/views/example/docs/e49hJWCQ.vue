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
  import { ref, reactive } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import CommonUpload from '@/components/CommonUpload/index.vue';
  import { listFiles } from '@/api/system/file';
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
        // 例如接口需要文件 id 数组格式可以这样处理后传给接口
        const data = {
          ...form,
          images: form.images.map((item) => item.response.id)
        };
        console.log('传给接口的数据:', data);
        // 处理后 images 就是文件 id 数组格式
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
      // 现场照片, 接口返回的是文件 id 数组格式
      images: [169, 155]
    };
    assignFields({
      ...result,
      // 赋值表单的时候 images 可以先为空
      images: []
    });
    // 然后根据文件 id 查询查询文件数据后再单独赋值 images
    listFiles({
      ids: result.images
    })
      .then((res) => {
        // 赋值 images 时要处理为 CommonUpload 组件需要的数组格式
        form.images = res.map((item) => {
          return {
            key: item.id, // 文件 id
            name: item.name, // 文件名称
            url: item.url, // 文件地址
            status: 'done', // 上传状态
            response: item // 文件原始数据, 用于提交的时候获取文件 id
          };
        });
      })
      .catch((e) => {
        console.error(e);
      });
  };

  /** 注意检查 CommonUpload 中是否保存了文件 id 等数据到 response 字段中 */
  /* 检查 src/components/CommonUpload/index.vue 中 uploadFile 位置代码
    <template>
        <EleUploadList ......省略其它代码</EleUploadList>
    </template>
    <script setup>
        //......省略其它代码
        const handleItemUpload = (data, retry) => {
            //......省略其它代码
            uploadFile(data.file, { ......省略其它代码 }).then((res) => {
                item.progress = 100;
                item.status = 'done';
                item.url = res.url;
                // 这里添加下面这行代码, 将接口数据保存到 response 中用于获取文件 id
                item.response = res;
            }).catch((e) => {
                item.status = 'exception';
                EleMessage.error(e.message);
            });
        };
        //......省略其它代码
    */
</script>
