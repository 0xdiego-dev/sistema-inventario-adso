/**
 * Pide confirmar antes de borrar un producto para evitar eliminarlo por accidente.
 */
export default function ModalEliminarProducto({
  producto,
  onConfirmar,
  onCancelar,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-eliminar-titulo"
        aria-describedby="modal-eliminar-mensaje"
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-[480px] flex-col gap-6 overflow-y-auto rounded-lg border border-border-subtle bg-surface p-7 shadow-xl"
      >
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-out-bg text-2xl font-bold text-out-text"
          >
            !
          </span>
          <h2
            id="modal-eliminar-titulo"
            className="font-display text-xl font-bold text-primary"
          >
            Eliminar producto
          </h2>
        </div>

        <p id="modal-eliminar-mensaje" className="text-base text-tertiary">
          ¿Estás seguro de que deseas eliminar el producto{' '}
          <strong className="font-semibold text-primary">
            {producto.nombre}
          </strong>{' '}
          ({producto.sku})? Esta acción no se puede deshacer.
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancelar}
            className="h-10 rounded-sm border border-border-strong bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-hover"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={() => onConfirmar(producto.id)}
            className="h-10 rounded-sm bg-out-text px-5 text-sm font-semibold text-white transition hover:bg-out-text"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}
