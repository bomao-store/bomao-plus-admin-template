<!-- ele-page 和 ele-card 组件先加 flex-table 属性 -->
<template>
  <ele-page :multi-card="false" hide-footer flex-table>
    <ele-card :body-style="{ padding: 0 }" flex-table>
      <div :class="['message-wrapper', { 'is-mobile': mobile }]">
        <div class="message-side">
          <ele-menus
            :items="menus"
            :default-active="active"
            :mode="mobile ? 'horizontal' : 'vertical'"
          />
        </div>
        <div class="message-body">
          <transition name="slide-right" mode="out-in">
            <message-notice v-if="active == 'notice'" @reload="queryBadge" />
            <message-todo v-else-if="active == 'todo'" @reload="queryBadge" />
            <message-letter v-else @reload="queryBadge" />
          </transition>
        </div>
      </div>
    </ele-card>
  </ele-page>
</template>

<script setup>
  import { ref, reactive, computed, watch } from 'vue';
  import { useRoute } from 'vue-router';
  import { useMessage } from 'ele-admin-plus';
  import { useMobile } from '@/utils/use-mobile';
  import MessageNotice from '@/views/user/message/components/message-notice.vue';
  import MessageLetter from '@/views/user/message/components/message-letter.vue';
  import MessageTodo from '@/views/user/message/components/message-todo.vue';
  import { getUnReadNum } from '@/api/example';

  const messageIns = useMessage({ inner: true, plain: true });
  const route = useRoute();
  const { mobile } = useMobile();

  /** 导航选中 */
  const active = ref('notice');

  /** 未读数量 */
  const unReadNum = reactive({
    notice: 0,
    letter: 0,
    todo: 0
  });

  /** 菜单数据 */
  const menus = computed(() => {
    return [
      {
        index: 'notice',
        path: '/docs/e3cTon6k?type=notice',
        title: '系统通知',
        badge: { value: unReadNum.notice }
      },
      {
        index: 'letter',
        path: '/docs/e3cTon6k?type=letter',
        title: '用户私信',
        badge: { value: unReadNum.letter }
      },
      {
        index: 'todo',
        path: '/docs/e3cTon6k?type=todo',
        title: '待办事项',
        badge: { value: unReadNum.todo }
      }
    ];
  });

  watch(
    () => route.query.type,
    (type) => {
      if (route.path === '/docs/e3cTon6k') {
        active.value = [type].flat()[0] || 'notice';
      }
    },
    { immediate: true }
  );

  /** 查询未读数量 */
  const queryBadge = () => {
    getUnReadNum()
      .then((result) => {
        Object.assign(unReadNum, result);
      })
      .catch((e) => {
        messageIns.error(e.message);
      });
  };

  queryBadge();
</script>

<style lang="scss" scoped>
  .message-wrapper {
    display: flex;
    min-height: 582px;

    .message-side {
      width: 150px;
      flex-shrink: 0;
      display: flex;

      :deep(.el-menu) {
        width: 100%;
        padding-top: 12px;
      }
    }

    .message-body {
      flex: auto;
      padding: 8px 20px 16px 16px;
      box-sizing: border-box;
      overflow: hidden;
    }

    &.is-mobile {
      flex-direction: column;
      min-height: 637px;

      .message-side {
        width: auto;
        display: block;

        :deep(.el-menu) {
          padding-top: 0;
          justify-content: center;
          --el-menu-item-height: 46px;
          --ele-menu-horizontal-item-margin: 4px;
        }
      }

      .message-body {
        padding: 16px;
      }
    }
  }

  /* 增加下面这段代码, 上面的代码不需要动 */
  .message-wrapper {
    flex: 1;
    overflow: auto;
    min-height: auto !important;

    .message-body {
      height: 100%;
      overflow: auto;
      overflow-x: hidden;
      box-sizing: border-box;

      & > div {
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow: auto;

        :deep(> .ele-pro-table) {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: auto;

          & > .el-table {
            flex: 1;
            height: 100%;
          }
        }
      }
    }
  }
</style>
