import { AlertTriangle, ArrowUpRight, XCircle } from 'lucide-react'
import {
  calcularEstadoProducto,
  formatearMonedaCOP,
} from '../utils/inventario.js'

/**
 * Tarjeta individual de producto en estado crítico (Stock Bajo o Agotado).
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
      className={`flex flex-col justify-between gap-4 rounded-lg border bg-white p-5 transition ${
        esAgotado ? 'border-[#FECACA]' : 'border-[#FDE68A]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
            {producto.sku} · {producto.categoria}
          </span>
          <h2 className="font-display mt-1 text-lg font-bold text-[#0F172A]">
            {producto.nombre}
          </h2>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold ${
            esAgotado
              ? 'bg-[#FEE2E2] text-[#B91C1C]'
              : 'bg-[#FEF3C7] text-[#92400E]'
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

      <div className="grid grid-cols-3 gap-3 rounded-md bg-[#F8FAFC] p-3 text-center ring-1 ring-[#E2E8F0]">
        <div>
          <p className="text-xs text-[#475569]">Stock actual</p>
          <p
            className={`font-display text-xl font-bold tabular-nums ${
              esAgotado ? 'text-[#B91C1C]' : 'text-[#92400E]'
            }`}
          >
            {producto.stockActual}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#475569]">Stock mínimo</p>
          <p className="font-display text-xl font-bold text-[#0F172A] tabular-nums">
            {producto.stockMinimo}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#475569]">Déficit</p>
          <p className="font-display text-xl font-bold text-[#2563EB] tabular-nums">
            +{unidadesFaltantes}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs text-[#475569]">
          <span>Nivel frente al mínimo</span>
          <span className="font-semibold tabular-nums">{porcentajeStock}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
          <div
            className={`h-full rounded-full ${
              esAgotado ? 'bg-[#B91C1C]' : 'bg-[#D97706]'
            }`}
            style={{ width: `${porcentajeStock}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3">
        <div className="text-xs text-[#475569]">
          Precio venta:{' '}
          <span className="font-semibold text-[#0F172A]">
            {formatearMonedaCOP(producto.precioUnitario)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAbrirModalAjuste(producto)}
          className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#2563EB] px-3.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          <span>Reponer stock</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
