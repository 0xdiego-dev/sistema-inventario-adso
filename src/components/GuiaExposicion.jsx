// Guía paso a paso para presentar las pantallas y funciones principales del inventario.
import { ArrowLeft, BookOpen, Boxes, ClipboardList, Plus } from 'lucide-react'
import Hero from './Hero.jsx'

export default function GuiaExposicion({
  kpis,
  movimientosCount,
  onCambiarVista,
  onAbrirNuevoProducto,
}) {
  return (
    <div className="flex flex-col gap-6">
      <Hero
        etiqueta="Guía de sustentación"
        titulo="Sistema de inventario ADSO 3310115"
        subtitulo="Resumen de la arquitectura, las reglas de clase y los indicadores que puedes presentar."
        acciones={
          <button
            type="button"
            onClick={() => onCambiarVista('inicio')}
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#64748B] bg-white px-4 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al inventario</span>
          </button>
        }
      />

      <section
        aria-label="Resumen para la exposición"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <article className="rounded-lg border border-[#E2E8F0] bg-white p-5">
          <Boxes className="mb-3 h-5 w-5 text-[#2563EB]" aria-hidden="true" />
          <h2 className="font-display font-bold text-[#0F172A]">
            Estado centralizado
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            App.jsx administra los datos con useState y los comparte mediante
            props.
          </p>
        </article>
        <article className="rounded-lg border border-[#E2E8F0] bg-white p-5">
          <ClipboardList
            className="mb-3 h-5 w-5 text-[#2563EB]"
            aria-hidden="true"
          />
          <h2 className="font-display font-bold text-[#0F172A]">
            Sincronización en memoria
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            {kpis.totalProductos} productos, {kpis.totalUnidades} unidades y{' '}
            {movimientosCount} movimientos se actualizan desde las acciones de
            inventario.
          </p>
        </article>
        <article className="rounded-lg border border-[#E2E8F0] bg-white p-5">
          <BookOpen className="mb-3 h-5 w-5 text-[#2563EB]" aria-hidden="true" />
          <h2 className="font-display font-bold text-[#0F172A]">
            JavaScript y componentes
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            La interfaz usa componentes React, datos semilla, estilos del
            proyecto e iconos de lucide-react.
          </p>
        </article>
      </section>

      <section className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-white p-5">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          Flujo de inventario
        </h2>
        <p className="text-sm text-[#475569]">
          Los productos se pueden crear, editar y eliminar. Los ajustes de
          existencias validan cantidades y registran cada movimiento en el
          Kardex; las alertas se calculan usando stockActual y stockMinimo.
        </p>
        <button
          type="button"
          onClick={onAbrirNuevoProducto}
          className="inline-flex h-10 w-fit items-center gap-2 rounded-sm bg-[#2563EB] px-4 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Registrar producto</span>
        </button>
      </section>
    </div>
  )
}
