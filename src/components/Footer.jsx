import { BookOpen, ShieldCheck } from 'lucide-react'

/**
 * Pie institucional del sistema con resumen de sesión y acceso a la guía de exposición.
 */
export default function Footer({
  totalProductos,
  totalUnidades,
  totalMovimientos,
  onIrExposicion,
}) {
  return (
    <footer className="mt-auto border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-6 text-sm text-[#475569] sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div className="flex flex-col gap-1">
          <p className="font-semibold text-[#0F172A]">
            Ferretería El Constructor — Sistema de Inventario (Proyecto 6)
          </p>
          <p className="text-xs text-[#475569]">
            Programa ADSO Ficha 3310115 · SENA CDMC · Instructora Paula Abad
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#475569] ring-1 ring-[#E2E8F0]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
            Sesión en memoria: {totalProductos} refs · {totalUnidades} uds ·{' '}
            {totalMovimientos} movimientos
          </span>

          <button
            type="button"
            onClick={onIrExposicion}
            aria-label="Guía de exposición"
            title="Guía de exposición"
            className="group relative inline-flex items-center gap-1.5 rounded-sm border border-[#64748B] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-sm bg-[#0F172A] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              Guía de exposición
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
