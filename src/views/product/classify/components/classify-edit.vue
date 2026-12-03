<!-- 分类编辑弹窗 -->
<template>
  <ele-modal
    :width="380"
    :title="isUpdate ? '修改分类' : '添加分类'"
    :body-style="{ paddingBottom: '8px' }"
    :loading="loading"
    v-model="visible"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="90px"
      @submit.prevent=""
    >
      <el-form-item label="分类名称" prop="name">
        <el-input
          clearable
          :maxlength="50"
          placeholder="请输入分类名称"
          v-model="form.name"
        />
      </el-form-item>
      <el-form-item label="分类图标" prop="icon">
        <div style="width: 100%">
          <el-input
            clearable
            type="textarea"
            :maxlength="255"
            :rows="2"
            v-model="form.icon"
            placeholder="请输入/上传分类图标"
          />
          <image-upload
            :limit="1"
            v-model="form.icon"
            :item-style="{ width: '84px', height: '84px', margin: 0 }"
            :button-style="{ width: '84px', height: '84px', margin: 0 }"
          />
        </div>
      </el-form-item>
      <el-form-item label="排序号" prop="sortOrder">
        <el-input-number
          class="ele-fluid"
          :min="0"
          :max="99999"
          placeholder="请输入排序号"
          v-model="form.sortOrder"
        />
      </el-form-item>
      <el-form-item label="分类状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio :value="0">下架分类</el-radio>
          <el-radio :value="1">上架分类</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">
        确定
      </el-button>
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import ImageUpload from '@/components/ImageUpload/index.vue';
  import { useFormData } from '@/utils/use-form-data';
  import { addClassify, updateClassify } from '@/api/product/classify';
  import type { Classify } from '@/api/product/classify/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Classify | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  /** 弹窗是否打开 */
  const visible = defineModel<boolean>('visible', { default: false });

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 是否是修改 */
  const isUpdate = ref(false);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单数据 */
  const [form, resetFields, assignFields] = useFormData<Classify>({
    classifyId: void 0,
    name: '',
    icon: '',
    status: 0,
    sortOrder: 1000
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    name: [
      {
        required: true,
        message: '请输入分类名称',
        type: 'string',
        trigger: 'blur'
      }
    ],
    icon: [
      {
        required: true,
        message: '请上传分类图标',
        type: 'string',
        trigger: 'blur'
      }
    ],
    sortOrder: [
      {
        required: true,
        message: '请输入排序',
        type: 'number',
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

  /** 保存编辑 */
  const save = () => {
    if (!formRef.value) {
      return;
    }
    formRef.value
      .validate()
      .then(() => {
        loading.value = true;
        const saveOrUpdate = isUpdate.value ? updateClassify : addClassify;
        saveOrUpdate(form)
          .then((msg) => {
            loading.value = false;
            EleMessage.success({ message: msg, plain: true });
            updateVisible(false);
            emit('done');
          })
          .catch((e) => {
            loading.value = false;
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  /** 更新visible */
  const updateVisible = (value: boolean) => {
    visible.value = value;
  };

  /** 弹窗打开关闭监听 */
  watch(visible, (value) => {
    if (value) {
      if (props.data) {
        assignFields(props.data);
        isUpdate.value = true;
      } else {
        isUpdate.value = false;
      }
    } else {
      resetFields();
      formRef.value?.clearValidate();
    }
  });
</script>
