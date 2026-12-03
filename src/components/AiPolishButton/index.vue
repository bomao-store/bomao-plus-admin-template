<!-- AI 单字段润色按钮：先预览结果，确认后再替换 -->
<template>
  <el-button
    size="small"
    type="primary"
    plain
    :loading="loading"
    :disabled="disabled || !text?.trim()"
    @click="polish"
  >
    AI润色
  </el-button>
  <el-dialog
    v-model="previewVisible"
    title="AI润色结果"
    width="720px"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
  >
    <div class="ai-polish-tip">
      请检查润色后的内容。点击“替换原文”后才会修改当前字段，取消则保留原内容。
    </div>
    <el-input
      v-model="previewContent"
      class="ai-polish-preview"
      type="textarea"
      :rows="18"
      readonly
    />
    <template #footer>
      <el-button @click="previewVisible = false">取消</el-button>
      <el-button type="primary" @click="confirmReplace">替换原文</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { polishText, type AiPolishScene } from '@/api/ai';

  defineOptions({ name: 'AiPolishButton' });

  const props = defineProps<{
    /** 业务场景 */
    scene: AiPolishScene;
    /** 字段标识，由后端白名单校验 */
    field: string;
    /** 当前字段内容 */
    text?: string;
    /** 外部禁用 */
    disabled?: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'update:text', value: string): void;
  }>();

  const loading = ref(false);
  const previewVisible = ref(false);
  const previewContent = ref('');

  const polish = () => {
    const content = String(props.text ?? '').trim();
    if (!content) {
      EleMessage.warning({ message: '请先填写内容再润色', plain: true });
      return;
    }
    loading.value = true;
    polishText(props.scene, props.field, content)
      .then((value) => {
        previewContent.value = value;
        previewVisible.value = true;
      })
      .catch((e) => {
        EleMessage.error({ message: e.message || 'AI润色失败', plain: true });
      })
      .finally(() => {
        loading.value = false;
      });
  };

  const confirmReplace = () => {
    const value = previewContent.value.trim();
    if (!value) {
      EleMessage.warning({ message: '润色结果为空，无法替换', plain: true });
      return;
    }
    emit('update:text', value);
    previewVisible.value = false;
    EleMessage.success({ message: '已替换当前字段，保存后生效', plain: true });
  };
</script>

<style lang="scss" scoped>
  .ai-polish-tip {
    margin-bottom: 10px;
    color: var(--el-text-color-secondary);
    line-height: 1.6;
  }

  .ai-polish-preview {
    :deep(.el-textarea__inner) {
      font-family: inherit;
      line-height: 1.7;
    }
  }
</style>
