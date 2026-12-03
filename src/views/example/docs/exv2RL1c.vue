<template>
  <div>
    <monaco-editor
      v-model="content"
      language="typescript"
      :config="editorConfig"
      style="height: 460px"
    />
    <!-- config 配置不要直接写在属性中, 错误示例: -->
    <!--
        :config="{
            contextmenu: false,
            minimap: { enabled: false }
        }"
        -->
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import MonacoEditor from '@/components/MonacoEditor/index.vue';

  /** 要用一个变量定义, 如果需要动态改变可以使用 ref 或 reactive 定义 */
  const editorConfig = {
    contextmenu: false,
    minimap: { enabled: false },
    suggest: { enabled: false },
    inlineSuggest: { enabled: false },
    quickSuggestions: false,
    parameterHints: { enabled: false },
    autoClosingBrackets: 'never',
    autoClosingQuotes: 'never',
    formatOnType: false,
    formatOnPaste: false,
    codeLens: false,
    lightbulb: { enabled: 'off' },
    snippetSuggestions: 'none',
    wordBasedSuggestions: 'off',
    selectionHighlight: false,
    occurrencesHighlight: 'off',
    matchBrackets: 'never',
    hover: { enabled: false }
  };

  const content = ref(`/**
* 下载文件
* @param data 二进制数据
* @param name 文件名
* @param type 文件类型
*/
export function download(
    data: Blob | ArrayBuffer | string,
    name: string,
    type?: string
) {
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
</script>
