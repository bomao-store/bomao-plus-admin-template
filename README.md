# Bomao Plus 管理后台

> `bomao-plus-admin-template` · 数字商品 / 卡密商城运营管理后台

基于 **Vue 3 + TypeScript + Vite + Element Plus** 构建，内置 [EleAdminPlus](https://eleadmin.com) 组件库源码。覆盖商品卡密、订单财务、会员营销、分销多站点、上游采购对账、系统权限与站点设置等完整运营能力。

![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Element Plus](https://img.shields.io/badge/Element%20Plus-2.14-409EFF)
![Pinia](https://img.shields.io/badge/Pinia-3-F7D336)

## 配套项目

本仓库属于 Bomao Plus 商城系统，另有两个配套仓库：

| 项目 | 说明 |
| --- | --- |
| [bomao-plus-go](https://github.com/bomao-store/bomao-plus-go) | Go 后端服务（API、数据库、支付、上游对接等） |
| [bomao-plus-nuxt4](https://github.com/bomao-store/bomao-plus-nuxt4) | Nuxt 4 商城前台（面向消费者的店铺页面） |

## 功能特性

### 仪表盘
- 分析页：销售/访问统计、热搜词云
- 监控页：实时数据、中国地图、在线人数、浏览器与用户分布
- 工作台：个人卡片、快捷入口、可拖拽排序的卡片区

### 商品与卡密
- 商品管理：增删改查、SKU 配置、批量复制、上下架、销量排行
- 商品分类管理
- 卡密管理：列表、导入/导出、抛卡/回收、批量删除、状态管理
- 卡密回收站：分页查询与恢复

### 订单与财务
- 订单管理：详情、发货、退款、改价、备注、批量操作、清理未支付订单
- 充值记录：备注、批量操作、清理未支付、余额排行
- 余额变动记录、返现记录、提现记录与打款

### 会员与营销
- 会员管理：新建/修改、余额充值、开通会员、邀请用户、返现比例、状态
- 会员套餐与代理订单
- 优惠券管理
- 兑换码管理（生成、修改、批量）

### 分销体系
- 分销概览：统计卡片、最近分销订单、分销商排行
- 分销商管理：审核通过/拒绝、停用、运营配置
- 分销域名：系统子域 / 自定义域、主域设置、验证状态
- 分销站点配置：站点名称、主题色
- 分销商品配置：继承平台价、比例加价、固定加价、固定售价
- 分销账本、余额账户（含风控冻结）与提现打款

### 上游对接
- 上游站点连接：新增/编辑、Ping 测试、启用/停用
- 上游商品映射：导入、批量导入、按分类导入、同步
- 采购单：统计、详情、Payload 下载、重试、取消
- 对账：状态对账、金额对账、全量对账、任务与明细处理
- API 凭证：审核、启用/停用、删除

### 内容与运营
- 文章管理（接入 AI 润色）与文章分类
- 轮播图管理
- IndexNow 批量收录：自动/手动提交、运行记录、提交明细

### 系统管理
- RBAC：用户、角色、菜单、机构、字典
- 文件管理：上传记录、删除、批量操作
- 登录日志、操作日志

### 站点设置
- 支付配置：支付驱动、PC/移动端开关、排序、状态
- 网站设置：商店配置、订单锁库存时长、AI 模型、商店公告、邮件服务器、商店协议

### 框架能力
- 后端动态菜单路由 + 按钮级权限（`v-permission` / `v-role` 系列指令）
- 多主题、暗黑模式、色弱模式、多种布局与皮肤切换
- 多页签、页面缓存（KeepAlive）、页签右键菜单、滚动位置恢复
- 国际化：简体中文、繁体中文、English
- AI Chat 流式对话、AI 字段润色
- TinyMCE 富文本、ByteMD Markdown、Monaco 代码编辑器
- ECharts 6 图表与词云，主题自动跟随
- 上传/图片裁剪/条形码/二维码/Excel 导出/打印
- 菜单搜索：支持拼音首字母与 `Ctrl K`

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 框架 | Vue 3.5、Vue Router 5、Pinia 3 |
| 语言 | TypeScript 5.9 |
| 构建 | Vite 7、`unplugin-vue-components` 自动导入 |
| UI | Element Plus 2.14、EleAdminPlus（内置源码） |
| 请求 | Axios |
| 图表 | ECharts 6、vue-echarts、echarts-wordcloud |
| 国际化 | vue-i18n 11 |
| 样式 | SCSS |
| 代码规范 | ESLint 10、Prettier 3、vue-tsc |

## 目录结构

```text
bomao-plus-admin-template/
├── components/            # 内置 EleAdminPlus 组件库源码（别名 ele-admin-plus 指向此处）
├── scripts/               # 组件库构建脚本
├── public/                # 静态资源（TinyMCE、地图数据、地理数据等）
├── src/
│   ├── api/               # 按业务域拆分的接口层
│   ├── assets/            # 图片、菜单图标、登录背景等
│   ├── components/        # 项目自定义业务组件（自动全局导入）
│   ├── config/            # 全局配置（路由常量、表格/组件默认配置）
│   ├── i18n/              # 多语言配置与语言包
│   ├── layout/            # 主布局、顶栏、主题设置抽屉
│   ├── router/            # 路由定义与全局守卫
│   ├── store/             # Pinia 模块（user/theme/tab/dict/notice）
│   ├── styles/            # 全局样式、主题、变量
│   ├── utils/             # 请求封装、token、权限、hooks、工具函数
│   └── views/             # 业务页面与组件示例
├── es/                    # 组件库 ESM 构建产物
├── lib/                   # 组件库 CJS 构建产物
├── index.html             # SPA 入口
├── vite.config.ts         # 应用开发/构建配置
└── vite.build.ts          # 组件库库模式构建配置
```

## 快速开始

### 环境要求

- Node.js `^20.19.0` 或 `>=22.12.0`（Vite 7 要求）
- npm（仓库使用 `package-lock.json`）

### 安装与启动

```bash
# 安装依赖
npm install

# 创建本地 .env（该文件不入库），至少配置应用名称
cat > .env <<'EOF'
VITE_APP_NAME=Bomao Plus
VITE_API_URL=/api
EOF

# 启动开发服务器
npm run dev
```

默认开发地址为 `http://localhost:5173`（Vite 默认端口）。

### 连接后端

开发环境通过 Vite 代理访问后端，默认配置见 `.env.development`：

```dotenv
VITE_API_URL=/api
VITE_API_PROXY_URL=http://localhost:8081/api
```

请确保 `bomao-plus-go` 后端运行在 `http://localhost:8081`，或修改 `VITE_API_PROXY_URL` 指向实际后端地址。

### 登录

登录页默认预填 `admin / admin`，并需输入图形验证码；该账号为模板演示值，实际账号以服务端初始化数据为准。

## 环境变量

| 变量 | 所在文件 | 说明 |
| --- | --- | --- |
| `VITE_APP_NAME` | `.env`（本地创建） | 应用名称，用于浏览器标题、登录页与 Logo |
| `VITE_API_URL` | `.env` / `.env.development` / `.env.production` | Axios `baseURL` 与代理前缀，默认 `/api` |
| `VITE_API_PROXY_URL` | `.env.development` | 开发环境代理目标，默认 `http://localhost:8081/api` |
| `VITE_AS_NEEDED` | 可选 | 设为 `true` 时启用 Element Plus / EleAdminPlus 按需引入，否则全量引入 |
| `VITE_DEV_TOOLS` | 可选 | 设为 `true` 时启用 Vue DevTools 插件 |
| `VITE_MAP_KEY` | 可选 | 高德地图 JS API Key |
| `VITE_MAP_SECRET` | 可选 | 高德地图安全密钥 |
| `VITE_LICENSE` | 可选 | EleAdminPlus 授权 License |

> `.env` 已被 `.gitignore` 忽略，新克隆项目后需自行创建；`.env.development` 与 `.env.production` 已随仓库提供。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器（`vite --host`） |
| `npm run build:web` | **构建管理后台**，输出到 `dist/` |
| `npm run build` | 构建内置 EleAdminPlus 组件库，输出到 `es/`、`lib/` |
| `npm run build:no-tsc` | 与 `npm run build` 行为相同（保留脚本） |
| `npm run lint` | 使用 `vue-tsc --noEmit` 做类型检查 |
| `npm run lint:eslint` | ESLint 检查并自动修复，警告视为失败 |
| `npm run clean:cache` | 清理 Vite 缓存 |
| `npm run clean:lib` | 删除 `node_modules` |

> ⚠️ 注意：`npm run build` 构建的是根目录的内置组件库，**不是**管理后台。部署管理后台请使用 `npm run build:web`。

## 路由与权限

- 路由基于 `createWebHistory`（History 模式），静态路由仅包含登录页、组件文档 `/docs/*` 和 404 兜底。
- 登录成功后，前端调用 `GET /auth/user` 获取用户信息与菜单，后端菜单的 `component` 字段映射到 `src/views` 下的页面组件，再通过 `router.addRoute` 动态注册。
- 因此业务页面的实际 URL 由后端菜单表的 `path` 决定，前端仓库中不包含固定菜单数据。
- Token 以 `Authorization: Bearer <token>` 发送，支持 `localStorage` / `sessionStorage` 存储，响应头携带 `authorization` 时自动续期。
- 按钮级权限使用 `v-permission`、`v-any-permission`、`v-role`、`v-any-role` 指令，或 `usePermission()` 与 `BtnItems` 组件。

## 构建与部署

```bash
# 构建管理后台
npm run build:web
```

构建产物输出到 `dist/`，默认部署在域名根路径。由于使用 History 路由，静态服务器需配置 SPA fallback，将未匹配的请求回退到 `index.html`。Nginx 示例：

```nginx
server {
    listen 80;
    server_name admin.example.com;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8081;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 内置组件库

根目录 `components/` 是 EleAdminPlus 组件库源码，Vite 与 TypeScript 别名均指向此处，修改后会直接生效。项目自定义业务组件位于 `src/components/`，通过 `unplugin-vue-components` 按目录名自动全局导入。

重新打包组件库：

```bash
npm run build
# 输出：es/（ESM）、lib/（CJS）、typings/global.d.ts
```

## 开发约定

- API 按业务域分目录，统一使用 `ApiResult<T>`、`PageResult<T>`、`PageParam` 类型，业务成功码为 `0`。
- 页面位于 `src/views/<模块>/<页面>/index.vue`，页面私有组件放在同级 `components/` 目录。
- 组件目录名即组件名，`index.vue` 为入口。
- Hooks 以 `use-*.ts` 命名，统一放在 `src/utils/`。
- 字典通过 `DictData` 组件 + `useDictData` + Pinia `dict` store 使用。

## 说明

- 仪表盘分析/监控页、顶栏消息中心、登录页二维码 Tab 等部分内容为 EleAdminPlus 模板演示数据，接入生产前请替换为真实接口。
- 地图功能需要自行申请高德地图 Key/安全密钥并配置对应环境变量。
- IndexNow 功能依赖后端 `INDEXNOW_*` 相关环境变量。
- 项目未内置 Docker、Nginx 或 CI 配置，部署时请按实际环境补充。
