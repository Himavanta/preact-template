import { userApiMock } from './mock/user'
import { userApi as userApiReal } from './modules/user'

/**
 * 接口统一出口。
 *
 * 页面和 store 一律从这里 import，不直接引用 modules/* 或 mock/*。
 * 切换假数据与真实接口只改 `.env.local` 里的 VITE_USE_MOCK，调用方不动。
 */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export const userApi: typeof userApiReal = USE_MOCK ? userApiMock : userApiReal

export type { User, UserApi, UserListQuery } from './modules/user'
export type { Paginated } from '@/types'
