import { useEffect, useRef } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Minus,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  XCircle,
} from 'lucide-react'
import {
  calcularEstadoProducto,
  formatearMonedaCOP,
} from '../utils/inventario.js'

const BADGE_POR_ESTADO = {
  Disponible: {
    clase: 'bg-available-bg text-available-text',
    textoStock: 'text-primary',
    icono: CheckCircle2,
  },
  'Stock Bajo': {
    clase: 'bg-low-bg text-low-text',
    textoStock: 'text-low-text',
    icono: AlertTriangle,
  },
  Agotado: {
    clase: 'bg-out-bg text-out-text',
    textoStock: 'text-out-text',
    icono: XCircle,
  },
}

/**
 * Muestra los productos, sus existencias y su valor estimado, con acciones para actualizarlos.
 */
export default function ProductoTabla({
  productosPaginados,
  totalFiltrados,
  paginaActual,
  totalPaginas,
  itemsPorPagina,
  onCambiarPagina,
  onAjusteRapido,
  onAbrirModalAjuste,
  onAbrirEditar,
  onAbrirEliminar,
  onLimpiarFiltros,
}) {
  const bottomScrollRef = useRef(null)
  const tableScrollRef = useRef(null)
  const tableRef = useRef(null)
  const spacerRef = useRef(null)

  useEffect(() => {
    const tabla = tableRef.current
    const espaciador = spacerRef.current
    if (!tabla || !espaciador) return

    const actualizarAncho = () => {
      espaciador.style.width = `${tabla.scrollWidth}px`
    }

    actualizarAncho()
    const observer = new ResizeObserver(actualizarAncho)
    observer.observe(tabla)
    return () => observer.disconnect()
  }, [productosPaginados])

  if (totalFiltrados === 0) {
    return (
      <section className="flex flex-col items-center justify-center gap-3 rounded-lg border border-border-subtle bg-surface px-6 py-14 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-subtle text-tertiary ring-1 ring-border-subtle">
          <Package className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="font-display text-lg font-bold text-primary">
          No se encontraron productos
        </h2>
        <p className="max-w-md text-sm text-tertiary">
          Ningún artículo coincide con los filtros de búsqueda, categoría o estado seleccionados.
        </p>
        <button
          type="button"
          onClick={onLimpiarFiltros}
          className="mt-1 inline-flex h-10 items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 text-sm font-semibold text-tertiary transition hover:bg-hover"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Limpiar filtros</span>
        </button>
      </section>
    )
  }

  const inicioRango = (paginaActual - 1) * itemsPorPagina + 1
  const finRango = Math.min(paginaActual * itemsPorPagina, totalFiltrados)
  const paginas = Array.from({ length: totalPaginas }, (_, idx) => idx + 1)

  const sincronizarScroll = (origen, destino) => {
    if (origen.current && destino.current && destino.current.scrollLeft !== origen.current.scrollLeft) {
      destino.current.scrollLeft = origen.current.scrollLeft
    }
  }

  return (
    <section className="rounded-lg border border-border-subtle bg-surface">
      <div
        ref={tableScrollRef}
        onScroll={() => sincronizarScroll(tableScrollRef, bottomScrollRef)}
        className="tabla-sin-barra"
      >
        <table
          ref={tableRef}
          aria-label="Listado de productos"
          className="w-full min-w-[980px] border-collapse text-left"
        >
          <thead>
            <tr className="border-b border-border-subtle bg-subtle text-xs font-semibold tracking-wide text-tertiary uppercase">
              <th scope="col" className="px-5 py-3.5">
                Producto
              </th>
              <th scope="col" className="px-4 py-3.5">
                Categoría
              </th>
              <th scope="col" className="px-4 py-3.5 text-right">
                Precio
              </th>
              <th scope="col" className="px-4 py-3.5 text-right">
                Stock
              </th>
              <th scope="col" className="px-4 py-3.5 text-right">
                Stock mín.
              </th>
              <th scope="col" className="px-4 py-3.5 text-right">
                Valor total
              </th>
              <th scope="col" className="px-4 py-3.5">
                Estado
              </th>
              <th scope="col" className="px-5 py-3.5 text-right">
                Acciones
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border-subtle text-sm">
            {productosPaginados.map((producto) => {
              const estado = calcularEstadoProducto(producto)
              const estiloEstado = BADGE_POR_ESTADO[estado]
              const IconoEstado = estiloEstado.icono
              const valorTotalItem =
                Number(producto.precioUnitario) * Number(producto.stockActual)

              return (
                <tr
                  key={producto.id}
                  className="transition hover:bg-hover"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-sm bg-hover text-tertiary">
                        <Package className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-primary">
                          {producto.nombre}
                        </p>
                        <p className="text-xs font-medium text-tertiary">
                          {producto.sku} · {producto.unidad || 'Unidad'}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-tertiary">
                    {producto.categoria}
                  </td>

                  <td className="px-4 py-3.5 text-right font-medium text-primary tabular-nums">
                    {formatearMonedaCOP(producto.precioUnitario)}
                  </td>

                  <td className="px-4 py-3.5 text-right tabular-nums">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        disabled={producto.stockActual === 0}
                        onClick={() => onAjusteRapido(producto.id, -1)}
                        aria-label={`Disminuir 1 unidad a ${producto.nombre}`}
                        title="Restar 1 unidad"
                        className="flex h-7 w-7 items-center justify-center rounded-sm border border-border-subtle bg-surface text-tertiary transition hover:border-border-strong hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <span
                        className={`min-w-[2.25rem] text-center text-base font-bold ${estiloEstado.textoStock}`}
                      >
                        {producto.stockActual}
                      </span>

                      <button
                        type="button"
                        onClick={() => onAjusteRapido(producto.id, 1)}
                        aria-label={`Aumentar 1 unidad a ${producto.nombre}`}
                        title="Sumar 1 unidad"
                        className="flex h-7 w-7 items-center justify-center rounded-sm border border-border-subtle bg-surface text-tertiary transition hover:border-border-strong hover:bg-hover"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-right text-tertiary tabular-nums">
                    {producto.stockMinimo}
                  </td>

                  <td className="px-4 py-3.5 text-right font-semibold text-primary tabular-nums">
                    {formatearMonedaCOP(valorTotalItem)}
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${estiloEstado.clase}`}
                    >
                      <IconoEstado className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{estado}</span>
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onAbrirModalAjuste(producto)}
                        aria-label={`Ajustar stock de ${producto.nombre}`}
                        title="Ajustar existencias"
                        className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-brand-teal bg-brand-teal-soft px-2.5 text-xs font-semibold text-brand-teal transition hover:bg-brand-teal-soft"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ajustar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onAbrirEditar(producto)}
                        aria-label={`Editar ${producto.nombre}`}
                        title="Editar producto"
                        className="inline-flex h-8 items-center gap-1 rounded-sm border border-border-strong bg-surface px-2.5 text-xs font-semibold text-tertiary transition hover:bg-hover hover:text-primary"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Editar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onAbrirEliminar(producto)}
                        aria-label={`Eliminar ${producto.nombre}`}
                        title="Eliminar producto"
                        className="inline-flex h-8 items-center gap-1 rounded-sm border border-out-border bg-surface px-2.5 text-xs font-semibold text-out-text transition hover:bg-out-bg"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Facilita recorrer la tabla en pantallas estrechas sin perder el control de desplazamiento. */}
      <div
        ref={bottomScrollRef}
        onScroll={() => sincronizarScroll(bottomScrollRef, tableScrollRef)}
        className="tabla-scroll sticky bottom-0 z-20 border-t border-border-subtle bg-subtle"
        aria-hidden="true"
      >
        <div ref={spacerRef} className="h-[1px]" />
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-border-subtle px-5 py-4 sm:flex-row">
        <p className="text-sm text-tertiary">
          Mostrando <span className="font-semibold text-primary">{inicioRango}</span>–
          <span className="font-semibold text-primary">{finRango}</span> de{' '}
          <span className="font-semibold text-primary">{totalFiltrados}</span>{' '}
          productos
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={paginaActual <= 1}
            onClick={() => onCambiarPagina(paginaActual - 1)}
            className="h-9 rounded-sm border border-border-strong bg-surface px-3 text-sm font-semibold text-tertiary transition hover:bg-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Anterior
          </button>

          {paginas.map((numero) => {
            const activa = numero === paginaActual
            return (
              <button
                key={numero}
                type="button"
                aria-current={activa ? 'page' : undefined}
                onClick={() => onCambiarPagina(numero)}
                className={`h-9 min-w-[36px] rounded-sm border px-3 text-sm font-semibold transition ${
                  activa
                    ? 'border-brand-teal bg-brand-navy text-white'
                    : 'border-border-strong bg-surface text-tertiary hover:bg-hover'
                }`}
              >
                {numero}
              </button>
            )
          })}

          <button
            type="button"
            disabled={paginaActual >= totalPaginas}
            onClick={() => onCambiarPagina(paginaActual + 1)}
            className="h-9 rounded-sm border border-border-strong bg-surface px-3 text-sm font-semibold text-tertiary transition hover:bg-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      </div>
    </section>
  )
}
