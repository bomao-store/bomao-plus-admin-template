<template>
  <div style="padding: 16px">
    <btn-items
      :gap="16"
      :type="type"
      :items="[
        { preset: 'search' }, // 搜索
        { preset: 'reset' }, // 重置
        { preset: 'searchExpand' }, // 展开
        { preset: 'searchFold' }, // 收起
        { preset: 'add' }, // 添加
        { preset: 'delBatch' }, // 删除
        { preset: 'edit' }, // 修改
        { preset: 'del' }, // 删除
        { preset: 'import' }, // 导入
        { preset: 'export' }, // 导出
        { preset: 'upload' }, // 上传
        { preset: 'download' }, // 下载
        { preset: 'expand' }, // 展开全部
        { preset: 'fold' }, // 折叠全部
        { preset: 'detail' }, // 详情
        { preset: 'more' }, // 更多
        { preset: 'save' }, // 保存
        { preset: 'cancel' }, // 取消
        { preset: 'confirm' }, // 确定
        {
          preset: 'more',
          dropdownItems: [
            // 下拉菜单中也可以使用
            { preset: 'edit', onClick: () => handleEdit() },
            { preset: 'del', onClick: () => handleRemove() }
          ],
          dropdownProps: { trigger: 'click' }
        },
        {
          title: '更多',
          dropdownItems: [
            { preset: 'edit', icon: 'IconProFormOutlined' },
            {
              preset: 'del',
              title: '删除用户',
              children: [
                // 下拉菜单的子级也可以使用
                { preset: 'add' },
                { preset: 'edit' }
              ]
            }
          ],
          dropdownProps: { trigger: 'click' }
        },
        // 还可以重设预设的图标或文本
        { preset: 'add', icon: 'IconProPlusCircleOutlined' },
        { preset: 'delBatch', title: '批量删除' }
      ]"
    />
    <div style="margin-top: 32px">
      <el-button @click="locale = 'zh_TW'">切换到繁体中文</el-button>
      <el-button @click="locale = 'en'">切换到英文</el-button>
    </div>
    <div style="margin-top: 16px">
      <el-button @click="type = 'link'">切换为文本链接</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import BtnItems from '@/components/BtnItems/index.vue';

  const { locale } = useI18n();

  const type = ref('button');
</script>
