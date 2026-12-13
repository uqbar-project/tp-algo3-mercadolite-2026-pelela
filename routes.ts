import type { RouteDefinition } from 'pelelajs'
import { Base } from './src/components/base'
import { DetalleProducto } from './src/components/detalle-producto'
import { HacerPedido } from './src/components/hacer-pedido'
import { Home } from './src/components/home'
import { Login } from './src/components/login'
import { MisPedidos } from './src/components/mis-pedidos'

export const routes: RouteDefinition[] = [
  { path: '/', component: Base },
  { path: '/login', component: Login },
  { path: '/home', component: Home },
  { path: '/detalle-producto/:id', component: DetalleProducto },
  { path: '/pedido', component: HacerPedido },
  { path: '/mis-pedidos', component: MisPedidos },
]
