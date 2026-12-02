import styles from './NotFoundPage.module.scss'

export function NotFoundPage() {
  return (
    <div class={styles.NotFoundPage}>
      <p class={styles.code}>404</p>
      <p>页面不存在或已被移除。</p>
      <a class={styles.link} href='/'>
        返回首页
      </a>
    </div>
  )
}
