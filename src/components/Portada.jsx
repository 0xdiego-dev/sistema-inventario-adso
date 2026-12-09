import {
  ArrowRight,
  BellRing,
  Boxes,
  ClipboardList,
  PackageCheck,
} from 'lucide-react'
import logoConstructor from '../assets/logo.svg'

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
    <div className="portada">
      <section className="portada-hero">
        <div>
          <div className="portada-marca">
            <img
              src={logoConstructor}
              alt="Logo Ferretería El Constructor"
              className="portada-logo"
            />
            <span className="portada-badge-marca">
              Ferretería El Constructor
            </span>
          </div>
          <h1 className="portada-titulo">
            Todo tu inventario,
            <span className="portada-titulo-acento">bajo control.</span>
          </h1>
          <p className="portada-descripcion">
            Administra productos, controla existencias y consulta cada
            movimiento de tu ferretería desde un solo lugar.
          </p>
          <div className="portada-acciones">
            <button
              type="button"
              onClick={onIrInventario}
              className="portada-btn-primario"
            >
              Ir al inventario
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onVerAlertas}
              className="portada-btn-secundario"
            >
              Ver alertas
              {alertasCount > 0 && (
                <span className="portada-alerta-pill">{alertasCount}</span>
              )}
            </button>
          </div>
        </div>

        <div className="portada-resumen">
          <div className="portada-resumen-head">
            <span className="portada-resumen-icono">
              <PackageCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="portada-resumen-titulo">Resumen del sistema</p>
              <p className="portada-resumen-sub">
                Datos actuales del inventario
              </p>
            </div>
          </div>
          <dl className="portada-metricas">
            <div className="portada-metrica">
              <dt className="portada-metrica-dt">Productos</dt>
              <dd className="portada-metrica-dd">{totalProductos}</dd>
            </div>
            <div className="portada-metrica">
              <dt className="portada-metrica-dt">Unidades</dt>
              <dd className="portada-metrica-dd">{totalUnidades}</dd>
            </div>
            <div className="portada-metrica">
              <dt className="portada-metrica-dt">Alertas activas</dt>
              <dd className="portada-metrica-dd portada-metrica-dd--alerta">
                {alertasCount}
              </dd>
            </div>
            <div className="portada-metrica">
              <dt className="portada-metrica-dt">Movimientos</dt>
              <dd className="portada-metrica-dd">{movimientosCount}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="funciones-titulo" className="portada-funciones">
        <div>
          <p className="portada-eyebrow">Herramientas del sistema</p>
          <h2 id="funciones-titulo" className="portada-subtitulo">
            Lo que necesitas, en un solo lugar
          </h2>
        </div>
        <div className="portada-grid">
          {beneficios.map(({ icono: Icono, titulo, descripcion }) => (
            <article key={titulo} className="portada-card">
              <span className="portada-card-icono">
                <Icono className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="portada-card-titulo">{titulo}</h3>
              <p className="portada-card-desc">{descripcion}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
