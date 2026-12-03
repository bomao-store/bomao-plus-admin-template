<template>
  <div>
    <monaco-editor
      v-model="content"
      language="typescript"
      style="height: 460px"
    />
    <div style="padding: 16px 16px 0 16px">
      <el-button @click="setContent">修改内容</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import MonacoEditor from '@/components/MonacoEditor/index.vue';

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

  /* 修改编辑器内容 */
  const setContent = () => {
    content.value = `/**
* 深度克隆
* @param value 对象
*/
export function cloneDeep(value?: any) {
    const cache = new WeakMap();
    const clone = (value?: any) => {
        if (typeof value !== 'object' || value == null) {
            return value;
        }
        if (cache.has(value)) {
            return cache.get(value);
        }
        const result = Array.isArray(value) ? [] : {};
        cache.set(value, result);
        for (const key of Reflect.ownKeys(value)) {
            result[key] = clone(value[key]);
        }
        return result;
    };
    return clone(value);
}
`;
  };
</script>
