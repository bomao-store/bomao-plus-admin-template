<template>
  <div>
    <monaco-editor
      v-model="code"
      :language="language"
      v-model:original="original"
      :original-language="originalLanguage"
      :diff="true"
      style="height: 460px"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import MonacoEditor from '@/components/MonacoEditor/index.vue';

  /** 代码内容 */
  const code = ref(`/**
 * 下载文件
 * @param data 二进制数据
 * @param name 文件名
 * @param type 文件类型
 */
export function download(data, name, type) {
  const blob = new Blob([data], { type: type || 'application/octet-stream' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
`);

  /** 代码语言 */
  const language = ref('javascript');

  /** 原始代码内容 */
  const original = ref(`/**
 * 下载文件
 * @param data 二进制数据
 * @param name 文件名
 */
export function download(data, name) {
  const blob = new Blob([data], { type: 'application/octet-stream' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
`);

  /** 原始代码语言 */
  const originalLanguage = ref('javascript');
</script>
