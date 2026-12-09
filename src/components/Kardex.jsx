import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  ClipboardList,
  RotateCcw,
  Search,
  SlidersHorizontal,
  TrendingDown,
} from 'lucide-react'
import Hero from './Hero.jsx'
import { formatearFechaKardex } from '../utils/inventario.js'

const ESTILOS_MOVIMIENTO = {
  Entrada: {
    badge: 'bg-available-bg text-available-text',
    cantidad: 'text-available-text',
    signo: '+',
    icono: ArrowDownLeft,
  },
  Salida: {
    badge: 'border border-border-subtle bg-subtle text-primary',
    cantidad: 'text-primary',
    signo: '-',
    icono: ArrowUpRight,
  },
  Merma: {
    badge: 'bg-out-bg text-out-text',
    cantidad: 'text-out-text',
    signo: '-',
    icono: TrendingDown,
  },
  Ajuste: {
    badge: 'bg-brand-teal-soft text-brand-teal',
    cantidad: 'text-brand-teal',
    signo: '',
    icono: SlidersHorizontal,
  },
}

/**
 * Muestra el historial de entradas, salidas y correcciones de existencias.
 */
export default function Kardex({
  movimientosPaginados,
  totalFiltrados,
  paginaActual,
  totalPaginas,
  itemsPorPagina,
  busqueda,
  fechaFiltro,
  tipoFiltro,
  onCambiarBusqueda,
  onCambiarFecha,
  onCambiarTipo,
  onLimpiarFiltros,
  onCambiarPagina,
  onVolverInicio,
}) {
  const hayFiltros = Boolean(busqueda.trim() || fechaFiltro || tipoFiltro !== 'Todos')
  const inicioRango =
    totalFiltrados === 0 ? 0 : (paginaActual - 1) * itemsPorPagina + 1
  const finRango = Math.min(paginaActual * itemsPorPagina, totalFiltrados)
  const paginas = Array.from({ length: totalPaginas }, (_, idx) => idx + 1)

  return (
    <div className="flex flex-col gap-6">
      <Hero
        etiqueta="Auditoría e historial"
        titulo="Historial de Movimientos (Kardex)"
        subtitulo="Registro de entradas, salidas, mermas y ajustes de inventario con trazabilidad completa."
        acciones={
          <button
            type="button"
            onClick={onVolverInicio}
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 text-sm font-semibold text-tertiary transition hover:bg-hover hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al inventario</span>
          </button>
        }
      />

      <section
        aria-label="Filtros del historial"
        className="flex flex-col gap-4 rounded-lg border border-border-subtle bg-surface p-4 sm:flex-row sm:flex-wrap sm:items-end sm:p-5"
      >
        <div className="flex flex-1 flex-col gap-2 sm:min-w-[260px] sm:max-w-[360px]">
          <label
            htmlFor="kardex-buscar"
            className="text-sm font-semibold text-primary"
          >
            Buscar
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-tertiary"
              aria-hidden="true"
            />
            <input
              id="kardex-buscar"
              type="search"
              value={busqueda}
              onChange={(e) => onCambiarBusqueda(e.target.value)}
              placeholder="Producto, SKU, responsable o motivo"
              className="h-10 w-full rounded-sm border border-border-strong bg-surface pr-4 pl-10 text-sm text-primary placeholder:text-tertiary focus:border-brand-teal"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="kardex-fecha"
            className="text-sm font-semibold text-primary"
          >
            Fecha
          </label>
          <input
            id="kardex-fecha"
            type="date"
            value={fechaFiltro}
            onChange={(e) => onCambiarFecha(e.target.value)}
            className="h-10 w-full rounded-sm border border-border-strong bg-surface px-4 text-sm text-primary focus:border-brand-teal sm:w-[192px]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="kardex-tipo"
            className="text-sm font-semibold text-primary"
          >
            Tipo de movimiento
          </label>
          <select
            id="kardex-tipo"
            value={tipoFiltro}
            onChange={(e) => onCambiarTipo(e.target.value)}
            className="h-10 w-full rounded-sm border border-border-strong bg-surface px-4 text-sm text-primary focus:border-brand-teal sm:w-[240px]"
          >
            <option value="Todos">Todos</option>
            <option value="Entradas">Entradas</option>
            <option value="Salidas">Salidas</option>
            <option value="Ajustes/Mermas">Ajustes/Mermas</option>
          </select>
        </div>

        {hayFiltros && (
          <button
            type="button"
            onClick={onLimpiarFiltros}
            className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-border-strong bg-surface px-3.5 text-sm font-semibold text-tertiary transition hover:bg-hover hover:text-primary"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </section>

      {totalFiltrados === 0 ? (
        <section className="flex flex-col items-center justify-center gap-3 rounded-lg border border-border-subtle bg-surface px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-subtle text-tertiary ring-1 ring-border-subtle">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg font-bold text-primary">
            No hay movimientos que coincidan
          </h2>
          <p className="max-w-md text-sm text-tertiary">
            Ajusta los criterios de búsqueda, fecha o tipo de movimiento para consultar el historial.
          </p>
          {hayFiltros && (
            <button
              type="button"
              onClick={onLimpiarFiltros}
              className="mt-1 inline-flex h-10 items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 text-sm font-semibold text-tertiary transition hover:bg-hover"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </section>
      ) : (
        <section className="overflow-hidden rounded-lg border border-border-subtle bg-surface">
          <div className="overflow-x-auto">
            <table
              aria-label="Historial de movimientos de inventario"
              className="w-full min-w-[900px] border-collapse text-left"
            >
              <thead>
                <tr className="border-b border-border-subtle bg-subtle text-xs font-semibold tracking-wide text-tertiary uppercase">
                  <th scope="col" className="px-5 py-3.5">
                    Fecha y hora
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Producto
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Tipo
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right">
                    Cantidad
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Responsable / Motivo
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    Stock final
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border-subtle text-sm">
                {movimientosPaginados.map((mov) => {
                  const estilo =
                    ESTILOS_MOVIMIENTO[mov.tipo] || ESTILOS_MOVIMIENTO.Ajuste
                  const Icono = estilo.icono
                  const esIncremento =
                    mov.stockNuevo >= mov.stockAnterior && mov.tipo !== 'Salida' && mov.tipo !== 'Merma'
                  const prefijoCantidad =
                    mov.tipo === 'Ajuste'
                      ? esIncremento
                        ? '+'
                        : '-'
                      : estilo.signo

                  return (
                    <tr key={mov.id} className="transition hover:bg-hover">
                      <td className="px-5 py-3.5 whitespace-nowrap text-tertiary tabular-nums">
                        {formatearFechaKardex(mov.fecha)}
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-primary">
                          {mov.productoNombre}
                        </p>
                        <p className="text-xs font-medium text-tertiary">
                          {mov.sku}
                        </p>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${estilo.badge}`}
                        >
                          <Icono className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{mov.tipo}</span>
                        </span>
                      </td>

                      <td
                        className={`px-4 py-3.5 text-right text-base font-bold tabular-nums ${estilo.cantidad}`}
                      >
                        {prefijoCantidad}
                        {mov.cantidad}
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="font-medium text-primary">
                          {mov.responsable || 'Administrador'}
                        </p>
                        {mov.motivo && (
                          <p className="text-xs text-tertiary">{mov.motivo}</p>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-right tabular-nums">
                        <span className="text-base font-bold text-primary">
                          {mov.stockNuevo}
                        </span>
                        <span className="block text-xs text-tertiary">
                          antes: {mov.stockAnterior}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-border-subtle px-5 py-4 sm:flex-row">
            <p className="text-sm text-tertiary">
              Mostrando <span className="font-semibold text-primary">{inicioRango}</span>–
              <span className="font-semibold text-primary">{finRango}</span> de{' '}
              <span className="font-semibold text-primary">{totalFiltrados}</span>{' '}
              movimientos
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
      )}
    </div>
  )
}
