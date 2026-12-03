<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开添加弹窗</el-button>
    <el-button @click="handleClick(row)">打开修改弹窗</el-button>
  </div>
</template>

<script lang="jsx" setup>
  import { ref, reactive, defineComponent, withModifiers } from 'vue';
  import { useModal, EleMessage } from 'ele-admin-plus';
  import { addUser, updateUser } from '@/api/system/user';
  const row = { userId: 1, username: 'admin', nickname: '管理员' };

  const { openModal, closeModal } = useModal();

  /** 打开弹窗方法 */
  const handleClick = (data) => {
    const formMethods = {}; // 表单提交操作方法

    /** 提交请求状态 */
    const loading = ref(false);

    /** 取消按钮点击事件 */
    const handleCancel = () => {
      closeModal(modalId);
    };

    /** 保存按钮点击事件 */
    const handleSave = () => {
      formMethods.submit?.();
    };

    const modalId = openModal({
      props: {
        title: data ? '修改用户' : '添加用户',
        width: 460,
        form: true
      },
      component: defineComponent({
        setup() {
          /** 表单数据 */
          const form = reactive({ ...(data || {}) });

          /** 表单验证规则 */
          const rules = reactive({
            username: [
              {
                required: true,
                message: '请输入用户账号',
                type: 'string',
                trigger: 'blur'
              }
            ],
            nickname: [
              {
                required: true,
                message: '请输入用户昵称',
                type: 'string',
                trigger: 'blur'
              }
            ]
          });

          /** 表单引用 */
          const formRef = ref(null);

          /** 表单提交方法 */
          formMethods.submit = () => {
            formRef.value?.validate?.((valid) => {
              if (!valid) {
                return;
              }
              loading.value = true;
              const saveOrUpdate = data ? updateUser : addUser;
              saveOrUpdate(form)
                .then((msg) => {
                  loading.value = false;
                  EleMessage.success(msg);
                  handleCancel();
                  // 保存成功后可以在这里刷新表格
                  //tableRef.value?.reload?.();
                })
                .catch((e) => {
                  loading.value = false;
                  EleMessage.error(e.message);
                });
            });
          };

          return () => (
            <el-form
              ref={formRef}
              model={form}
              rules={rules}
              labelWidth="80px"
              onSubmit={withModifiers(() => {}, ['prevent'])}
            >
              <el-form-item label="用户账号" prop="username">
                <el-input
                  clearable={true}
                  v-model={form.username}
                  placeholder="请输入用户账号"
                />
              </el-form-item>
              <el-form-item label="用户昵称" prop="nickname">
                <el-input
                  clearable={true}
                  v-model={form.nickname}
                  placeholder="请输入用户昵称"
                />
              </el-form-item>
            </el-form>
          );
        }
      }),
      slots: {
        footer: () => (
          <>
            <el-button onClick={handleCancel}>取消</el-button>
            <el-button
              type="primary"
              loading={loading.value}
              onClick={handleSave}
            >
              保存
            </el-button>
          </>
        )
      }
    });
  };
</script>
