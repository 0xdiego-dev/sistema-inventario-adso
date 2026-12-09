import { RotateCcw, Search } from 'lucide-react'

/**
 * Ayuda a encontrar productos por nombre o código y a filtrar la lista por categoría o disponibilidad.
 */
export default function BuscadorFiltro({
  busqueda,
  onCambiarBusqueda,
  categoriaSeleccionada,
  onCambiarCategoria,
  estadoSeleccionado,
  onCambiarEstado,
  categorias,
  contadoresEstado,
  hayFiltrosActivos,
  onLimpiarFiltros,
}) {
  const chips = [
    { id: 'Todos', etiqueta: 'Todos', cantidad: contadoresEstado.todos },
    { id: 'Disponible', etiqueta: 'Disponible', cantidad: contadoresEstado.disponibles },
    { id: 'Stock Bajo', etiqueta: 'Stock bajo', cantidad: contadoresEstado.stockBajo },
    { id: 'Agotado', etiqueta: 'Agotado', cantidad: contadoresEstado.agotados },
  ]

  return (
    <section
      aria-label="Búsqueda y filtros"
      className="flex flex-col justify-between gap-4 rounded-lg border border-border-subtle bg-surface p-4 sm:p-5 xl:flex-row xl:items-end"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="buscar-producto"
            className="text-sm font-semibold text-primary"
          >
            Buscar producto
          </label>
          <div className="relative w-full sm:w-[320px] lg:w-[360px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-tertiary"
              aria-hidden="true"
            />
            <input
              id="buscar-producto"
              type="search"
              value={busqueda}
              onChange={(e) => onCambiarBusqueda(e.target.value)}
              placeholder="Nombre o código SKU"
              className="h-10 w-full rounded-sm border border-border-strong bg-surface pr-4 pl-10 text-sm text-primary placeholder:text-tertiary focus:border-brand-teal"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="filtro-categoria"
            className="text-sm font-semibold text-primary"
          >
            Categoría
          </label>
          <select
            id="filtro-categoria"
            value={categoriaSeleccionada}
            onChange={(e) => onCambiarCategoria(e.target.value)}
            className="h-10 w-full rounded-sm border border-border-strong bg-surface px-4 text-sm text-primary focus:border-brand-teal sm:w-[240px]"
          >
            <option value="Todas">Todas las categorías</option>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span id="estado-filtro-label" className="text-sm font-semibold text-primary">
            Estado
          </span>
          {hayFiltrosActivos && (
            <button
              type="button"
              onClick={onLimpiarFiltros}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-brand-teal-hover hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Limpiar filtros
            </button>
          )}
        </div>

        <div
          role="group"
          aria-labelledby="estado-filtro-label"
          className="flex flex-wrap gap-2"
        >
          {chips.map((chip) => {
            const presionado = estadoSeleccionado === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={presionado}
                onClick={() => onCambiarEstado(chip.id)}
                className={`h-10 rounded-sm border px-3.5 text-sm font-semibold transition ${
                  presionado
                    ? 'border-brand-teal bg-brand-teal-soft text-brand-teal'
                    : 'border-border-strong bg-surface text-tertiary hover:bg-hover'
                }`}
              >
                {chip.etiqueta} ({chip.cantidad})
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
