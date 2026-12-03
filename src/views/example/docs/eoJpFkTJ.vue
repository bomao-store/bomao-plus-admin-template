<template>
  <pro-form-builder
    v-model="config"
    :templateData="templateData"
    style="height: 760px"
  />
</template>

<script setup>
  import { ref, markRaw /* ,h */ } from 'vue';
  import ProFormBuilder from '@/components/ProFormBuilder/index.vue';
  import { UserFilled, HomeFilled } from '@element-plus/icons-vue';

  /** 表单配置数据(即 ProForm 的属性) */
  const config = ref({});

  /** 模板库数据 */
  const templateData = ref([
    {
      // 模板名称
      name: '模板一',
      // 模板缩略图组件, 缩略图需要一个 vue 组件, 建议自己写一个符合模板含义的组件
      cover: markRaw(UserFilled),
      // 如果需要缩略图为一个图片地址可以这样写:
      /*cover: h('img', {
                src: 'https://cdn.eleadmin.com/20200610/4Z0QR2L0J1XStxBh99jVJ8qLfsGsOgjU.jpg',
                style: { width: '100%' }
            }),*/
      // 模板的配置数据, 即 config 的值(即 ProForm 的属性)
      config: {
        labelWidth: 80,
        footer: true,
        items: [
          {
            key: 'f001',
            prop: 'name',
            label: '姓名',
            type: 'input',
            required: true,
            props: { placeholder: '请输入姓名' }
          },
          {
            key: 'f002',
            prop: 'sex',
            label: '性别',
            type: 'radio',
            required: true,
            props: {
              options: [
                { label: '男', value: 'male' },
                { label: '女', value: 'female' }
              ]
            },
            initValue: 'male',
            requiredMessage: '请选择性别'
          }
        ]
      }
    },
    {
      name: '模板二',
      cover: markRaw(HomeFilled),
      config: {
        labelWidth: 80,
        footer: true,
        items: [
          {
            key: 'f001',
            prop: 'f001',
            type: 'row',
            children: [
              {
                key: 'f002',
                prop: 'f002',
                type: 'col',
                props: { span: 12, xs: { span: 24 } },
                children: [
                  {
                    key: 'f003',
                    prop: 'starting',
                    label: '出发地',
                    type: 'input',
                    required: true,
                    props: { placeholder: '请输入出发地' }
                  }
                ]
              },
              {
                key: 'f004',
                prop: 'f004',
                type: 'col',
                props: { span: 12, xs: { span: 24 } },
                children: [
                  {
                    key: 'f005',
                    prop: 'focus',
                    label: '目的地',
                    type: 'input',
                    required: true,
                    props: { placeholder: '请输入目的地' }
                  }
                ]
              },
              {
                key: 'f006',
                prop: 'f006',
                type: 'col',
                props: { span: 24 },
                children: [
                  {
                    key: 'f007',
                    prop: 'date',
                    label: '起止日期',
                    type: 'daterange',
                    required: true,
                    requiredMessage: '请选择起止日期'
                  }
                ]
              },
              {
                key: 'f008',
                prop: 'f008',
                type: 'col',
                props: { span: 12, xs: { span: 24 } },
                children: [
                  {
                    key: 'f009',
                    prop: 'vehicle',
                    label: '交通工具',
                    type: 'radio',
                    required: true,
                    props: {
                      options: [
                        { label: '飞机', value: '1' },
                        { label: '火车', value: '2' },
                        { label: '汽车', value: '3' },
                        { label: '其它', value: '4' }
                      ]
                    },
                    requiredMessage: '请选择交通工具'
                  }
                ]
              }
            ]
          }
        ]
      }
    }
  ]);
</script>
