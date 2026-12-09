import { router } from 'pelelajs'
import { usuarioService } from '../services/usuario-service'

export class Base {
  initialize() {
    if (!usuarioService.usuario) {
      router.navigateTo('/login')
    } else {
      router.navigateTo('/home')
    }
  }
}
