import { create } from 'zustand'

import { clearToken, getToken, setToken } from '@/api/client'

/**
 * 登录态 store。
 *
 * 用 zustand 主入口（内部走 react 的 useSyncExternalStore），
 * 在 Preact 下由 @preact/preset-vite 的 react → preact/compat 别名接管。
 *
 * 约定：
 * - store 只放跨组件共享的状态，页面内一次性状态用 useState。
 * - store 不 import 组件，也不做路由跳转（跳转交给调用方）。
 */
interface AuthState {
  token: string | null
  isLoggedIn: boolean
  login: (nextToken: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: getToken(),
  get isLoggedIn() {
    return Boolean(get().token)
  },
  login: (nextToken) => {
    setToken(nextToken)
    set({ token: nextToken, isLoggedIn: true })
  },
  logout: () => {
    clearToken()
    set({ token: null, isLoggedIn: false })
  }
}))
