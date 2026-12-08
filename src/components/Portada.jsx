import {
  ArrowRight,
  BellRing,
  Boxes,
  ClipboardList,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react'

const beneficios = [
  {
    icono: Boxes,
    titulo: 'Catálogo organizado',
    descripcion:
      'Consulta productos, existencias, categorías y precios desde un solo lugar.',
  },
  {
    icono: BellRing,
    titulo: 'Alertas de inventario',
    descripcion:
      'Identifica rápidamente los productos con stock bajo o agotados.',
  },
  {
    icono: ClipboardList,
    titulo: 'Movimientos registrados',
    descripcion:
      'Revisa entradas, salidas y ajustes en el Kardex de la ferretería.',
  },
]

/**
 * Portada de bienvenida. App le entrega los indicadores actuales y las acciones
 * para navegar al inventario o a las alertas.
 *
 * @param {{
 *   totalProductos: number,
 *   totalUnidades: number,
 *   alertasCount: number,
 *   movimientosCount: number,
 *   onIrInventario: () => void,
 *   onVerAlertas: () => void
 * }} props
 */
export default function Portada({
  totalProductos,
  totalUnidades,
  alertasCount,
  movimientosCount,
  onIrInventario,
  onVerAlertas,
}) {
  return (
    <div className="flex flex-col gap-8">
      <section className="relative isolate overflow-hidden rounded-2xl bg-[#0F172A] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-3xl"
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Ferretería El Constructor
            </span>
            <h1 className="font-display mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Todo tu inventario,
              <span className="block text-blue-300">bajo control.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Administra productos, controla existencias y consulta cada
              movimiento de tu ferretería desde un solo lugar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onIrInventario}
                className="inline-flex h-12 items-center gap-2 rounded-md bg-[#2563EB] px-5 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                Ir al inventario
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onVerAlertas}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ver alertas
                {alertasCount > 0 && (
                  <span className="rounded-full bg-amber-300 px-2 py-0.5 text-xs font-bold text-amber-950">
                    {alertasCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-400/15 text-blue-200">
                <PackageCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Resumen del sistema
                </p>
                <p className="text-xs text-slate-400">
                  Datos actuales del inventario
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4 pt-5">
              <div className="rounded-lg bg-white/[0.06] p-4">
                <dt className="text-xs font-medium text-slate-400">
                  Productos
                </dt>
                <dd className="font-display mt-1 text-2xl font-bold text-white">
                  {totalProductos}
                </dd>
              </div>
              <div className="rounded-lg bg-white/[0.06] p-4">
                <dt className="text-xs font-medium text-slate-400">
                  Unidades
                </dt>
                <dd className="font-display mt-1 text-2xl font-bold text-white">
                  {totalUnidades}
                </dd>
              </div>
              <div className="rounded-lg bg-white/[0.06] p-4">
                <dt className="text-xs font-medium text-slate-400">
                  Alertas activas
                </dt>
                <dd className="font-display mt-1 text-2xl font-bold text-amber-300">
                  {alertasCount}
                </dd>
              </div>
              <div className="rounded-lg bg-white/[0.06] p-4">
                <dt className="text-xs font-medium text-slate-400">
                  Movimientos
                </dt>
                <dd className="font-display mt-1 text-2xl font-bold text-white">
                  {movimientosCount}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="funciones-titulo" className="flex flex-col gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Herramientas del sistema
          </p>
          <h2
            id="funciones-titulo"
            className="font-display mt-1 text-2xl font-bold text-[#0F172A]"
          >
            Lo que necesitas, en un solo lugar
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {beneficios.map(({ icono: Icono, titulo, descripcion }) => (
            <article
              key={titulo}
              className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1E40AF]">
                <Icono className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display mt-4 font-bold text-[#0F172A]">
                {titulo}
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#475569]">
                {descripcion}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
