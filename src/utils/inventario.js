const MESES_CORTOS = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
]

/**
 * Calcula el estado de inventario de un producto según sus existencias y stock mínimo.
 */
export function calcularEstadoProducto(producto) {
  const stock = Number(producto.stockActual)
  const minimo = Number(producto.stockMinimo)

  if (stock === 0) return 'Agotado'
  if (stock <= minimo) return 'Stock Bajo'
  return 'Disponible'
}

/**
 * Formatea un valor numérico en pesos colombianos (ej. $34.500).
 */
export function formatearMonedaCOP(valor) {
  const numero = Math.round(Number(valor) || 0)
  return `$${numero.toLocaleString('es-CO')}`
}

/**
 * Convierte "YYYY-MM-DD HH:mm" en un texto legible como "26 oct 2026, 09:12".
 */
export function formatearFechaKardex(fechaStr) {
  if (!fechaStr || !fechaStr.includes(' ')) return fechaStr || ''
  const [fechaParte, horaParte] = fechaStr.split(' ')
  const [anio, mes, dia] = fechaParte.split('-')
  const mesIdx = Number(mes) - 1
  const nombreMes = MESES_CORTOS[mesIdx] || mes
  return `${Number(dia)} ${nombreMes} ${anio}, ${horaParte}`
}

/**
 * Obtiene la fecha y hora actual en formato "YYYY-MM-DD HH:mm" para nuevos registros Kardex.
 */
export function obtenerFechaActualKardex() {
  const ahora = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  const anio = ahora.getFullYear()
  const mes = pad(ahora.getMonth() + 1)
  const dia = pad(ahora.getDate())
  const horas = pad(ahora.getHours())
  const minutos = pad(ahora.getMinutes())
  return `${anio}-${mes}-${dia} ${horas}:${minutos}`
}

/**
 * Calcula los indicadores KPI globales a partir del catálogo actual.
 */
export function calcularKpisInventario(productos) {
  return productos.reduce(
    (acc, producto) => {
      const estado = calcularEstadoProducto(producto)
      acc.totalProductos += 1
      acc.totalUnidades += Number(producto.stockActual)
      acc.valorTotal +=
        Number(producto.precioUnitario) * Number(producto.stockActual)

      if (estado === 'Disponible') acc.disponibles += 1
      else if (estado === 'Stock Bajo') acc.stockBajo += 1
      else acc.agotados += 1

      return acc
    },
    {
      totalProductos: 0,
      totalUnidades: 0,
      disponibles: 0,
      stockBajo: 0,
      agotados: 0,
      valorTotal: 0,
    },
  )
}
