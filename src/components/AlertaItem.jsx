import { AlertTriangle, ArrowUpRight, XCircle } from 'lucide-react'
import {
  calcularEstadoProducto,
  formatearMonedaCOP,
} from '../utils/inventario.js'

/**
 * Muestra las existencias del producto y permite iniciar su reposición si es necesario.
 */
export default function AlertaItem({ producto, onAbrirModalAjuste }) {
  const estado = calcularEstadoProducto(producto)
  const esAgotado = estado === 'Agotado'
  const unidadesFaltantes = Math.max(
    0,
    Number(producto.stockMinimo) - Number(producto.stockActual),
  )
  const porcentajeStock =
    Number(producto.stockMinimo) > 0
      ? Math.min(
          100,
          Math.round(
            (Number(producto.stockActual) / Number(producto.stockMinimo)) * 100,
          ),
        )
      : 0

  return (
    <article
      className={`flex flex-col justify-between gap-4 rounded-lg border bg-surface p-5 transition ${
        esAgotado ? 'border-out-border' : 'border-low-border'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="text-xs font-semibold tracking-wide text-tertiary uppercase">
            {producto.sku} · {producto.categoria}
          </span>
          <h2 className="font-display mt-1 text-lg font-bold text-primary">
            {producto.nombre}
          </h2>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold ${
            esAgotado
              ? 'bg-out-bg text-out-text'
              : 'bg-low-bg text-low-text'
          }`}
        >
          {esAgotado ? (
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{estado}</span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-md bg-subtle p-3 text-center ring-1 ring-border-subtle">
        <div>
          <p className="text-xs text-tertiary">Stock actual</p>
          <p
            className={`font-display text-xl font-bold tabular-nums ${
              esAgotado ? 'text-out-text' : 'text-low-text'
            }`}
          >
            {producto.stockActual}
          </p>
        </div>
        <div>
          <p className="text-xs text-tertiary">Stock mínimo</p>
          <p className="font-display text-xl font-bold text-primary tabular-nums">
            {producto.stockMinimo}
          </p>
        </div>
        <div>
          <p className="text-xs text-tertiary">Déficit</p>
          <p className="font-display text-xl font-bold text-brand-teal tabular-nums">
            +{unidadesFaltantes}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs text-tertiary">
          <span>Nivel frente al mínimo</span>
          <span className="font-semibold tabular-nums">{porcentajeStock}%</span>
        </div>
        <progress
          className={`alerta-progreso ${
            esAgotado ? 'alerta-progreso--agotado' : 'alerta-progreso--bajo'
          }`}
          value={porcentajeStock}
          max={100}
          aria-label="Nivel frente al mínimo"
        />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-3">
        <div className="text-xs text-tertiary">
          Precio venta:{' '}
          <span className="font-semibold text-primary">
            {formatearMonedaCOP(producto.precioUnitario)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAbrirModalAjuste(producto)}
          className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-brand-navy px-3.5 text-sm font-semibold text-white transition hover:bg-brand-navy-hover"
        >
          <span>Reponer stock</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
