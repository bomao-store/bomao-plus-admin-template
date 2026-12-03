<template>
  <div style="padding: 12px">
    <ele-upload-list
      v-model="images"
      :tools="true"
      @upload="handleUpload"
      @remove="handleRemove"
      @editUpload="handleEditUpload"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { uploadFile, removeFile } from '@/api/system/file';

  /** 已上传数据, 可赋初始值用于回显 */
  const images = ref([
    {
      key: 1,
      name: 'c184eef391ae48dba87e3057e70238fb.jpg',
      url: 'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg',
      status: 'done',
      response: { id: 1, createTime: '2025-02-09 10:03' } // 接口返回的文件原始数据
    },
    {
      key: 2,
      name: 'WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
      url: 'https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
      status: 'done',
      response: { id: 1, createTime: '2025-02-09 10:03' }
    }
  ]);

  /** 上传事件 */
  const handleUpload = (item, retry) => {
    if (!retry) {
      images.value.push({ ...item });
    }
    const itemData = images.value.find((t) => t.key === item.key);
    if (!itemData) {
      return;
    }
    // 调用上传接口
    itemData.status = 'uploading'; // 设置为上传中状态
    itemData.progress = 0;
    uploadFile(item.file, {
      onUploadProgress: (e) => {
        // 更新上传进度
        if (e.total != null && itemData.status !== 'done') {
          itemData.progress = (e.loaded / e.total) * 100;
        }
      }
    })
      .then((res) => {
        // 设置为上传完成状态
        itemData.progress = 100;
        itemData.status = 'done';
        itemData.url = res.url; // 获取上传后的文件地址
        itemData.response = res; // 保存接口的原始数据
      })
      .catch((e) => {
        // 设置为上传失败状态
        itemData.status = 'exception';
        console.error(e.message);
      });
  };

  /** 删除事件 */
  const handleRemove = (item) => {
    // 一般删除都是直接删不会调接口, 因为对服务器来说硬盘是最便宜的
    //images.value.splice(images.value.indexOf(item), 1);
    // 如果需要调用接口删除可以在接口请求成功后再删除数据
    removeFile(item.response?.id)
      .then((res) => {
        console.log(res);
        images.value.splice(images.value.indexOf(item), 1);
      })
      .catch((e) => {
        console.error(e);
      });
  };

  /** 修改时上传事件(如果开启了修改功能还需要处理修改按钮点击事件) */
  const handleEditUpload = ({ item, newItem }) => {
    const oldItem = images.value.find((t) => t.key === item.key);
    if (!oldItem) {
      return;
    }
    oldItem.url = void 0;
    oldItem.name = newItem.name;
    oldItem.file = newItem.file;
    oldItem.response = void 0;
    // 调用上传接口
    oldItem.status = 'uploading'; // 设置为上传中状态
    oldItem.progress = 0;
    uploadFile(newItem.file, {
      onUploadProgress: (e) => {
        // 更新上传进度
        if (e.total != null && oldItem.status !== 'done') {
          oldItem.progress = (e.loaded / e.total) * 100;
        }
      }
    })
      .then((res) => {
        // 设置为上传完成状态
        oldItem.progress = 100;
        oldItem.status = 'done';
        oldItem.url = res.url; // 获取上传后的文件地址
        oldItem.response = res; // 保存接口的原始数据
      })
      .catch((e) => {
        // 设置为上传失败状态
        oldItem.status = 'exception';
        console.error(e.message);
      });
  };
</script>
