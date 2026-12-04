import { ArrowLeft, Save, X } from 'lucide-react'

/**
 * Formulario modal controlado para crear o editar productos en 3 secciones con validación en línea.
 */
export default function ProductoForm({
  productoEnEdicion,
  categorias,
  unidades,
  formulario,
  errores,
  onCambiarCampo,
  onGuardar,
  onCancelar,
}) {
  const esEdicion = Boolean(productoEnEdicion)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0F172A]/55 p-4 sm:p-6">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          onGuardar()
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-producto-titulo"
        className="my-4 flex w-full max-w-[800px] flex-col gap-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={onCancelar}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver al inventario</span>
            </button>
            <h2
              id="form-producto-titulo"
              className="font-display text-2xl font-bold text-[#0F172A]"
            >
              {esEdicion ? 'Editar producto' : 'Nuevo producto'}
            </h2>
            <p className="text-sm text-[#475569]">
              Los campos marcados con asterisco (<span className="text-[#B91C1C]">*</span>) son obligatorios.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancelar}
            aria-label="Cerrar formulario"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#E2E8F0] bg-white text-[#475569] transition hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Sección 1: Información básica */}
        <section
          aria-labelledby="sec-basica"
          className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5"
        >
          <h3 id="sec-basica" className="font-display text-lg font-bold text-[#0F172A]">
            Información básica
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="prod-nombre" className="text-sm font-semibold text-[#0F172A]">
                Nombre del producto <span className="text-[#B91C1C]" aria-hidden="true">*</span>
              </label>
              <input
                id="prod-nombre"
                type="text"
                value={formulario.nombre}
                onChange={(e) => onCambiarCampo('nombre', e.target.value)}
                placeholder="Ej. Martillo de carpintero 16 oz"
                aria-required="true"
                aria-invalid={Boolean(errores.nombre)}
                aria-describedby={errores.nombre ? 'error-nombre' : undefined}
                className={`h-10 rounded-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                  errores.nombre
                    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                    : 'border-[#64748B] focus:border-[#2563EB]'
                }`}
              />
              {errores.nombre && (
                <span id="error-nombre" role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errores.nombre}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="prod-sku" className="text-sm font-semibold text-[#0F172A]">
                Código / SKU <span className="text-[#B91C1C]" aria-hidden="true">*</span>
              </label>
              <input
                id="prod-sku"
                type="text"
                value={formulario.sku}
                onChange={(e) => onCambiarCampo('sku', e.target.value)}
                placeholder="Ej. HER-0027"
                aria-required="true"
                aria-invalid={Boolean(errores.sku)}
                aria-describedby={errores.sku ? 'error-sku' : undefined}
                className={`h-10 rounded-sm border bg-white px-3.5 text-sm uppercase text-[#0F172A] ${
                  errores.sku
                    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                    : 'border-[#64748B] focus:border-[#2563EB]'
                }`}
              />
              {errores.sku && (
                <span id="error-sku" role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errores.sku}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="prod-categoria" className="text-sm font-semibold text-[#0F172A]">
              Categoría <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            </label>
            <select
              id="prod-categoria"
              value={formulario.categoria}
              onChange={(e) => onCambiarCampo('categoria', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errores.categoria)}
              aria-describedby={errores.categoria ? 'error-categoria' : undefined}
              className={`h-10 rounded-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                errores.categoria
                  ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                  : 'border-[#64748B] focus:border-[#2563EB]'
              }`}
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errores.categoria && (
              <span id="error-categoria" role="alert" className="text-xs font-medium text-[#B91C1C]">
                {errores.categoria}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="prod-descripcion" className="text-sm font-semibold text-[#0F172A]">
              Descripción <span className="font-normal text-[#475569]">(opcional)</span>
            </label>
            <textarea
              id="prod-descripcion"
              rows={3}
              value={formulario.descripcion}
              onChange={(e) => onCambiarCampo('descripcion', e.target.value)}
              placeholder="Material, medidas, marca u otra información útil"
              className="rounded-sm border border-[#64748B] bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#2563EB]"
            />
          </div>
        </section>

        {/* Sección 2: Inventario */}
        <section
          aria-labelledby="sec-inventario"
          className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5"
        >
          <h3 id="sec-inventario" className="font-display text-lg font-bold text-[#0F172A]">
            Inventario
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prod-stock" className="text-sm font-semibold text-[#0F172A]">
                Cantidad disponible <span className="text-[#B91C1C]" aria-hidden="true">*</span>
              </label>
              <input
                id="prod-stock"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={formulario.stockActual}
                onChange={(e) => onCambiarCampo('stockActual', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errores.stockActual)}
                aria-describedby={errores.stockActual ? 'error-stock' : undefined}
                className={`h-10 rounded-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                  errores.stockActual
                    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                    : 'border-[#64748B] focus:border-[#2563EB]'
                }`}
              />
              {errores.stockActual && (
                <span id="error-stock" role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errores.stockActual}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="prod-minimo" className="text-sm font-semibold text-[#0F172A]">
                Stock mínimo <span className="text-[#B91C1C]" aria-hidden="true">*</span>
              </label>
              <input
                id="prod-minimo"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={formulario.stockMinimo}
                onChange={(e) => onCambiarCampo('stockMinimo', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errores.stockMinimo)}
                aria-describedby={
                  errores.stockMinimo ? 'error-minimo' : 'ayuda-minimo'
                }
                className={`h-10 rounded-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                  errores.stockMinimo
                    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                    : 'border-[#64748B] focus:border-[#2563EB]'
                }`}
              />
              {errores.stockMinimo ? (
                <span id="error-minimo" role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errores.stockMinimo}
                </span>
              ) : (
                <span id="ayuda-minimo" className="text-xs text-[#475569]">
                  Avisaremos cuando el stock llegue a este número
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="prod-unidad" className="text-sm font-semibold text-[#0F172A]">
                Unidad de medida
              </label>
              <select
                id="prod-unidad"
                value={formulario.unidad}
                onChange={(e) => onCambiarCampo('unidad', e.target.value)}
                className="h-10 rounded-sm border border-[#64748B] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#2563EB]"
              >
                {unidades.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Sección 3: Precios */}
        <section
          aria-labelledby="sec-precios"
          className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5"
        >
          <h3 id="sec-precios" className="font-display text-lg font-bold text-[#0F172A]">
            Precios
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prod-precio-compra" className="text-sm font-semibold text-[#0F172A]">
                Precio de compra <span className="font-normal text-[#475569]">(opcional)</span>
              </label>
              <div className="flex items-stretch">
                <span className="flex items-center rounded-l-sm border border-r-0 border-[#64748B] bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#475569]">
                  $
                </span>
                <input
                  id="prod-precio-compra"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  step="100"
                  value={formulario.precioCompra}
                  onChange={(e) => onCambiarCampo('precioCompra', e.target.value)}
                  aria-invalid={Boolean(errores.precioCompra)}
                  aria-describedby={errores.precioCompra ? 'error-compra' : undefined}
                  className={`h-10 w-full rounded-r-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                    errores.precioCompra
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#64748B] focus:border-[#2563EB]'
                  }`}
                />
              </div>
              {errores.precioCompra && (
                <span id="error-compra" role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errores.precioCompra}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="prod-precio-venta" className="text-sm font-semibold text-[#0F172A]">
                Precio de venta <span className="text-[#B91C1C]" aria-hidden="true">*</span>
              </label>
              <div className="flex items-stretch">
                <span className="flex items-center rounded-l-sm border border-r-0 border-[#64748B] bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#475569]">
                  $
                </span>
                <input
                  id="prod-precio-venta"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  step="100"
                  value={formulario.precioUnitario}
                  onChange={(e) => onCambiarCampo('precioUnitario', e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errores.precioUnitario)}
                  aria-describedby={errores.precioUnitario ? 'error-venta' : undefined}
                  className={`h-10 w-full rounded-r-sm border bg-white px-3.5 text-sm text-[#0F172A] ${
                    errores.precioUnitario
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#64748B] focus:border-[#2563EB]'
                  }`}
                />
              </div>
              {errores.precioUnitario && (
                <span id="error-venta" role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errores.precioUnitario}
                </span>
              )}
            </div>
          </div>
        </section>

        <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onCancelar}
            className="h-10 rounded-sm border border-[#64748B] bg-white px-6 text-sm font-semibold text-[#475569] transition hover:bg-[#F1F5F9]"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{esEdicion ? 'Actualizar producto' : 'Guardar producto'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}
