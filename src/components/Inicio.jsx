import {
  ArrowLeft,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  DollarSign,
  Plus,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import Hero from './Hero.jsx'
import BuscadorFiltro from './BuscadorFiltro.jsx'
import ProductoTabla from './ProductoTabla.jsx'
import { formatearMonedaCOP } from '../utils/inventario.js'

/**
 * Reúne las cifras principales, los avisos y la lista de productos para consultarlos y actualizarlos.
 */
export default function Inicio({
  kpis,
  productosPaginados,
  totalFiltrados,
  paginaActual,
  totalPaginas,
  itemsPorPagina,
  busqueda,
  categoriaSeleccionada,
  estadoSeleccionado,
  categorias,
  contadoresEstado,
  hayFiltrosActivos,
  onCambiarBusqueda,
  onCambiarCategoria,
  onCambiarEstado,
  onLimpiarFiltros,
  onCambiarPagina,
  onAbrirNuevoProducto,
  onRestaurarEjemplo,
  onVolverPortada,
  onIrAlertas,
  onAjusteRapido,
  onAbrirModalAjuste,
  onAbrirEditar,
  onAbrirEliminar,
}) {
  const tarjetasKpi = [
    {
      etiqueta: 'Total de productos',
      valor: kpis.totalProductos,
      subtexto: `${kpis.totalUnidades} unidades en bodega`,
      icono: Boxes,
      estiloIcono: 'bg-brand-teal-soft text-brand-teal',
      estiloValor: 'text-primary',
    },
    {
      etiqueta: 'Disponibles',
      valor: kpis.disponibles,
      subtexto: 'Por encima del mínimo',
      icono: CheckCircle2,
      estiloIcono: 'bg-available-bg text-available-text',
      estiloValor: 'text-available-text',
    },
    {
      etiqueta: 'Stock bajo',
      valor: kpis.stockBajo,
      subtexto: 'Requieren reposición',
      icono: AlertTriangle,
      estiloIcono: 'bg-low-bg text-low-text',
      estiloValor: 'text-low-text',
    },
    {
      etiqueta: 'Agotados',
      valor: kpis.agotados,
      subtexto: 'Sin existencias',
      icono: XCircle,
      estiloIcono: 'bg-out-bg text-out-text',
      estiloValor: 'text-out-text',
    },
    {
      etiqueta: 'Valor del inventario',
      valor: formatearMonedaCOP(kpis.valorTotal),
      subtexto: 'Valorización total (COP)',
      icono: DollarSign,
      estiloIcono: 'bg-subtle text-primary',
      estiloValor: 'text-primary',
      esMoneda: true,
    },
  ]

  const totalCriticos = kpis.stockBajo + kpis.agotados

  return (
    <div className="flex flex-col gap-6">
      <Hero
        etiqueta="Tablero general"
        titulo="Inventario de productos"
        subtitulo="Ferretería El Constructor · Control de existencias, alertas y valorización en tiempo real."
        acciones={
          <>
            <button
              type="button"
              onClick={onVolverPortada}
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 text-sm font-semibold text-tertiary transition hover:bg-hover hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver al inicio</span>
            </button>
            <button
              type="button"
              onClick={onRestaurarEjemplo}
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 text-sm font-semibold text-tertiary transition hover:bg-hover hover:text-primary"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Restaurar datos de ejemplo</span>
            </button>
            <button
              type="button"
              onClick={onAbrirNuevoProducto}
              className="inline-flex h-10 items-center gap-2 rounded-sm bg-brand-navy px-4 text-sm font-semibold text-white transition hover:bg-brand-navy-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nuevo producto</span>
            </button>
          </>
        }
      />

      <section
        aria-label="Resumen del inventario"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {tarjetasKpi.map((tarjeta) => {
          const Icono = tarjeta.icono
          return (
            <article
              key={tarjeta.etiqueta}
              className="flex items-center gap-3.5 rounded-lg border border-border-subtle bg-surface p-4 sm:p-5"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${tarjeta.estiloIcono}`}
              >
                <Icono className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-tertiary">
                  {tarjeta.etiqueta}
                </p>
                <p
                  className={`font-display truncate font-bold tabular-nums ${
                    tarjeta.esMoneda ? 'text-xl sm:text-2xl' : 'text-3xl'
                  } ${tarjeta.estiloValor}`}
                >
                  {tarjeta.valor}
                </p>
                <p className="truncate text-xs text-tertiary">
                  {tarjeta.subtexto}
                </p>
              </div>
            </article>
          )
        })}
      </section>

      {totalCriticos > 0 && (
        <div
          role="status"
          className="flex flex-col items-start justify-between gap-3 rounded-lg border border-low-border bg-low-bg px-5 py-4 text-low-text sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-surface/80 text-low-text">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-sm font-medium">
              <span className="font-bold">{kpis.stockBajo}</span> productos con
              stock bajo y <span className="font-bold">{kpis.agotados}</span>{' '}
              agotados necesitan reposición.
            </p>
          </div>

          <button
            type="button"
            onClick={onIrAlertas}
            className="h-9 shrink-0 rounded-sm border border-low-text bg-transparent px-4 text-sm font-semibold text-low-text transition hover:bg-surface"
          >
            Ver productos por reponer
          </button>
        </div>
      )}

      <BuscadorFiltro
        busqueda={busqueda}
        onCambiarBusqueda={onCambiarBusqueda}
        categoriaSeleccionada={categoriaSeleccionada}
        onCambiarCategoria={onCambiarCategoria}
        estadoSeleccionado={estadoSeleccionado}
        onCambiarEstado={onCambiarEstado}
        categorias={categorias}
        contadoresEstado={contadoresEstado}
        hayFiltrosActivos={hayFiltrosActivos}
        onLimpiarFiltros={onLimpiarFiltros}
      />

      <ProductoTabla
        productosPaginados={productosPaginados}
        totalFiltrados={totalFiltrados}
        paginaActual={paginaActual}
        totalPaginas={totalPaginas}
        itemsPorPagina={itemsPorPagina}
        onCambiarPagina={onCambiarPagina}
        onAjusteRapido={onAjusteRapido}
        onAbrirModalAjuste={onAbrirModalAjuste}
        onAbrirEditar={onAbrirEditar}
        onAbrirEliminar={onAbrirEliminar}
        onLimpiarFiltros={onLimpiarFiltros}
      />
    </div>
  )
}
