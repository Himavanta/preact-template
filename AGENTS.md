# preact-template

Preact 项目模版。TypeScript + Vite+ + preact-iso + zustand + ky + SCSS Modules。

## 动手前先查文档

**涉及依赖的 API、配置项、插件用法，先读对应文档，不要凭记忆写。**
这几个库都在快速迭代（Preact 11 是新大版本），训练数据里的写法大概率已过时。

| 依赖           | 文档                                         | 什么时候查                                              |
| -------------- | -------------------------------------------- | ------------------------------------------------------- |
| Vite+          | https://viteplus.dev/llms.txt                | `vp` 命令、`vite.config.ts` 各配置块、env / hooks       |
| Vite           | https://vite.dev/llms.txt                    | 插件、`resolve.alias`、环境变量、构建选项               |
| Preact         | https://preactjs.com/llms.txt                | hooks、`preact/compat`、与 React 的差异、Preact 11 变化 |
| preact-iso     | https://preactjs.com/guide/v11/preact-iso.md | `<Router>` / `<Route>` / `lazy()` / `useLocation`       |
| zustand        | https://zustand.docs.pmnd.rs/llms.txt        | store 定义、selector、中间件                            |
| Tabler Icons   | https://tabler.io/llms.txt                   | 找图标名、确认图标集合                                  |
| Oxlint / Oxfmt | https://oxc.rs/llms.txt                      | lint 规则名、格式化选项                                 |

具体页面在路径后加 `.md` 就能拿 Markdown 全文（Preact 与 zustand 文档站都支持）。

没有 llms.txt 的：TypeScript、Sass、pnpm 查各自官网；ky 没有官网，
读 `node_modules/ky/readme.md`（含完整 options 与 hook 说明）。
Vite+ 的完整文档本地也有一份：`node_modules/vite-plus/docs`。

## 技术栈

| 领域          | 选型                         | 说明                                                          |
| ------------- | ---------------------------- | ------------------------------------------------------------- |
| 构建 / 工具链 | **Vite+**（`vp`）            | 注意 `vp <cmd>` 是内置命令，`vp run <script>` 才是 npm script |
| 框架          | Preact 11                    | 函数组件 + hooks，**不用 class 组件**                         |
| 类型          | TypeScript 7                 | `tsc -b` 做类型检查                                           |
| 路由          | preact-iso，**JSX 声明式**   | `<Route path component />` 写在 `src/router/AppRoutes.tsx`    |
| 状态          | zustand 5                    | 主入口（走 react 的 useSyncExternalStore，经 preact/compat）  |
| 请求          | ky，封装在 `src/api`         | 业务代码不直接 import ky                                      |
| 样式          | SCSS Modules                 | `*.module.scss`，见「样式规范」                               |
| 图标          | `@tabler/icons-preact`       | 只 import 组件，不写 `i-xxx` 字符串                           |
| 格式化 / Lint | Oxfmt + Oxlint（`vp check`） |                                                               |

## 目录职责

```
src/
├── api/            # 网络层，唯一允许 import ky 的地方
│   ├── index.ts    # 统一出口，按 VITE_USE_MOCK 切换 mock / 真实接口
│   ├── client.ts   # ky 实例、泛型请求方法、token 存取
│   ├── error.ts    # ApiError 与错误归一化
│   ├── modules/    # 真实接口，按业务域分文件：user.ts / order.ts
│   └── mock/        # 假数据，按业务域分文件，与 modules 同签名
├── assets/         # 参与构建的静态资源
├── components/     # 跨页面复用的组件（AppHeader 等）
├── hooks/          # useXxx 自定义 hook，纯逻辑
├── layouts/        # 布局壳：AppLayout.tsx
├── pages/          # 路由组件，后缀固定 Page：HomePage.tsx
├── router/         # AppRoutes.tsx，路由声明
├── stores/         # zustand store，按域分文件
├── styles/         # main.css（入口）+ tokens.css（设计变量）
├── types/          # 跨模块共享类型
└── utils/          # 无状态纯函数
```

分层规则（违反即视为错误）：

- 页面和 store 从 `@/api`（统一出口）取接口，**不直接 import `api/modules/*` 或 `api/mock/*`**，
  否则切换 mock 时会漏改。
- `pages/` 只能组合 `@/api`、`stores`、`hooks`、`components`，不直接 import `ky`。
- `api/` 不 import 任何 Preact、store、组件。它只管拼路径和声明类型。
- `stores/` 不 import 组件，也不做路由跳转。
- `components/` 不 import `pages/`。
- `utils/` 必须是无副作用的纯函数，不 import 上面任何一层。

## 样式规范

**只有一种合法写法：SCSS Modules。** 不写全局样式文件（除了 `src/styles/`），
不引入 Tailwind / WindiCSS / UnoCSS / styled-components 等方案。

```tsx
import styles from './Xxx.module.scss'

export function Xxx() {
  return <div class={styles.Xxx}></div>
}
```

约定：

- 样式文件与组件同名同目录：`HomePage.tsx` + `HomePage.module.scss`。
- CSS class 命名用 **PascalCase，与文件名一致**（`.HomePage`、`.AppHeader`），
  子元素用 camelCase（`.toolbar`、`.inner`）。
- 允许嵌套，但要克制，超过 3 层就拆组件。
- 颜色、间距等设计值从 `src/styles/tokens.css` 的 CSS 变量取
  （`var(--color-text-muted)`、`var(--color-border)`、`var(--radius)`），
  不要在组件里硬编码色值。
