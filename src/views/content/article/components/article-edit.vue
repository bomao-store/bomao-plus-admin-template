<!-- 文章编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="1000"
    :title="isUpdate ? '编辑文章' : '发布文章'"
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
        <el-col :md="8" :sm="24" :xs="24">
          <el-form-item label="选择类别" prop="categoryId">
            <el-select
              clearable
              placeholder="请选择分类"
              v-model="form.categoryId"
            >
              <el-option
                v-for="item in categoryList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="标题" prop="title">
            <el-input clearable v-model="form.title" placeholder="请输入标题" />
            <div style="margin-top: 8px">
              <ai-polish-button
                scene="article"
                field="article_title"
                :text="form.title"
                @update:text="(value) => (form.title = value)"
              />
            </div>
          </el-form-item>
          <el-row :gutter="16">
            <el-col :md="12" :sm="12" :xs="24">
              <el-form-item label="是否置顶" prop="isPinned">
                <el-radio-group v-model="form.isPinned">
                  <el-radio :value="1">置顶</el-radio>
                  <el-radio :value="0">下沉</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :md="12" :sm="12" :xs="24">
              <el-form-item label="是否上架" prop="status">
                <el-radio-group v-model="form.status">
                  <el-radio :value="1">上架</el-radio>
                  <el-radio :value="0">下架</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
        </el-col>
        <el-col :md="8" :sm="24" :xs="24">
          <el-form-item label="开启视频" prop="isVideo">
            <el-radio-group v-model="form.isVideo">
              <el-radio :value="1">开启</el-radio>
              <el-radio :value="0">关闭</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="摘要" prop="summary">
            <el-input
              :rows="4"
              type="textarea"
              v-model="form.summary"
              placeholder="请输入摘要"
            />
            <div style="margin-top: 8px">
              <ai-polish-button
                scene="article"
                field="article_summary"
                :text="form.summary"
                @update:text="(value) => (form.summary = value)"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col :md="8" :sm="24" :xs="24">
          <el-row :gutter="16">
            <el-col :md="12" :sm="12" :xs="24">
              <el-form-item label="封面" prop="cover">
                <image-upload
                  :limit="1"
                  v-model="form.cover"
                  :item-style="{ width: '84px', height: '84px', margin: 0 }"
                  :button-style="{ width: '84px', height: '84px', margin: 0 }"
                />
              </el-form-item>
            </el-col>
            <el-col :md="12" :sm="12" :xs="24">
              <el-form-item label="视频封面" prop="videoCover">
                <image-upload
                  :limit="1"
                  v-model="form.videoCover"
                  :item-style="{ width: '84px', height: '84px', margin: 0 }"
                  :button-style="{ width: '84px', height: '84px', margin: 0 }"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="视频" prop="videoUrl">
            <div
              style="display: flex; align-items: center; gap: 12px; width: 100%"
            >
              <el-input
                clearable
                style="flex: 1"
                v-model="form.videoUrl"
                placeholder="请上传视频文件"
              />
              <el-upload
                :show-file-list="false"
                accept="video/*"
                :http-request="handleVideoUpload"
              >
                <el-button :icon="UploadOutlined">上传视频</el-button>
              </el-upload>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="文章内容" prop="content">
        <byte-md-editor
          v-model="form.content"
          height="480px"
          :config="editorConfig"
        />
        <div style="margin-top: 8px">
          <ai-polish-button
            scene="article"
            field="article_content"
            :text="form.content"
            @update:text="(value) => (form.content = value)"
          />
        </div>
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
  import { onMounted, reactive, ref, watch } from 'vue';
  import type {
    FormInstance,
    FormRules,
    UploadRequestOptions
  } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import ByteMdEditor from '@/components/ByteMdEditor/index.vue';
  import AiPolishButton from '@/components/AiPolishButton/index.vue';
  import ImageUpload from '@/components/ImageUpload/index.vue';
  import { UploadOutlined } from '@/components/icons';
  import { useFormData } from '@/utils/use-form-data';
  import { uploadEditorImages } from '@/utils/upload-image';
  import { getUploadConfig, uploadFile } from '@/api/system/file';
  import { addArticle, updateArticle } from '@/api/content/article';
  import type { Article } from '@/api/content/article/model';
  import { listArticleCategorys } from '@/api/content/article-category';
  import type { ArticleCategory } from '@/api/content/article-category/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Article | null;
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

  /** 分类列表 */
  const categoryList = ref<ArticleCategory[]>([]);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Article>({
    id: void 0,
    categoryId: void 0,
    isPinned: 0,
    title: '',
    summary: '',
    content: '',
    cover: '',
    status: 1,
    isVideo: 0,
    videoCover: '',
    videoUrl: '',
    tags: [],
    initValue: []
  });

  // 已填写视频地址时自动开启视频播放，避免上传后忘记切换「开启视频」
  watch(
    () => form.videoUrl,
    (url) => {
      if (url) {
        form.isVideo = 1;
      }
    },
    { immediate: true }
  );

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    categoryId: [
      {
        required: true,
        message: '请选择类别',
        type: 'number',
        trigger: 'change'
      }
    ],
    title: [
      {
        required: true,
        message: '请输入标题',
        type: 'string',
        trigger: 'blur'
      }
    ],
    summary: [
      {
        required: true,
        message: '请输入摘要',
        type: 'string',
        trigger: 'blur'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择是否上架',
        type: 'number',
        trigger: 'change'
      }
    ],
    isPinned: [
      {
        required: true,
        message: '请选择是否置顶',
        type: 'number',
        trigger: 'change'
      }
    ],
    content: [
      {
        required: true,
        message: '请输入内容',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });

  /** 编辑器配置 */
  const editorConfig = reactive({
    uploadImages: uploadEditorImages
  });

  /** 上传视频 */
  const handleVideoUpload = (options: UploadRequestOptions) => {
    const loading = EleMessage.loading({
      message: '视频上传中..',
      plain: true
    });
    getUploadConfig()
      .then((config) => {
        const maxBytes = config.maxUploadMB * 1024 * 1024;
        if (config.maxUploadMB > 0 && options.file.size > maxBytes) {
          const message = `视频大小不能超过${config.maxUploadMB}MB`;
          loading.close();
          EleMessage.error({ message, plain: true });
          options.onError?.(new Error(message));
          return;
        }
        return uploadFile(options.file, void 0, options.file.name)
          .then((res) => {
            loading.close();
            form.videoUrl = res.url;
            EleMessage.success({ message: '上传成功！', plain: true });
            options.onSuccess?.(res);
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
            options.onError?.(e);
          });
      })
      .catch((e) => {
        loading.close();
        EleMessage.error({ message: e.message, plain: true });
        options.onError?.(e);
      });
  };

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
      const saveOrUpdate = isUpdate.value ? updateArticle : addArticle;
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

  /** 查询分类列表 */
  onMounted(() => {
    listArticleCategorys()
      .then((list) => {
        categoryList.value = list;
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  });

  /** 修改赋值 */
  if (props.data) {
    assignFields(props.data);
    isUpdate.value = true;
  }
</script>
