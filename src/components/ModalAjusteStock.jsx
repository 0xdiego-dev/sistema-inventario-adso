import { X } from 'lucide-react'

/**
 * Permite anotar compras, salidas, productos dañados o correcciones de existencias.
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary p-4">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          onConfirmar()
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-ajuste-titulo"
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-[480px] flex-col gap-5 overflow-y-auto rounded-lg border border-border-subtle bg-surface p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="modal-ajuste-titulo"
              className="font-display text-xl font-bold text-primary"
            >
              Ajustar existencias
            </h2>
            <p className="text-base font-semibold text-primary">
              {producto.nombre}
            </p>
            <p className="text-sm text-tertiary">SKU {producto.sku}</p>
          </div>

          <button
            type="button"
            onClick={onCancelar}
            aria-label="Cerrar modal de ajuste"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-border-subtle text-tertiary transition hover:bg-hover hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          aria-live="polite"
          className="grid grid-cols-2 gap-3 rounded-sm border border-border-subtle bg-subtle p-4"
        >
          <div>
            <span className="block text-xs font-medium text-tertiary">
              Stock actual
            </span>
            <span className="font-display text-xl font-bold text-primary tabular-nums">
              {producto.stockActual} uds
            </span>
          </div>
          <div className="text-right">
            <span className="block text-xs font-medium text-tertiary">
              Stock resultante
            </span>
            <span
              className={`font-display text-xl font-bold tabular-nums ${
                stockProyectado < 0
                  ? 'text-out-text'
                  : stockProyectado === 0
                    ? 'text-out-text'
                    : stockProyectado <= producto.stockMinimo
                      ? 'text-low-text'
                      : 'text-available-text'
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
              className="text-sm font-semibold text-primary"
            >
              Tipo de movimiento <span className="text-out-text" aria-hidden="true">*</span>
            </label>
            <select
              id="ajuste-tipo"
              value={formulario.tipo}
              onChange={(e) => {
                onCambiarCampo('tipo', e.target.value)
              }}
              className="h-10 rounded-sm border border-border-strong bg-surface px-3.5 text-sm text-primary focus:border-brand-teal"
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
                    ? 'border-brand-teal bg-brand-teal-soft text-brand-teal'
                    : 'border-border-strong bg-surface text-tertiary'
                }`}
              >
                + Sumar al stock
              </button>
              <button
                type="button"
                onClick={() => onCambiarCampo('direccionAjuste', 'restar')}
                className={`h-9 rounded-sm border text-sm font-semibold transition ${
                  formulario.direccionAjuste === 'restar'
                    ? 'border-brand-teal bg-brand-teal-soft text-brand-teal'
                    : 'border-border-strong bg-surface text-tertiary'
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
                className="text-sm font-semibold text-primary"
              >
                Cantidad <span className="text-out-text" aria-hidden="true">*</span>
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
                className={`h-10 rounded-sm border bg-surface px-3.5 text-sm text-primary ${
                  formulario.error
                    ? 'border-out-border focus:border-out-border'
                    : 'border-border-strong focus:border-brand-teal'
                }`}
              />
              <span id="ajuste-ayuda" className="text-xs text-tertiary">
                Unidades que entran o salen
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ajuste-responsable"
                className="text-sm font-semibold text-primary"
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
                className="h-10 rounded-sm border border-border-strong bg-surface px-3.5 text-sm text-primary focus:border-brand-teal"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ajuste-nota"
              className="text-sm font-semibold text-primary"
            >
              Nota / Referencia{' '}
              <span className="font-normal text-tertiary">(opcional)</span>
            </label>
            <input
              id="ajuste-nota"
              type="text"
              maxLength={80}
              value={formulario.motivo}
              onChange={(e) => onCambiarCampo('motivo', e.target.value)}
              placeholder="Número de factura o motivo del ajuste"
              className="h-10 rounded-sm border border-border-strong bg-surface px-3.5 text-sm text-primary placeholder:text-tertiary focus:border-brand-teal"
            />
          </div>

          {formulario.error && (
            <p
              id="ajuste-error"
              role="alert"
              className="rounded-sm bg-out-bg px-3 py-2 text-xs font-semibold text-out-text"
            >
              {formulario.error}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <button
            type="button"
            onClick={onCancelar}
            className="h-10 rounded-sm border border-border-strong bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-hover"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="h-10 rounded-sm bg-brand-navy px-5 text-sm font-semibold text-white transition hover:bg-brand-navy-hover"
          >
            Confirmar ajuste
          </button>
        </div>
      </form>
    </div>
  )
}