- 全局样式只写在 `src/styles/main.css`，通过 `main.tsx` 引入一次。

## 常用任务

### 加一个页面

1. 新建 `src/pages/XxxPage.tsx`，导出具名组件（`export function XxxPage()`），
   同目录加 `XxxPage.module.scss`。
2. 在 `src/router/AppRoutes.tsx` 里加一行：

   ```tsx
   // 首屏页面直接 import，其他用 lazy() 做代码分割
   const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => m.AboutPage))

   <Route path='/about' component={AboutPage} />
   ```

   `path` 用 kebab-case（`/user-settings`）。

3. 兜底路由 `<Route default component={NotFoundPage} />` 永远放最后。
4. `lazy()` 默认要默认导出；用具名导出时要写 `.then((m) => m.XxxPage)`。

### 加一个接口

1. 在 `src/api/modules/` 下找到或新建域文件（单数小写，如 `order.ts`）。
2. 先声明接口形状 interface，再写实现。形状是真实实现与 mock 的共用契约：

   ```ts
   export interface OrderApi {
     getById: (id: string) => Promise<Order>
   }

   export const orderApi: OrderApi = {
     getById: (id) => api.get<Order>(`orders/${id}`)
   }
   ```

3. 在 `src/api/mock/order.ts` 写同签名的假数据实现（`export const orderApiMock: OrderApi`），
   供后端未就绪时使用。
4. 在 `src/api/index.ts` 加一行切换：

   ```ts
   export const orderApi: OrderApi = USE_MOCK ? orderApiMock : orderApiReal
   ```

5. 路径只写相对部分，`baseUrl` 由 `client.ts` 统一拼接。
6. 错误不要在这里 catch，交给调用方；需要转成用户文案时用 `normalizeError`。

### 切换假数据

`.env.local` 里设 `VITE_USE_MOCK=true` 走 `src/api/mock/`，设 `false` 或不设走真实接口。
这是编译期常量，未命中的分支连同模块会被 tree-shake 掉。

新增业务域时，**mock 与真实实现都要写**，否则切换开关会运行时报错。

### 加一个 store

1. 新建 `src/stores/xxx.ts`，用 zustand 的 `create`：

   ```ts
   interface XxxState {
     list: Item[]
     setList: (list: Item[]) => void
   }

   export const useXxxStore = create<XxxState>((set) => ({
     list: [],
     setList: (list) => set({ list })
   }))
   ```

2. store 只放跨组件共享的状态。只在单个页面用的状态用 `useState`，不要塞进 store。
3. 组件里用 selector 订阅最小切片，避免无关状态变化触发重渲染：

   ```tsx
   const list = useXxxStore((state) => state.list)
   ```

4. store 不做路由跳转（跳转交给调用方，用 `useLocation().route(...)`）。

### 加一个组件

- 跨页面复用 → `src/components/`。
- 只在某个页面用 → 放在页面同级目录，不要污染 `components/`。
- 组件名 PascalCase，文件名与组件名一致，样式文件同名。
- 组件 props 用 interface 显式声明类型，禁止 `any`。

## 图标

**图标只用 `@tabler/icons-preact` 组件，不用 `i-xxx` 字符串。**

```tsx
import { IconHome, IconPlus } from '@tabler/icons-preact'

;<IconHome size={20} />
```

- 尺寸：`size` prop（数字，px）或 CSS
- 颜色：跟随 `currentColor`，用 CSS 控制
- 描边：`stroke` / `strokeWidth` prop，默认 2
- 无障碍标题：`title` prop
- 找图标名去 https://tabler.io/icons 或读 https://tabler.io/llms.txt

本项目没有 UI 组件库，因此不存在「组件库内部图标需要 Iconify 字符串」的问题，
全部用组件即可，随构建 tree-shake，无运行时网络请求。

## 命令

```bash
vp dev              # 开发
vp run build        # 类型检查 + 构建
vp run build:app    # 只构建，不检查类型
vp run typecheck    # 只做类型检查
vp check            # 格式化 + lint + 类型检查（不加 --fix 不改文件）
vp check --fix      # 自动修复
```

### ⚠️ 两个必须知道的坑

1. **`vp build` 是内置命令，会遮蔽 `package.json` 里同名的 `build` 脚本。**
   要跑 npm script 必须 `vp run build`。本项目 `build` 脚本 = `tsc -b && vp build`，
   `vp build` 只构建不检查类型。

2. **`vp check` 对 `.tsx` 是有效的**（这点和 Vue 项目不同）。实测它能同时报出
   TS2322 类型错误、TS6133 未使用变量、eslint 未使用变量。所以 `.tsx` 的
   类型问题由 `vp check` 和 `tsc -b` 双重覆盖。

## 禁止事项

- **不凭记忆写依赖 API**。不确定 prop / 配置项 / 插件参数时先读文档，猜错比不写代价更大。
- 不用文件约定式路由。路由统一写在 `src/router/AppRoutes.tsx`。
- 不新增 UI 组件库、不新增 CSS 方案、不新增 HTTP 客户端、不新增状态库。
- 业务代码不直接 `import ky`，一律走 `src/api`。
- 不写 `any`；实在无法避免时用 `unknown` 加类型守卫。
- 不写 class 组件，只用函数组件 + hooks。
- 不在 `*.module.scss` 之外写组件样式（全局样式只放 `src/styles/`）。
- 不提交 `.env*`（除 `.env.example`）。
