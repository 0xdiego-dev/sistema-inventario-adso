/**
 * Muestra el título y una explicación breve de la pantalla que se está consultando.
 */
export default function Hero({ titulo, subtitulo, etiqueta, acciones }) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-1.5">
        {etiqueta && (
          <span className="inline-flex w-fit items-center rounded-sm bg-brand-teal-soft px-2.5 py-0.5 text-xs font-semibold text-brand-teal">
            {etiqueta}
          </span>
        )}
        <h1 className="font-display text-2xl font-bold leading-8 text-primary sm:text-[28px]">
          {titulo}
        </h1>
        {subtitulo && <p className="text-sm text-tertiary">{subtitulo}</p>}
      </div>

      {acciones && (
        <div className="flex flex-wrap items-center gap-3">{acciones}</div>
      )}
    </div>
  )
}
