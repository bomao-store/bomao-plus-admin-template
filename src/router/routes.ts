import type { RouteRecordRaw } from 'vue-router';
import {
  menuToRoutes,
  eachTree,
  getIframeRouteComponent
} from 'ele-admin-plus';
import type { MenuItem } from 'ele-admin-plus/es/ele-pro-layout/types';
import {
  LOGIN_PATH,
  HOME_PATH,
  LAYOUT_PATH,
  REDIRECT_PATH,
  WHITE_LIST
} from '@/config/setting';
import Layout from '@/layout/index.vue';
import RedirectLayout from '@/components/RedirectLayout/index.vue';
const modules = import.meta.glob('/src/views/**/index.vue');
const exampleModules = import.meta.glob('/src/views/example/docs/*.vue');

/**
 * 静态路由
 */
export const routes: RouteRecordRaw[] = [
  {
    path: LOGIN_PATH,
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  ...getExampleRoutes(),
  // 404
  {
    path: '/:path(.*)*',
    component: () => import('@/views/exception/404/index.vue')
  }
];

/**
 * 根据菜单生成动态路由
 * @param menus 菜单数据
 * @param homePath 主页地址
 */
export function getMenuRoutes(menus?: MenuItem[], homePath?: string) {
  const childRoutes: RouteRecordRaw[] = [
    // 用于刷新的路由
    {
      path: REDIRECT_PATH + '/:path(.*)',
      component: RedirectLayout,
      meta: { hideFooter: true }
    }
  ];
  const layoutRoutes: RouteRecordRaw[] = [
    {
      path: LAYOUT_PATH,
      component: Layout,
      redirect: HOME_PATH ?? homePath,
      children: childRoutes
    }
  ];
  // 路由铺平处理
  eachTree(menuToRoutes(menus, getComponent, routes), (route) => {
    const temp: RouteRecordRaw = Object.assign({}, route, { children: void 0 });
    if (!temp.component && !temp.redirect) {
      // 没有对应组件的路由页面使用 404 组件
      temp.component = () => import('@/views/exception/404/index.vue');
    }
    if (temp.meta?.layout === false) {
      layoutRoutes.push(temp); // 不需要外层布局的路由
    } else {
      childRoutes.push(temp); // 需要外层布局的路由
    }
  });
  return layoutRoutes;
}

/**
 * 判断是否是白名单路由
 * @param path 路由地址
 */
export function isWhiteList(path: string) {
  if (!path) {
    return false;
  }
  return WHITE_LIST.some((whitePath) => {
    if (whitePath === path) {
      return true;
    }
    if (whitePath.endsWith('*') && path.startsWith(whitePath.slice(0, -1))) {
      return true;
    }
    return false;
  });
}

/**
 * 解析路由组件
 * @param component 组件名称
 */
function getComponent(component?: string) {
  if (component) {
    const module = modules[`/src/views${component}.vue`];
    if (!module) {
      return modules[`/src/views${component}/index.vue`];
    }
    return module;
  }
}

/**
 * 生成文档示例路由
 */
function getExampleRoutes() {
  const routes: RouteRecordRaw[] = [];
  Object.keys(exampleModules).forEach((key) => {
    const path = key.slice(18, 32);
    const childs: RouteRecordRaw[] = [];
    const route: RouteRecordRaw = {
      path,
      component: exampleModules[key],
      meta: { title: '示例' },
      children: childs
    };
    if (['/docs/ehLa05ct', '/docs/eoc7CwWJ', '/docs/ePfQlxUN'].includes(path)) {
      childs.push({
        path: `${path}/dashboard/workplace`,
        component: () => import('@/views/dashboard/workplace/index.vue'),
        meta: { title: '工作台' }
      });
      childs.push({
        path: `${path}/system/user`,
        component: () => import('@/views/system/user/index.vue'),
        meta: { title: '用户管理' }
      });
      if (path === '/docs/eoc7CwWJ') {
        childs.push({
          path: `${path}/iframe/eleadmin`,
          component: getIframeRouteComponent(
            { component: 'https://www.eleadmin.com' } as any,
            'IframeEleadmin'
          ),
          meta: { iframe: 'https://www.eleadmin.com', hideFooter: true }
        } as any);
      }
    } else if (
      [
        '/docs/egSyol0d',
        '/docs/ejVbOJUN',
        '/docs/euAqvpE3',
        '/docs/ePRMRwt6',
        '/docs/euWulpog',
        '/docs/eZxz1UEM',
        '/docs/eshkonpU',
        '/docs/eWbtSGEK',
        '/docs/e5kmQfNp',
        '/docs/e3xXfOaM',
        '/docs/eyEj9AeQ'
      ].includes(path)
    ) {
      Object.keys(modules).forEach((k) => {
        const url = k.slice(11, k.length - 10);
        const child = {
          path: `${path}/${url}`,
          component: modules[k],
          meta: {
            title: url.replace(/\/(\w)/g, (_, c) => (c ? c.toUpperCase() : ''))
          }
        };
        if (path === '/docs/e3xXfOaM' && url === 'system/menu') {
          routes.push(child);
        } else {
          childs.push(child);
        }
      });
      childs.push({
        path: `${path}/iframe/eleadmin`,
        component: getIframeRouteComponent(
          { component: 'https://www.eleadmin.com' } as any,
          'IframeEleadmin'
        ),
        meta: { iframe: 'https://www.eleadmin.com', hideFooter: true }
      } as any);
      childs.push({
        path: `${path}/iframe/eleadmin-doc`,
        component: getIframeRouteComponent(
          { component: 'https://www.eleadmin.com/doc/eleadminplus/' } as any,
          'IframeEleadminDoc'
        ),
        meta: {
          iframe: 'https://www.eleadmin.com/doc/eleadminplus/',
          hideFooter: true
        }
      } as any);
      childs.push({
        path: `${path}/list/users/1`,
        component: modules['/src/views/list/users/index.vue'],
        meta: { title: '男用户' }
      } as any);
      childs.push({
        path: `${path}/list/users/2`,
        component: modules['/src/views/list/users/index.vue'],
        meta: { title: '女用户' }
      } as any);
    }
    if (childs.length) {
      childs.push({
        path: path + REDIRECT_PATH + '/:path(.*)',
        component: () =>
          import('@/views/example/docs/common/redirect-layout.vue'),
        meta: { hideFooter: true }
      });
      route.children = childs;
    }
    routes.push(route);
  });
  return routes;
}
