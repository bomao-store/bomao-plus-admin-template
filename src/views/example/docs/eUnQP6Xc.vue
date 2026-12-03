<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开弹窗</el-button>
    <el-button @click="handleCloseAll">关闭全部弹窗</el-button>
    <el-button @click="handleClose">关闭刚才打开的弹窗</el-button>
    <el-button @click="handleUpdate">显示刚才打开的弹窗的loading</el-button>
    <el-button @click="handleUpdate2">关闭刚才打开的弹窗的loading</el-button>
    <!-- 祖先组件没有 ele-pro-layout 或 ele-app 时需要把 ModalHolder 放在页面中
        <ModalHolder />
        -->
  </div>
</template>

<script setup>
  import { h } from 'vue';
  import { useModal } from 'ele-admin-plus';
  //import UserForm from './user-form.vue';

  const {
    openModal, // 打开弹窗的方法
    closeAllModal, // 关闭全部弹窗的方法
    closeModal, // 关闭指定弹窗的方法
    setModalProps // 修改指定弹窗属性的方法
    //modalProps, // 内容组件中获取弹窗的属性
    //ModalHolder // 祖先组件没有 ele-pro-layout 或 ele-app 时用于挂载弹窗
  } = useModal();

  /** 打开弹窗方法 */
  const handleClick = () => {
    const modalId = openModal({
      // 使用抽屉形式, 默认 'modal'
      //type: 'drawer',
      // 为 true 时表示在内容组件中增加弹窗组件部分的自定义代码
      custom: false,
      // 弹窗或抽屉组件的属性
      props: {
        title: '标题标题',
        width: 380,
        multiple: true
      },
      // 谭传给或抽屉组件的插槽
      slots: {
        footer: () => h('div', { style: { color: 'red' } }, '我是自定义底栏')
      },
      // 弹窗内容组件, component 和 asyncComponent 只能二选一
      //component: UserForm, // 引入 SFC 单文件组件, 也可以使用 h、jsx 等多种形式
      component: { template: '<div>我是弹窗内容</div>' }, // 也可以直接定义组件
      // 弹窗内容组件, 使用异步组件形式
      //asyncComponent: () => import('./user-form.vue'),
      // 弹窗内容组件使用异步组件形式时 defineAsyncComponent 的参数
      asyncComponentOptions: {
        // 详见 vue 的异步组件文档
        delay: 0 // 异步组件加载时会显示一个 loading 组件, 默认 200ms 的显示延迟
        //loadingComponent: MyLoadingComponent,  // 加载中的替代组件, 默认已设置
        //errorComponent: MyErrorComponent,  // 加载失败时的替代组件
        //timeout: 3000  // 加载超时设置
      },
      // 弹窗内容组件的属性
      componentProps: {
        data: { username: 'admin' }
      },
      // 是否在页面关闭后不关闭弹窗, 使用 ModalHolder 方式此参数不会生效
      keepAlive: true // 默认 false
      // 设置弹窗的唯一 id , 未设置会自动生成
      //modalId: 'systemUserEditModal'
    });
    // openModal 会返回弹窗的 id , 需要操作指定弹窗时需要用到 id
    console.log('modalId:', modalId);
    lastModalId = modalId;
  };

  /** 关闭全部弹窗方法 */
  const handleCloseAll = () => {
    closeAllModal();
    // 还可以传递参数 true 表示只关闭当前页面打开的弹窗
    //closeAllModal(true);
    /*
        不加参数是关闭所有页面中使用 useModal 打开的弹窗,
        比如用户管理页面、角色管理页面中打开的弹窗都会关闭,
        注意这里说的页面只是为了便于理解, 实际是以 useModal 为单位, 
        比如一个页面中也可以调用多次 useModal:
        const {
            openModal as openModal2,
            closeAllModal as closeAllModal2
        } = useModal();

        openModal2({ asyncComponent: () => import('./user-form.vue') });

        // closeAllModal2 加 true 只会关闭 openModal2 打开的弹窗
        closeAllModal2(true); 
        // closeAllModal 加 true 只会关闭 openModal 打开的弹窗
        closeAllModal(true);

        // 不加 true 两个关闭方法效果是一样的, 都会关闭所有弹窗
        closeAllModal2();
        closeAllModal();
        */
  };

  let lastModalId;
  /** 关闭某个弹窗方法 */
  const handleClose = () => {
    // 传递弹窗的 id 来关闭指定弹窗, openModal 方法会返回弹窗的 id
    closeModal(lastModalId);
    /* 如果是在弹窗内容组件中不传参数就是关闭内容组件所在的弹窗
        closeModal();
        */
  };

  /** 修改弹窗属性方法 */
  const handleUpdate = () => {
    setModalProps(lastModalId, { loading: true });
  };

  const handleUpdate2 = () => {
    setModalProps(lastModalId, { loading: false });
  };
</script>
