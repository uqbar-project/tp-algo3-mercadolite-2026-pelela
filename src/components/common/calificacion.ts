import { formatearNumero } from '../helpers'

export class Calificacion {
  maximo: number = 5
  calificacion: number | undefined = undefined
  mostrarCalificacion = true

  get estrellas(): string[] {
    const filled = Array(Math.floor(this.calificacion ?? 0)).fill('★')
    const empty = Array(this.maximo - Math.floor(this.calificacion ?? 0)).fill('☆')
    return [...filled, ...empty]
  }

  get calificacionFormateada(): string {
    return this.calificacion === undefined
      ? 'Sin calificaciones'
      : formatearNumero(this.calificacion)
  }
}
