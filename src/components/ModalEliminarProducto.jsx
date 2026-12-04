/**
 * Modal de confirmación destructiva (role="alertdialog") para eliminar un producto.
 */
export default function ModalEliminarProducto({
  producto,
  onConfirmar,
  onCancelar,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-eliminar-titulo"
        aria-describedby="modal-eliminar-mensaje"
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-[480px] flex-col gap-6 overflow-y-auto rounded-lg border border-[#E2E8F0] bg-white p-7 shadow-xl"
      >
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FEE2E2] text-2xl font-bold text-[#B91C1C]"
          >
            !
          </span>
          <h2
            id="modal-eliminar-titulo"
            className="font-display text-xl font-bold text-[#0F172A]"
          >
            Eliminar producto
          </h2>
        </div>

        <p id="modal-eliminar-mensaje" className="text-base text-[#475569]">
          ¿Estás seguro de que deseas eliminar el producto{' '}
          <strong className="font-semibold text-[#0F172A]">
            {producto.nombre}
          </strong>{' '}
          ({producto.sku})? Esta acción no se puede deshacer.
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancelar}
            className="h-10 rounded-sm border border-[#64748B] bg-white px-5 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={() => onConfirmar(producto.id)}
            className="h-10 rounded-sm bg-[#B91C1C] px-5 text-sm font-semibold text-white transition hover:bg-[#991B1B]"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}
