<!-- 文章类别编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="740"
    :title="isUpdate ? '修改类别' : '新增类别'"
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
      <el-row :gutter="16">
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item label="类别名称" prop="name">
            <el-input
              clearable
              :maxlength="100"
              v-model="form.name"
              placeholder="请输入类别名称"
            />
          </el-form-item>
          <el-form-item label="简介" prop="summary">
            <el-input
              :rows="4"
              type="textarea"
              :maxlength="160"
              v-model="form.summary"
              placeholder="请输入分类简介"
            />
          </el-form-item>
          <el-form-item label="唯一别名" prop="alias">
            <el-input
              clearable
              :maxlength="100"
              v-model="form.alias"
              placeholder="请输入类别名称"
            />
          </el-form-item>
          <el-form-item label="分类排序" prop="sortNumber">
            <el-input-number
              :min="0"
              :max="99999"
              class="ele-fluid"
              v-model="form.sortNumber"
              placeholder="请输入分类排序"
              controls-position="right"
            />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item label="分类头像" prop="cover">
            <image-upload :limit="1" v-model="form.cover" />
          </el-form-item>
          <el-form-item label="是否显示" prop="status">
            <el-switch
              :active-value="1"
              :inactive-value="0"
              active-text="显示"
              inactive-text="关闭"
              v-model="form.status"
            />
          </el-form-item>
        </el-col>
      </el-row>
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
  import {
    addArticleCategory,
    updateArticleCategory
  } from '@/api/content/article-category';
  import type { ArticleCategory } from '@/api/content/article-category/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: ArticleCategory | null;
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
  const [form, _resetFields, assignFields] = useFormData<ArticleCategory>({
    id: void 0,
    name: '',
    summary: '',
    cover: '',
    alias: '',
    status: 0,
    sortNumber: 1000
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    name: [
      {
        required: true,
        message: '请输入类别名称',
        type: 'string',
        trigger: 'blur'
      }
    ],
    summary: [
      {
        required: true,
        message: '请输入类别简介',
        type: 'string',
        trigger: 'blur'
      }
    ],
    alias: [
      {
        required: true,
        message: '请输入类别别名',
        type: 'string',
        trigger: 'blur'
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

  /** 保存编辑 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      const saveOrUpdate = isUpdate.value
        ? updateArticleCategory
        : addArticleCategory;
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
