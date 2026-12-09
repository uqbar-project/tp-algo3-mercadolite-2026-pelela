import type { RouteDefinition } from 'pelelajs'
import { Base } from './src/components/base'
import { Login } from './src/components/login'
import { Home } from './src/components/home'
import { DetalleProducto } from './src/components/common/detalle-producto'

export const routes: RouteDefinition[] = [
  { path: '/', component: Base },
  { path: '/login', component: Login },
  { path: '/home', component: Home },
  { path: '/detalle-producto/:id', component: DetalleProducto },
]
