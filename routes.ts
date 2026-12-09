import type { RouteDefinition } from 'pelelajs'
import { Base } from './src/components/base'
import { DetalleProducto } from './src/components/common/detalle-producto'
import { Home } from './src/components/home'
import { Login } from './src/components/login'

export const routes: RouteDefinition[] = [
  { path: '/', component: Base },
  { path: '/login', component: Login },
  { path: '/home', component: Home },
  { path: '/detalle-producto/:id', component: DetalleProducto },
]
