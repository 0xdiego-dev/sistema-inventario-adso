import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import Hero from './Hero.jsx'
import AlertaItem from './AlertaItem.jsx'
import { calcularEstadoProducto } from '../utils/inventario.js'

/**
 * Vista dedicada a productos con Stock Bajo o Agotado para priorizar compras de reposición.
 */
export default function Alertas({
  productos,
  onVolverInicio,
  onAbrirModalAjuste,
}) {
  const productosCriticos = productos
    .filter((producto) => calcularEstadoProducto(producto) !== 'Disponible')
    .sort((a, b) => a.stockActual - b.stockActual)

  const agotados = productosCriticos.filter(
    (p) => calcularEstadoProducto(p) === 'Agotado',
  )
  const stockBajo = productosCriticos.filter(
    (p) => calcularEstadoProducto(p) === 'Stock Bajo',
  )

  return (
    <div className="flex flex-col gap-6">
      <Hero
        etiqueta="Prioridad de compras"
        titulo="Alertas de reposición"
        subtitulo={`Se encontraron ${agotados.length} productos agotados y ${stockBajo.length} con stock bajo respecto a su umbral mínimo.`}
        acciones={
          <button
            type="button"
            onClick={onVolverInicio}
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#64748B] bg-white px-4 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al inventario</span>
          </button>
        }
      />

      {productosCriticos.length === 0 ? (
        <section className="flex flex-col items-center justify-center gap-3 rounded-lg border border-[#BBF7D0] bg-[#DCFCE7]/50 px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            Todo el inventario está al día
          </h2>
          <p className="max-w-md text-sm text-[#475569]">
            No hay productos agotados ni por debajo del stock mínimo en este momento.
          </p>
        </section>
      ) : (
        <section
          aria-label="Productos por reponer"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {productosCriticos.map((producto) => (
            <AlertaItem
              key={producto.id}
              producto={producto}
              onAbrirModalAjuste={onAbrirModalAjuste}
            />
          ))}
        </section>
      )}
    </div>
  )
}
