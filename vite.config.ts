import { resolve } from 'node:path';
import type { PluginOption, ProxyOptions } from 'vite';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import vueDevTools from 'vite-plugin-vue-devtools';
import Components from 'unplugin-vue-components/vite';
import type { ComponentResolver } from 'unplugin-vue-components/types';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import { EleAdminResolver } from './components/utils/resolvers';
import { ComponentsResolver } from './src/components/resolvers';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  // 别名配置
  const alias: Record<string, string> = {
    '@/': resolve('src') + '/',
    'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
    'ele-admin-plus/es': resolve('components'),
    'ele-admin-plus': resolve('components')
  };
  // 插件配置
  const plugins: PluginOption[] = [vue(), vueJsx()];
  const componentsResolvers: (ComponentResolver | ComponentResolver[])[] = [
    ComponentsResolver()
  ];
  if (env.VITE_AS_NEEDED === 'true') {
    // 组件按需引入插件
    componentsResolvers.push(
      ElementPlusResolver({
        importStyle: 'sass'
      })
    );
    componentsResolvers.push(
      EleAdminResolver({
        importStyle: 'sass'
      })
    );
  } else {
    // 全局安装
    alias['./as-needed'] = './global-import';
  }
  plugins.push(
    Components({
      dts: false,
      globsExclude: ['src/components/*/components/**'],
      resolvers: componentsResolvers
    })
  );
  if (env.VITE_DEV_TOOLS === 'true') {
    // vue 调试插件
    plugins.push(vueDevTools());
  }
  // 接口地址代理配置
  const baseApi = env.VITE_API_URL;
  const proxyApi = env.VITE_API_PROXY_URL;
  const proxy: Record<string, string | ProxyOptions> = {};
  if (proxyApi) {
    const isRemoveBasePath = !proxyApi.endsWith(baseApi); // 接口代理时是否移除地址前缀
    proxy[baseApi] = {
      target: isRemoveBasePath
        ? proxyApi
        : proxyApi.substring(0, proxyApi.length - baseApi.length),
      rewrite: isRemoveBasePath
        ? (path) => path.replace(new RegExp(`^${baseApi}`), '')
        : void 0,
      changeOrigin: true
    };
  }
  return {
    resolve: { alias },
    plugins,
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables.scss" as *;`
        }
      }
    },
    optimizeDeps: {
      include: [
        'echarts/core',
        'echarts/charts',
        'echarts/renderers',
        'echarts/components',
        'vue-echarts',
        'echarts-wordcloud',
        'sortablejs',
        'vuedraggable'
      ]
    },
    server: { proxy, fs: { strict: false } }
  };
});
