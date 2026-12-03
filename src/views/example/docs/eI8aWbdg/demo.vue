<template>
  <ele-modal
    :width="800"
    title="弹窗的标题"
    :resizable="true"
    v-bind="modalProps"
  >
    <!-- 上面使用 v-bind 传递弹窗属性时也可以默认添加一些属性, 会进行合并 -->
    <div>我是弹窗内容</div>
    <template #footer>
      <span>底栏底栏底栏</span>
      <el-button @click="closeModal()">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
    <!-- 自定义顶栏也是一样使用 header 插槽 -->
    <template #header>
      <div style="color: red">顶栏顶栏顶栏</div>
    </template>
  </ele-modal>
</template>

<script setup>
  import { useModal } from 'ele-admin-plus';

  // 内容组件要使用 useModal 获取到弹窗属性并 v-bind 给 ele-modal
  const { modalProps, closeModal } = useModal();
  // modalProps 包含弹窗显示状态控制 modelValue 和 onUpdate:modelValue 属性,
  // 以及调用 openModal 时传递的 props 弹窗属性
  // 注意不要为 ele-modal 设置 v-model="visible" , 弹窗的显示状态应该完全让 useModal 来控制

  const handleSave = () => {
    console.log('点击了保存');
    // 从 useModal 中还可以获取到关闭弹窗的方法
    closeModal();
  };
</script>
