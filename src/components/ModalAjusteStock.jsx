import { X } from 'lucide-react'

/**
 * Modal controlado para registrar entradas, salidas, mermas o ajustes manuales de existencias.
 */
export default function ModalAjusteStock({
  producto,
  formulario,
  onCambiarCampo,
  onConfirmar,
  onCancelar,
}) {
  const cantidadNumerica = Number(formulario.cantidad)
  const esDescuento =
    formulario.tipo === 'Salida' ||
    formulario.tipo === 'Merma' ||
    (formulario.tipo === 'Ajuste' &&
      formulario.direccionAjuste === 'restar')

  const stockProyectado =
    formulario.cantidad !== '' &&
    !Number.isNaN(cantidadNumerica) &&
    cantidadNumerica > 0
      ? esDescuento
        ? producto.stockActual - cantidadNumerica
        : producto.stockActual + cantidadNumerica
      : producto.stockActual

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          onConfirmar()
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-ajuste-titulo"
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-[480px] flex-col gap-5 overflow-y-auto rounded-lg border border-[#E2E8F0] bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="modal-ajuste-titulo"
              className="font-display text-xl font-bold text-[#0F172A]"
            >
              Ajustar existencias
            </h2>
            <p className="text-base font-semibold text-[#0F172A]">
              {producto.nombre}
            </p>
            <p className="text-sm text-[#475569]">SKU {producto.sku}</p>
          </div>

          <button
            type="button"
            onClick={onCancelar}
            aria-label="Cerrar modal de ajuste"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#E2E8F0] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          aria-live="polite"
          className="grid grid-cols-2 gap-3 rounded-sm border border-[#E2E8F0] bg-[#F8FAFC] p-4"
        >
          <div>
            <span className="block text-xs font-medium text-[#475569]">
              Stock actual
            </span>
            <span className="font-display text-xl font-bold text-[#0F172A] tabular-nums">
              {producto.stockActual} uds
            </span>
          </div>
          <div className="text-right">
            <span className="block text-xs font-medium text-[#475569]">
              Stock resultante
            </span>
            <span
              className={`font-display text-xl font-bold tabular-nums ${
                stockProyectado < 0
                  ? 'text-[#B91C1C]'
                  : stockProyectado === 0
                    ? 'text-[#B91C1C]'
                    : stockProyectado <= producto.stockMinimo
                      ? 'text-[#92400E]'
                      : 'text-[#15803D]'
              }`}
            >
              {stockProyectado} uds
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ajuste-tipo"
              className="text-sm font-semibold text-[#0F172A]"
            >
              Tipo de movimiento <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            </label>
            <select
              id="ajuste-tipo"
              value={formulario.tipo}
              onChange={(e) => {
                onCambiarCampo('tipo', e.target.value)
              }}
              className="h-10 rounded-sm border border-[#64748B] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#2563EB]"
            >
              <option value="Entrada">Entrada (Compra)</option>
              <option value="Salida">Salida (Venta / Despacho)</option>
              <option value="Merma">Salida (Merma/Dañado)</option>
              <option value="Ajuste">Ajuste manual</option>
            </select>
          </div>

          {formulario.tipo === 'Ajuste' && (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onCambiarCampo('direccionAjuste', 'sumar')}
                className={`h-9 rounded-sm border text-sm font-semibold transition ${
                  formulario.direccionAjuste === 'sumar'
                    ? 'border-[#2563EB] bg-[#DBEAFE] text-[#1E40AF]'
                    : 'border-[#64748B] bg-white text-[#475569]'
                }`}
              >
                + Sumar al stock
              </button>
              <button
                type="button"
                onClick={() => onCambiarCampo('direccionAjuste', 'restar')}
                className={`h-9 rounded-sm border text-sm font-semibold transition ${
                  formulario.direccionAjuste === 'restar'
                    ? 'border-[#2563EB] bg-[#DBEAFE] text-[#1E40AF]'
                    : 'border-[#64748B] bg-white text-[#475569]'
                }`}
              >
                - Restar al stock
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ajuste-cantidad"
                className="text-sm font-semibold text-[#0F172A]"
              >
                Cantidad <span className="text-[#B91C1C]" aria-hidden="true">*</span>
              </label>
              <input
                id="ajuste-cantidad"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={formulario.cantidad}
                onChange={(e) => onCambiarCampo('cantidad', e.target.value)}
                aria-invalid={Boolean(formulario.error)}
                aria-describedby={formulario.error ? 'ajuste-error' : 'ajuste-ayuda'}
                className={`h-10 rounded-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                  formulario.error
                    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                    : 'border-[#64748B] focus:border-[#2563EB]'
                }`}
              />
              <span id="ajuste-ayuda" className="text-xs text-[#475569]">
                Unidades que entran o salen
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ajuste-responsable"
                className="text-sm font-semibold text-[#0F172A]"
              >
                Responsable
              </label>
              <input
                id="ajuste-responsable"
                type="text"
                maxLength={50}
                value={formulario.responsable}
                onChange={(e) => onCambiarCampo('responsable', e.target.value)}
                placeholder="Ej. Laura Restrepo"
                className="h-10 rounded-sm border border-[#64748B] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ajuste-nota"
              className="text-sm font-semibold text-[#0F172A]"
            >
              Nota / Referencia{' '}
              <span className="font-normal text-[#475569]">(opcional)</span>
            </label>
            <input
              id="ajuste-nota"
              type="text"
              maxLength={80}
              value={formulario.motivo}
              onChange={(e) => onCambiarCampo('motivo', e.target.value)}
              placeholder="Número de factura o motivo del ajuste"
              className="h-10 rounded-sm border border-[#64748B] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#2563EB]"
            />
          </div>

          {formulario.error && (
            <p
              id="ajuste-error"
              role="alert"
              className="rounded-sm bg-[#FEE2E2] px-3 py-2 text-xs font-semibold text-[#B91C1C]"
            >
              {formulario.error}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <button
            type="button"
            onClick={onCancelar}
            className="h-10 rounded-sm border border-[#64748B] bg-white px-5 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="h-10 rounded-sm bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Confirmar ajuste
          </button>
        </div>
      </form>
    </div>
  )
}
