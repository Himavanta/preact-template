import { IconAlertCircle, IconRefresh, IconSearch } from '@tabler/icons-preact'
import { useCallback, useEffect, useState } from 'preact/hooks'

import { userApi, type User } from '@/api'
import { normalizeError } from '@/api/error'

import styles from './HomePage.module.scss'

/**
 * 示例页面：演示「api 模块 → 组件状态 → 渲染」的完整链路。
 * 新页面照这个骨架改即可。
 *
 * 状态管理约定：
 * - 只在单个页面用的状态用 useState，不要塞进 zustand store。
 * - 跨组件共享的状态才放 src/stores。
 */
export function HomePage() {
  const [users, setUsers] = useState<User[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [keyword, setKeyword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await userApi.list({ keyword: keyword || undefined, pageSize: 20 })
      setUsers(result.items)
      setTotal(result.total)
    } catch (err) {
      // 统一在页面边界把错误转成用户可读文案，api 层不处理 UI
      setError(normalizeError(err).message)
    } finally {
      setLoading(false)
    }
  }, [keyword])

  useEffect(() => {
    void fetchUsers()
  }, [fetchUsers])

  return (
    <div class={styles.HomePage}>
      <section class={styles.hero}>
        <h1 class={styles.title}>首页</h1>
        <p class={styles.subtitle}>
          这个页面演示了 api 模块（<code>src/api/modules/user.ts</code>）与组件状态的协作方式。
        </p>
      </section>

      <section class={styles.card}>
        <div class={styles.toolbar}>
          <input
            class={styles.input}
            value={keyword}
            placeholder='搜索用户'
            onInput={(event) => setKeyword(event.currentTarget.value)}
          />
          <button
            class={styles.button}
            type='button'
            disabled={loading}
            onClick={() => void fetchUsers()}
          >
            <IconSearch size={16} />
            查询
          </button>
          <button
            class={styles.button}
            type='button'
            disabled={loading}
            onClick={() => void fetchUsers()}
          >
            <IconRefresh size={16} />
            {loading ? '加载中' : '刷新'}
          </button>
        </div>

        {error ? (
          <p class={styles.error}>
            <IconAlertCircle size={14} /> {error}
          </p>
        ) : users.length === 0 ? (
          <p class={styles.subtitle}>暂无数据（示例接口未接后端时属正常现象）。</p>
        ) : (
          <>
            <p class={styles.subtitle}>
              共 {total} 条，已加载 {users.length} 条。
            </p>
            <ul class={styles.list}>
              {users.map((user) => (
                <li key={user.id}>
                  {user.name} — {user.email}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  )
}
