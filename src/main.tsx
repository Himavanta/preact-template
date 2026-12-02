import { render } from 'preact'

import { AppRoutes } from '@/router/AppRoutes'

import './styles/main.css'

const root = document.getElementById('app')

if (!root) {
  throw new Error('未找到挂载节点 #app，检查 index.html')
}

render(<AppRoutes />, root)
