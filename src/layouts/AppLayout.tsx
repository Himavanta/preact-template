import type { ComponentChildren } from 'preact'

import { AppHeader } from '@/components/AppHeader'

import styles from './AppLayout.module.scss'

interface AppLayoutProps {
  children: ComponentChildren
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div class={styles.AppLayout}>
      <AppHeader />
      <main class={styles.main}>{children}</main>
    </div>
  )
}
