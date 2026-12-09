export const formatearNumero = (numero: number): string =>
  formatearInterno(numero, {
    style: 'decimal',
    currency: 'ARS',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

export const formatearDinero = (numero: number): string =>
  formatearInterno(numero, {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

const formatearInterno = (numero: number, opciones: Intl.NumberFormatOptions): string =>
  numero.toLocaleString('es-AR', opciones)

export const formatearFecha = (fecha: Date): string => {
  // TODO: fix after #235
  const fechaNativa = Reflect.get(fecha, '$raw')
  const fechaAFormatear = fechaNativa instanceof Date ? fechaNativa : fecha

  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(fechaAFormatear)
    .replace(/\s+de\s+/g, ' ')
    .replace(/\./g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
