# preact-template

Preact 项目模版：TypeScript + Vite+ + preact-iso + zustand + ky + SCSS Modules。

面向 AI coding 场景做了约定与工程化配置，开箱即用。

## 快速开始

```bash
vp install
vp dev
```

环境要求：Node.js `>=22.12`、pnpm 12.25（`devEngines` 已声明，`vp install` 会自动下载）。

## 假数据

后端没就绪时，`.env.local` 里设 `VITE_USE_MOCK=true`（`.env.example` 已给出示例），
页面直接走 `src/api/mock/` 的假数据，能完整跑通增删改查交互。

```bash
cp .env.example .env.local
# 默认就是 VITE_USE_MOCK=true，启动即可看到 12 条示例用户
vp dev
```

关闭时设为 `false`，走 `src/api/modules/` 的真实接口。开关是编译期常量，
未命中的实现会被 tree-shake 掉，不会白打包。

## 命令

| 命令               | 作用                                 |
| ------------------ | ------------------------------------ |
| `vp dev`           | 启动开发服务器                       |
| `vp run build`     | 类型检查 + 生产构建                  |
| `vp run build:app` | 只构建，不做类型检查                 |
| `vp run typecheck` | 类型检查                             |
| `vp check`         | 格式化 + lint + 类型检查（不改文件） |
| `vp check --fix`   | 格式化 + lint + 自动修复             |
| `vp preview`       | 预览构建产物                         |

> ⚠️ `vp <name>` 优先匹配内置命令，`vp build` 只构建不检查类型。跑 npm script
> 必须加 `run`：`vp run build`。

## 目录

```
src/
├── api/            # 网络层
│   ├── index.ts    # 统一出口，按 VITE_USE_MOCK 切换 mock / 真实接口
│   ├── client.ts   # ky 实例
│   ├── error.ts    # ApiError 归一化
│   ├── modules/    # 真实接口，按业务域分文件
│   └── mock/        # 假数据，同样按业务域分文件
├── components/     # 跨页面复用组件
├── hooks/          # useXxx 自定义 hook
├── layouts/        # 布局壳
├── pages/          # 页面，后缀 Page
├── router/         # AppRoutes.tsx，JSX 声明式路由
├── stores/         # zustand store
├── styles/         # main.css 入口 + tokens.css 设计变量
├── types/          # 共享类型
└── utils/          # 纯函数
```

详细约定（分层规则、样式规范、加页面/接口/store 的步骤）见 [AGENTS.md](./AGENTS.md)。

## 给 AI 助手

项目根目录的 [AGENTS.md](./AGENTS.md) 是本模版的约定入口，其中「动手前先查文档」
一节列出了每个依赖的文档地址。用 Claude Code、Codex、Cursor 等工具时无需额外配置，
它们会读取 AGENTS.md；其他工具可把它当作 system prompt 的补充。

## 技术决策记录

- **路由用 preact-iso 的 JSX 声明式写法**：`<Route path component />` 直接写在
  `AppRoutes.tsx`。这是 preact-iso 的原生设计，硬套数组配置表反而要自己实现遍历，
  也拿不到它的 `lazy()` 代码分割和异步路由能力。
- **样式只用 SCSS Modules**：`*.module.scss` 与组件同名同目录，class 用 PascalCase
  对齐文件名。不引入 Tailwind。
- **图标只用组件**：`@tabler/icons-preact` 随构建 tree-shake。避免引入 Iconify 运行时和外部请求。
- **ky 封装在 `src/api`**：`client.ts` 提供泛型方法、统一超时/重试/token 注入，
  `error.ts` 把 ky 的各类错误归一成 `ApiError`。
