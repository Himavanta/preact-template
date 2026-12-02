import { lazy, LocationProvider, Route, Router } from 'preact-iso'

import { AppLayout } from '@/layouts/AppLayout'
import { HomePage } from '@/pages/HomePage'

/**
 * 路由表。
 *
 * 用 preact-iso 原生的 JSX 声明式写法（<Route path component />），
 * 而不是手写数组配置——这是 preact-iso 的设计方式，硬套数组反而要自己实现遍历。
 *
 * 添加页面的步骤：
 * 1. 新建 `src/pages/XxxPage.tsx`，导出具名组件 `XxxPage`。
 * 2. 在本文件加一行：首屏页面直接 import（同步），其余用 lazy() 做代码分割。
 * 3. 兜底用 `<NotFoundPage default />`，放在最后。
 *
 * 注意 lazy() 默认要求默认导出；用 `.then((m) => m.XxxPage)` 可指定具名导出。
 */
const AboutPage = lazy(() => import('@/pages/AboutPage').then((module) => module.AboutPage))
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => module.NotFoundPage)
)

export function AppRoutes() {
  return (
    <LocationProvider>
      <AppLayout>
        <Router>
          <Route path='/' component={HomePage} />
          <Route path='/about' component={AboutPage} />
          <Route default component={NotFoundPage} />
        </Router>
      </AppLayout>
    </LocationProvider>
  )
}
