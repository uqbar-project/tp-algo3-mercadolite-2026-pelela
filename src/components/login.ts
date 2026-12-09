import { router, toast, ToastSeverity } from 'pelelajs'
import { usuarioService } from '../services/usuario-service'

export class Login {
  usuario: string = ''
  
  ingresar() {
    if (!this.usuario || this.usuario.trim() === '') {
      toast.message('Debe ingresar un nombre de usuario', ToastSeverity.error)
      return
    }
    usuarioService.login(this.usuario)
    router.navigateTo('/home')
  }
}
