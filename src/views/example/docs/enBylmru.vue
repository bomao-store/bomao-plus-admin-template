<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { ref, markRaw } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { ElTimeline, ElTimelineItem } from 'element-plus';
  // 需要注意 is 使用组件类型如果是按需加载 element-plus 需要手动导入样式, 全局加载不需要
  import 'element-plus/es/components/timeline/style/index';
  import 'element-plus/es/components/timeline-item/style/index';
  // 实际项目一般都是开发环境全局加载, 生产环境按需加载, 所以建议在 src/as-needed.js 中导入

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    account: '',
    name: '',
    birthday: ''
  });

  /** 表单项 */
  const items = ref([
    {
      prop: 'f01',
      type: 'div',
      props: {
        is: 'ul', // 例如使用 ul 标签, 默认是 div 标签
        // 还可以设置类名和样式
        class: 'my-demo-ul',
        style: { background: 'red' }
      },
      children: [
        {
          label: '列表项一',
          prop: 'f01_1',
          type: 'div',
          props: {
            is: 'li',
            style: { color: '#fff' }
          }
        },
        {
          label: '列表项二',
          prop: 'f01_2',
          type: 'div',
          props: {
            is: 'li',
            style: { color: '#fff' }
          }
        }
      ]
    },
    {
      prop: 'f02',
      type: 'div',
      props: {
        // 还可以使用组件类型, 要注意包裹 markRaw
        is: markRaw(ElTimeline)
      },
      children: [
        {
          label: 'SunSmile 解决了bug 登录提示操作失败',
          prop: 'f02_1',
          type: 'div',
          props: {
            is: markRaw(ElTimelineItem),
            timestamp: '20:30',
            type: 'primary',
            hollow: true
          }
        },
        {
          label: 'Jasmine 解决了bug 按钮颜色与设计不符',
          prop: 'f02_2',
          type: 'div',
          props: {
            is: markRaw(ElTimelineItem),
            timestamp: '19:30',
            hollow: true
          }
        }
      ]
    }
  ]);
</script>
