<!-- 轮播图编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="680"
    :title="isUpdate ? '编辑轮播图' : '新增轮播图'"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="90px"
      @submit.prevent=""
    >
      <el-form-item label="标题" prop="title">
        <el-input
          clearable
          :maxlength="255"
          v-model="form.title"
          placeholder="请输入轮播图标题"
        />
      </el-form-item>
      <el-form-item label="副标题" prop="subtitle">
        <el-input
          clearable
          :maxlength="255"
          v-model="form.subtitle"
          placeholder="请输入副标题"
        />
      </el-form-item>
      <el-form-item label="描述" prop="info">
        <el-input
          type="textarea"
          :maxlength="500"
          :autosize="{ minRows: 3, maxRows: 5 }"
          v-model="form.info"
          placeholder="请输入描述"
        />
      </el-form-item>
      <el-form-item label="图片" prop="image">
        <div style="width: 100%">
          <el-input
            clearable
            :maxlength="500"
            v-model="form.image"
            placeholder="请输入/上传轮播图片"
            style="margin-bottom: 8px"
          />
          <image-upload
            :limit="1"
            v-model="form.image"
            :item-style="{ width: '120px', height: '68px', margin: 0 }"
            :button-style="{ width: '120px', height: '68px', margin: 0 }"
          />
        </div>
      </el-form-item>
      <el-form-item label="跳转链接" prop="link">
        <el-input
          clearable
          :maxlength="500"
          v-model="form.link"
          placeholder="站内路径，如 /product/xxx，或完整 https 地址"
        />
      </el-form-item>
      <el-form-item label="排序" prop="sortNumber">
        <el-input-number
          :min="0"
          :max="99999"
          v-model="form.sortNumber"
          placeholder="请输入排序"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio :value="0">禁用</el-radio>
          <el-radio :value="1">启用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => handleCancel() },
          { preset: 'save', onClick: () => save() }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import ImageUpload from '@/components/ImageUpload/index.vue';
  import { useFormData } from '@/utils/use-form-data';
  import { addCarousel, updateCarousel } from '@/api/content/carousel';
  import type { Carousel } from '@/api/content/carousel/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Carousel | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 是否是修改 */
  const isUpdate = ref(false);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Carousel>({
    id: void 0,
    title: '',
    subtitle: '',
    info: '',
    image: '',
    link: '',
    sortNumber: 0,
    status: 1
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    title: [
      {
        required: true,
        message: '请输入轮播图标题',
        type: 'string',
        trigger: 'blur'
      }
    ],
    image: [
      {
        required: true,
        message: '请输入或上传轮播图片',
        type: 'string',
        trigger: 'blur'
      }
    ],
    sortNumber: [
      {
        required: true,
        message: '请输入排序',
        type: 'number',
        trigger: 'change'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择状态',
        type: 'number',
        trigger: 'change'
      }
    ]
  });

  /** 关闭弹窗 */
  const handleCancel = () => {
    closeModal();
  };

  /** 保存 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      const saveOrUpdate = isUpdate.value ? updateCarousel : addCarousel;
      saveOrUpdate(form)
        .then((msg) => {
          loading.value = false;
          EleMessage.success({ message: msg, plain: true });
          emit('done');
          handleCancel();
        })
        .catch((e) => {
          loading.value = false;
          EleMessage.error({ message: e.message, plain: true });
        });
    });
  };

  /** 修改赋值 */
  if (props.data) {
    assignFields(props.data);
    isUpdate.value = true;
  }
</script>
