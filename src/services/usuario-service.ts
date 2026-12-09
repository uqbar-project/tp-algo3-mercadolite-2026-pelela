class UsuarioService {
  usuario: string = ''

  login(usuario: string) {
    this.usuario = usuario
  }

  logout() {
    this.usuario = ''
  }
}

export const usuarioService = new UsuarioService()
