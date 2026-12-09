export class Iniciales {
  valor!: string

  get iniciales(): string {
    if (!this.valor) return 'NA'
    const palabras = (this.valor ?? '').split(' ')
    const primeraInicial = palabras[0][0]
    const segundaInicial = palabras[1]?.[0]
    return `${primeraInicial}${segundaInicial}` 
  }

}
