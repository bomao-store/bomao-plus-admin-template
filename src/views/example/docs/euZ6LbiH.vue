<template>
  <div style="padding: 12px">
    <ele-upload-list
      :tools="true"
      v-model="images"
      @remove="handleRemove"
      :beforeUploadClick="beforeUploadClick"
      :beforeItemEdit="beforeItemEdit"
    />
    <!-- 文件选择器组件 -->
    <file-picker
      title="图片选择"
      accept="image/*"
      :params="{ contentType: 'image/' }"
      v-model="showFilePicker"
      @done="handleFilePickerDone"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  // 引入文件选择器组件
  import FilePicker from '@/components/FilePicker/index.vue';

  // 已上传数据, 可赋初始值用于回显
  const images = ref([
    {
      key: 1,
      name: 'c184eef391ae48dba87e3057e70238fb.jpg',
      url: 'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg',
      status: 'done'
    },
    {
      key: 2,
      name: 'WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
      url: 'https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
      status: 'done'
    }
  ]);

  /** 是否打开文件选择弹窗 */
  const showFilePicker = ref(false);

  /** 当前修改的文件项 */
  let currentEditItem = null;

  /** 删除事件 */
  const handleRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };

  /** 上传按钮点击打开文件选择弹窗 */
  const beforeUploadClick = () => {
    showFilePicker.value = true;
    currentEditItem = null;
    return false; // 返回 false 拦截默认的文件选择行为
  };

  /** 修改按钮点击打开文件选择弹窗 */
  const beforeItemEdit = (item) => {
    // item 是点击修改按钮对应的 item 数据
    showFilePicker.value = true;
    currentEditItem = item;
    return false; // 返回 false 拦截默认的文件选择行为
  };

  /** 文件选择弹窗选择完成事件 */
  const handleFilePickerDone = (files) => {
    showFilePicker.value = false;
    // 添加
    if (currentEditItem == null) {
      files.forEach((fileItem) => {
        images.value.push({
          key: String(Date.now()) + fileItem.id,
          name: fileItem.name,
          url: fileItem.url,
          status: 'done'
        });
      });
      return;
    }
    // 修改
    const oldItem = images.value.find((t) => t.key === currentEditItem?.key);
    if (oldItem && files.length) {
      const fileItem = files[0];
      oldItem.name = fileItem.name;
      oldItem.url = fileItem.url;
      oldItem.status = 'done';
    }
  };
</script>
