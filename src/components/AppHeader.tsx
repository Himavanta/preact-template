import { IconMoon, IconSun } from '@tabler/icons-preact'
import { useLocation } from 'preact-iso'

import { useTheme } from '@/hooks/useTheme'

import styles from './AppHeader.module.scss'

const links = [
  { href: '/', label: '首页' },
  { href: '/about', label: '关于' }
]

/** 应用名，与 index.html 的 <title>、.env 的 VITE_APP_TITLE 保持一致 */
const appTitle = import.meta.env.VITE_APP_TITLE || 'Preact App'

export function AppHeader() {
  const { path } = useLocation()
  const { isDark, toggle } = useTheme()

  return (
    <header class={styles.AppHeader}>
      <div class={styles.inner}>
        <a class={styles.brand} href='/'>
          {appTitle}
        </a>

        <nav class={styles.nav}>
          {links.map((link) => (
            <a
              key={link.href}
              class={path === link.href ? `${styles.link} ${styles.active}` : styles.link}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          class={styles.themeToggle}
          type='button'
          aria-label='切换深浅色主题'
          onClick={toggle}
        >
          {isDark ? <IconSun size={18} /> : <IconMoon size={18} />}
        </button>
      </div>
    </header>
  )
}
