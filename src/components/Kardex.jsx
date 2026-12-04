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
    badge: 'bg-[#DCFCE7] text-[#15803D]',
    cantidad: 'text-[#15803D]',
    signo: '+',
    icono: ArrowDownLeft,
  },
  Salida: {
    badge: 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]',
    cantidad: 'text-[#0F172A]',
    signo: '-',
    icono: ArrowUpRight,
  },
  Merma: {
    badge: 'bg-[#FEE2E2] text-[#B91C1C]',
    cantidad: 'text-[#B91C1C]',
    signo: '-',
    icono: TrendingDown,
  },
  Ajuste: {
    badge: 'bg-[#DBEAFE] text-[#1E40AF]',
    cantidad: 'text-[#1E40AF]',
    signo: '',
    icono: SlidersHorizontal,
  },
}

/**
 * Vista de historial cronológico de movimientos (Kardex) con filtros y paginación.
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
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#64748B] bg-white px-4 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al inventario</span>
          </button>
        }
      />

      <section
        aria-label="Filtros del historial"
        className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:flex-wrap sm:items-end sm:p-5"
      >
        <div className="flex flex-1 flex-col gap-2 sm:min-w-[260px] sm:max-w-[360px]">
          <label
            htmlFor="kardex-buscar"
            className="text-sm font-semibold text-[#0F172A]"
          >
            Buscar
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#475569]"
              aria-hidden="true"
            />
            <input
              id="kardex-buscar"
              type="search"
              value={busqueda}
              onChange={(e) => onCambiarBusqueda(e.target.value)}
              placeholder="Producto, SKU, responsable o motivo"
              className="h-10 w-full rounded-sm border border-[#64748B] bg-white pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#2563EB]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="kardex-fecha"
            className="text-sm font-semibold text-[#0F172A]"
          >
            Fecha
          </label>
          <input
            id="kardex-fecha"
            type="date"
            value={fechaFiltro}
            onChange={(e) => onCambiarFecha(e.target.value)}
            className="h-10 w-full rounded-sm border border-[#64748B] bg-white px-4 text-sm text-[#0F172A] focus:border-[#2563EB] sm:w-[192px]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="kardex-tipo"
            className="text-sm font-semibold text-[#0F172A]"
          >
            Tipo de movimiento
          </label>
          <select
            id="kardex-tipo"
            value={tipoFiltro}
            onChange={(e) => onCambiarTipo(e.target.value)}
            className="h-10 w-full rounded-sm border border-[#64748B] bg-white px-4 text-sm text-[#0F172A] focus:border-[#2563EB] sm:w-[240px]"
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
            className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#64748B] bg-white px-3.5 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </section>

      {totalFiltrados === 0 ? (
        <section className="flex flex-col items-center justify-center gap-3 rounded-lg border border-[#E2E8F0] bg-white px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8FAFC] text-[#475569] ring-1 ring-[#E2E8F0]">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            No hay movimientos que coincidan
          </h2>
          <p className="max-w-md text-sm text-[#475569]">
            Ajusta los criterios de búsqueda, fecha o tipo de movimiento para consultar el historial.
          </p>
          {hayFiltros && (
            <button
              type="button"
              onClick={onLimpiarFiltros}
              className="mt-1 inline-flex h-10 items-center gap-2 rounded-sm border border-[#64748B] bg-white px-4 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </section>
      ) : (
        <section className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
          <div className="overflow-x-auto">
            <table
              aria-label="Historial de movimientos de inventario"
              className="w-full min-w-[900px] border-collapse text-left"
            >
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold tracking-wide text-[#475569] uppercase">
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

              <tbody className="divide-y divide-[#E2E8F0] text-sm">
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
                    <tr key={mov.id} className="transition hover:bg-[#F8FAFC]/80">
                      <td className="px-5 py-3.5 whitespace-nowrap text-[#475569] tabular-nums">
                        {formatearFechaKardex(mov.fecha)}
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-[#0F172A]">
                          {mov.productoNombre}
                        </p>
                        <p className="text-xs font-medium text-[#475569]">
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
                        <p className="font-medium text-[#0F172A]">
                          {mov.responsable || 'Administrador'}
                        </p>
                        {mov.motivo && (
                          <p className="text-xs text-[#475569]">{mov.motivo}</p>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-right tabular-nums">
                        <span className="text-base font-bold text-[#0F172A]">
                          {mov.stockNuevo}
                        </span>
                        <span className="block text-xs text-[#475569]">
                          antes: {mov.stockAnterior}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] px-5 py-4 sm:flex-row">
            <p className="text-sm text-[#475569]">
              Mostrando <span className="font-semibold text-[#0F172A]">{inicioRango}</span>–
              <span className="font-semibold text-[#0F172A]">{finRango}</span> de{' '}
              <span className="font-semibold text-[#0F172A]">{totalFiltrados}</span>{' '}
              movimientos
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={paginaActual <= 1}
                onClick={() => onCambiarPagina(paginaActual - 1)}
                className="h-9 rounded-sm border border-[#64748B] bg-white px-3 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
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
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-[#64748B] bg-white text-[#475569] hover:bg-[#F8FAFC]'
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
                className="h-9 rounded-sm border border-[#64748B] bg-white px-3 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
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
