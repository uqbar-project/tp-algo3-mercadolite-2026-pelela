export class HeaderBusqueda {
  texto = ''
  buscar!: () => Promise<void>

  async buscarProductos() {
    await this.buscar()
  }
}
