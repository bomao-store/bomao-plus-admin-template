<template>
  <el-form label-width="72px">
    <el-form-item label="用户账号">
      <el-input v-model="form.username" placeholder="请输入用户账号" />
    </el-form-item>
    <el-form-item label="用户名">
      <el-input v-model="form.nickname" placeholder="请输入用户名" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="search">查询</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
  import { reactive, onMounted } from 'vue';
  //import { getDefaultWhere } from '@/api/system/user';

  const emit = defineEmits(['search']);

  /** 表单数据 */
  const form = reactive({
    username: '',
    nickname: '管理员' // 初始参数直接写在这里即可
    // 如果初始参数需要调用接口获取这里还是先为空即可
  });

  /** 搜索 */
  const search = () => {
    emit('search', { ...form });
  };

  onMounted(() => {
    search(); // 在 onMounted 中调用一次 search 进行首次查询
    /*
        // 如果默认参数需要请求接口获取, 请求接口也要写在 onMounted 中
        getDefaultWhere().then((data) => {
            form.username = data.username;
            form.nickname = data.nickname;
            search();  // 初始参数获取后赋值给 form 并调用 search 进行首次查询
        }).catch((e) => {
            console.error(e);
        });
        */
  });
  // 写在 onMounted 中是因为 emit search 后列表页面通过表格 ref 调 reload 方法
  // 如果接口请求很快组件还未渲染完成表格的 ref 还是 null 就无法调用实例方法
</script>
