import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { getToken } from '@/utils/token-util';
import { showExpiredLogout } from '@/utils/common';
import { useUserStore } from '@/store/modules/user';

export function useLogin() {
  const route = useRoute();
  const userStore = useUserStore();
  const { menus } = storeToRefs(userStore);

  onMounted(() => {
    if (!getToken() || !menus.value) {
      showExpiredLogout(route.fullPath, true);
    }
  });
}
