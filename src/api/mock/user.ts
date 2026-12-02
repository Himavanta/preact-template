import type { User, UserApi } from '../modules/user'

/** 模拟网络延迟，单位毫秒 */
const MOCK_DELAY = 600

let mockUsers: User[] = [
  { id: '1', name: '张三', email: 'zhangsan@example.com' },
  { id: '2', name: '李四', email: 'lisi@example.com' },
  { id: '3', name: '王五', email: 'wangwu@example.com' },
  { id: '4', name: '赵六', email: 'zhaoliu@example.com' },
  { id: '5', name: '钱七', email: 'qianqi@example.com' },
  { id: '6', name: '孙八', email: 'sunba@example.com' },
  { id: '7', name: '周九', email: 'zhoujiu@example.com' },
  { id: '8', name: '吴十', email: 'wushi@example.com' },
  { id: '9', name: '郑十一', email: 'zhengshiyi@example.com' },
  { id: '10', name: '王十二', email: 'wangshier@example.com' },
  { id: '11', name: '冯十三', email: 'fengshisan@example.com' },
  { id: '12', name: '陈十四', email: 'chenshisi@example.com' }
]

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY))
}

/**
 * 后端没就绪时用的假数据实现。
 *
 * 用 `VITE_USE_MOCK` 控制走假数据还是真接口：
 * - `.env.local` 里设 VITE_USE_MOCK=true 走这里
 * - 不设或设 false 走 src/api/modules/user.ts 的真实接口
 *
 * 接口签名与 userApi 保持一致，切换时调用方不用改代码。
 */
export const userApiMock: UserApi = {
  getById: async (id: string): Promise<User> => {
    const found = mockUsers.find((user) => user.id === id)

    if (!found) throw new Error(`用户 ${id} 不存在`)

    return delay(found)
  },

  list: async (query: { page?: number; pageSize?: number; keyword?: string } = {}) => {
    const { page = 1, pageSize = 20, keyword = '' } = query

    const filtered = keyword
      ? mockUsers.filter((user) => user.name.includes(keyword) || user.email.includes(keyword))
      : mockUsers

    const start = (page - 1) * pageSize
    const items = filtered.slice(start, start + pageSize)

    return delay({ items, total: filtered.length })
  },

  create: async (payload: Omit<User, 'id'>): Promise<User> => {
    const user: User = { ...payload, id: String(mockUsers.length + 1) }
    mockUsers = [...mockUsers, user]

    return delay(user)
  },

  update: async (id: string, payload: Partial<Omit<User, 'id'>>): Promise<User> => {
    const index = mockUsers.findIndex((user) => user.id === id)

    if (index === -1) throw new Error(`用户 ${id} 不存在`)

    const updated: User = { ...mockUsers[index]!, ...payload }
    mockUsers = mockUsers.map((user, i) => (i === index ? updated : user))

    return delay(updated)
  },

  remove: async (id: string): Promise<void> => {
    mockUsers = mockUsers.filter((user) => user.id !== id)
    await delay(undefined)
  }
}
