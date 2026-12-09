import {
  AlertTriangle,
  Boxes,
  BookOpen,
  ClipboardList,
  Plus,
} from 'lucide-react'
import logoConstructor from '../assets/logo.svg'

/**
 * Navegación interna: el logo regresa a la portada y los enlaces cambian de vista
 * dentro del sistema. Los contadores se reciben desde el estado de App.
 */
export default function Navbar({
  vistaActiva,
  onCambiarVista,
  alertasCount,
  movimientosCount,
  onAbrirNuevoProducto,
}) {
  const enlaces = [
    {
      id: 'inicio',
      etiqueta: 'Inventario',
      icono: Boxes,
    },
    {
      id: 'alertas',
      etiqueta: 'Alertas',
      icono: AlertTriangle,
      contador: alertasCount,
      destacado: alertasCount > 0,
    },
    {
      id: 'kardex',
      etiqueta: 'Kardex',
      icono: ClipboardList,
      contador: movimientosCount,
    },
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onCambiarVista('portada')}
          className="flex items-center gap-3 rounded-lg text-left transition hover:opacity-90"
        >
          <img
            src={logoConstructor}
            alt="Logo Ferretería El Constructor"
            className="h-10 w-10 rounded-lg object-contain shadow-xs"
          />
          <div>
            <span className="font-display block text-base font-bold leading-tight text-[#0F172A]">
              Ferretería El Constructor
            </span>
            <span className="block text-xs font-medium text-[#475569]">
              Control de Inventario · ADSO 3310115
            </span>
          </div>
        </button>

        <nav
          aria-label="Navegación principal"
          className="order-3 flex w-full flex-wrap items-center gap-1.5 sm:order-2 sm:w-auto"
        >
          {enlaces.map((item) => {
            const Icono = item.icono
            const activo = vistaActiva === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onCambiarVista(item.id)}
                aria-current={activo ? 'page' : undefined}
                className={`inline-flex h-10 items-center gap-2 rounded-md border px-3.5 text-sm font-semibold transition ${
                  activo
                    ? 'border-[#2563EB] bg-[#DBEAFE] text-[#1E40AF]'
                    : 'border-transparent bg-transparent text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                <Icono className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.etiqueta}</span>
                {typeof item.contador === 'number' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                      item.destacado
                        ? 'bg-[#FEF3C7] text-[#92400E]'
                        : activo
                          ? 'bg-white text-[#1E40AF]'
                          : 'bg-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    {item.contador}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <button
            type="button"
            onClick={onAbrirNuevoProducto}
            className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#2563EB] px-4 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Nuevo producto</span>
          </button>
        </div>
      </div>
    </header>
  )
}
