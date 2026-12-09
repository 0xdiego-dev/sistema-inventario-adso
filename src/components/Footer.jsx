import { BookOpen, ShieldCheck } from 'lucide-react'

/**
 * Muestra cuántos productos y movimientos hay, y permite abrir la guía de presentación.
 */
export default function Footer({
  totalProductos,
  totalUnidades,
  totalMovimientos,
  onIrExposicion,
}) {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-6 text-sm text-tertiary sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div className="flex flex-col gap-1">
          <p className="font-semibold text-primary">
            Ferretería El Constructor — Sistema de Inventario (Proyecto 6)
          </p>
          <p className="text-xs text-tertiary">
            Programa ADSO Ficha 3310115 · SENA CDMC · Instructora Paula Abad
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-subtle px-3 py-1.5 text-xs font-medium text-tertiary ring-1 ring-border-subtle">
            <ShieldCheck className="h-3.5 w-3.5 text-available-text" aria-hidden="true" />
            Sesión en memoria: {totalProductos} refs · {totalUnidades} uds ·{' '}
            {totalMovimientos} movimientos
          </span>

          <button
            type="button"
            onClick={onIrExposicion}
            aria-label="Guía de exposición"
            title="Guía de exposición"
            className="group relative inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-surface px-3 py-1.5 text-xs font-semibold text-tertiary transition hover:bg-hover hover:text-primary"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-sm bg-primary px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              Guía de exposición
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
