import { useAuthStore } from '@/stores/auth'

import styles from './AboutPage.module.scss'

/**
 * 示例页面：演示 zustand store 的用法。
 * store 只放共享状态，页面自己的局部状态用 useState。
 */
export function AboutPage() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
  const login = useAuthStore((state) => state.login)
  const logout = useAuthStore((state) => state.logout)

  return (
    <div class={styles.AboutPage}>
      <h1>关于</h1>

      <section class={styles.card}>
        <p>当前登录状态：{isLoggedIn ? '已登录' : '未登录'}</p>

        {isLoggedIn ? (
          <button class={styles.button} type='button' onClick={() => logout()}>
            退出登录
          </button>
        ) : (
          <button class={styles.button} type='button' onClick={() => login('demo-token')}>
            模拟登录
          </button>
        )}
      </section>
    </div>
  )
}
