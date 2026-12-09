import { useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import {
  CATEGORIAS,
  MOVIMIENTOS_INICIALES,
  PRODUCTOS_INICIALES,
  UNIDADES_MEDIDA,
} from './data/productos.js'
import {
  calcularEstadoProducto,
  calcularKpisInventario,
  obtenerFechaActualKardex,
} from './utils/inventario.js'
import Navbar from './components/Navbar.jsx'
import Inicio from './components/Inicio.jsx'
import Alertas from './components/Alertas.jsx'
import Kardex from './components/Kardex.jsx'
import ProductoForm from './components/ProductoForm.jsx'
import ModalAjusteStock from './components/ModalAjusteStock.jsx'
import ModalEliminarProducto from './components/ModalEliminarProducto.jsx'
import Footer from './components/Footer.jsx'
import GuiaExposicion from './components/GuiaExposicion.jsx'
import Portada from './components/Portada.jsx'

const ITEMS_POR_PAGINA = 10

function crearFormularioProducto(producto = null) {
  return {
    nombre: producto ? producto.nombre : '',
    sku: producto ? producto.sku : '',
    categoria: producto ? producto.categoria : '',
    descripcion: producto ? producto.descripcion || '' : '',
    stockActual: producto ? String(producto.stockActual) : '',
    stockMinimo: producto ? String(producto.stockMinimo) : '',
    unidad: producto ? producto.unidad || 'Unidad' : 'Unidad',
    precioCompra:
      producto && producto.precioCompra !== undefined
        ? String(producto.precioCompra)
        : '',
    precioUnitario: producto ? String(producto.precioUnitario) : '',
  }
}

// Evita guardar productos sin los datos necesarios o con un código ya registrado.
function validarFormularioProducto(formulario, productos, productoEnEdicion) {
  const errores = {}
  const nombre = formulario.nombre.trim()
  const sku = formulario.sku.trim().toUpperCase()

  if (!nombre) errores.nombre = 'El nombre del producto es obligatorio.'

  if (!sku) {
    errores.sku = 'El código / SKU es obligatorio.'
  } else if (
    productos.some(
      (producto) =>
        producto.sku.trim().toUpperCase() === sku &&
        (!productoEnEdicion || producto.id !== productoEnEdicion.id),
    )
  ) {
    errores.sku = `El SKU "${sku}" ya existe en el catálogo.`
  }

  if (!CATEGORIAS.includes(formulario.categoria)) {
    errores.categoria = 'Selecciona una categoría válida.'
  }

  for (const [campo, mensajeObligatorio, mensajeDecimal] of [
    [
      'stockActual',
      'La cantidad disponible es obligatoria.',
      'Ingresa un número entero de unidades.',
    ],
    ['stockMinimo', 'El stock mínimo es obligatorio.', 'Ingresa un número entero.'],
  ]) {
    if (formulario[campo] === '') {
      errores[campo] = mensajeObligatorio
      continue
    }

    const valor = Number(formulario[campo])
    if (!Number.isFinite(valor) || valor < 0) {
      errores[campo] =
        campo === 'stockActual'
          ? 'La cantidad no puede ser negativa.'
          : 'El stock mínimo no puede ser negativo.'
    } else if (!Number.isInteger(valor)) {
      errores[campo] = mensajeDecimal
    }
  }

  if (formulario.precioCompra !== '') {
    const precioCompra = Number(formulario.precioCompra)
    if (!Number.isFinite(precioCompra) || precioCompra < 0) {
      errores.precioCompra = 'El precio de compra no puede ser negativo.'
    }
  }

  if (formulario.precioUnitario === '') {
    errores.precioUnitario = 'El precio de venta es obligatorio.'
  } else {
    const precioUnitario = Number(formulario.precioUnitario)
    if (!Number.isFinite(precioUnitario) || precioUnitario < 0) {
      errores.precioUnitario = 'El precio de venta no puede ser negativo.'
    }
  }

  return errores
}

function crearIdUnico(prefijo, elementos) {
  const base = `${prefijo}-${Date.now()}`
  let id = base
  let consecutivo = 1

  while (elementos.some((elemento) => elemento.id === id)) {
    id = `${base}-${consecutivo}`
    consecutivo += 1
  }

  return id
}

// Deja constancia de cada cambio de existencias en el historial del inventario.
function crearMovimiento(producto, datos, movimientos) {
  return {
    id: crearIdUnico('mov', movimientos),
    fecha: obtenerFechaActualKardex(),
    sku: producto.sku,
    productoNombre: producto.nombre,
    tipo: datos.tipo,
    cantidad: datos.cantidad,
    stockAnterior: datos.stockAnterior,
    stockNuevo: datos.stockNuevo,
    responsable: datos.responsable,
    motivo: datos.motivo,
  }
}

const AJUSTE_INICIAL = {
  tipo: 'Entrada',
  direccionAjuste: 'sumar',
  cantidad: '1',
  responsable: 'Laura Restrepo',
  motivo: '',
  error: '',
}

/**
 * Reúne los productos y movimientos y conecta las acciones de las pantallas
 * para mantener actualizado el inventario, las alertas y el historial.
 */
export default function App() {
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES)
  const [movimientos, setMovimientos] = useState(MOVIMIENTOS_INICIALES)
  // La portada abre primero; desde ella se puede entrar al inventario.
  const [vistaActiva, setVistaActiva] = useState('portada')

  // Búsqueda, filtros y página actual del catálogo.
  const [busqueda, setBusqueda] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')
  const [estadoFiltro, setEstadoFiltro] = useState('Todos')
  const [paginaProductos, setPaginaProductos] = useState(1)

  // Búsqueda, filtros y página actual del historial de movimientos.
  const [kardexBusqueda, setKardexBusqueda] = useState('')
  const [kardexFecha, setKardexFecha] = useState('')
  const [kardexTipo, setKardexTipo] = useState('Todos')
  const [paginaKardex, setPaginaKardex] = useState(1)

  // Ventanas abiertas y avisos que confirman las acciones.
  const [modalFormAbierto, setModalFormAbierto] = useState(false)
  const [productoEnEdicion, setProductoEnEdicion] = useState(null)
  const [formularioProducto, setFormularioProducto] = useState(null)
  const [erroresFormularioProducto, setErroresFormularioProducto] = useState({})
  const [productoAjuste, setProductoAjuste] = useState(null)
  const [formularioAjuste, setFormularioAjuste] = useState(AJUSTE_INICIAL)
  const [productoEliminar, setProductoEliminar] = useState(null)
  const [notificacion, setNotificacion] = useState(null)

  const kpis = calcularKpisInventario(productos)
  const alertasCount = kpis.stockBajo + kpis.agotados

  const contadoresEstado = {
    todos: kpis.totalProductos,
    disponibles: kpis.disponibles,
    stockBajo: kpis.stockBajo,
    agotados: kpis.agotados,
  }

  // La lista muestra los productos que coinciden con la búsqueda y los filtros.
  const terminoProducto = busqueda.trim().toLowerCase()
  const productosFiltrados = productos
    .filter((p) => {
      if (!terminoProducto) return true
      return (
        p.nombre.toLowerCase().includes(terminoProducto) ||
        p.sku.toLowerCase().includes(terminoProducto)
      )
    })
    .filter((p) =>
      categoriaFiltro === 'Todas' ? true : p.categoria === categoriaFiltro,
    )
    .filter((p) =>
      estadoFiltro === 'Todos'
        ? true
        : calcularEstadoProducto(p) === estadoFiltro,
    )

  const totalPaginasProductos = Math.max(
    1,
    Math.ceil(productosFiltrados.length / ITEMS_POR_PAGINA),
  )
  const paginaProductosSegura = Math.min(paginaProductos, totalPaginasProductos)
  const productosPaginados = productosFiltrados.slice(
    (paginaProductosSegura - 1) * ITEMS_POR_PAGINA,
    paginaProductosSegura * ITEMS_POR_PAGINA,
  )

  const hayFiltrosProductos = Boolean(
    busqueda.trim() ||
      categoriaFiltro !== 'Todas' ||
      estadoFiltro !== 'Todos',
  )

  // El historial muestra solo los movimientos que coinciden con la búsqueda y los filtros.
  const terminoKardex = kardexBusqueda.trim().toLowerCase()
  const movimientosFiltrados = movimientos
    .filter((m) => {
      if (!terminoKardex) return true
      return (
        m.productoNombre.toLowerCase().includes(terminoKardex) ||
        m.sku.toLowerCase().includes(terminoKardex) ||
        (m.responsable || '').toLowerCase().includes(terminoKardex) ||
        (m.motivo || '').toLowerCase().includes(terminoKardex)
      )
    })
    .filter((m) => (!kardexFecha ? true : m.fecha.startsWith(kardexFecha)))
    .filter((m) => {
      if (kardexTipo === 'Todos') return true
      if (kardexTipo === 'Entradas') return m.tipo === 'Entrada'
      if (kardexTipo === 'Salidas') return m.tipo === 'Salida'
      return m.tipo === 'Merma' || m.tipo === 'Ajuste'
    })

  const totalPaginasKardex = Math.max(
    1,
    Math.ceil(movimientosFiltrados.length / ITEMS_POR_PAGINA),
  )
  const paginaKardexSegura = Math.min(paginaKardex, totalPaginasKardex)
  const movimientosPaginados = movimientosFiltrados.slice(
    (paginaKardexSegura - 1) * ITEMS_POR_PAGINA,
    paginaKardexSegura * ITEMS_POR_PAGINA,
  )

  // Al cambiar una búsqueda o un filtro, la lista vuelve a su primera página.
  const handleCambiarBusqueda = (valor) => {
    setBusqueda(valor)
    setPaginaProductos(1)
  }

  const handleCambiarCategoria = (valor) => {
    setCategoriaFiltro(valor)
    setPaginaProductos(1)
  }

  const handleCambiarEstado = (valor) => {
    setEstadoFiltro(valor)
    setPaginaProductos(1)
  }

  const handleLimpiarFiltrosProductos = () => {
    setBusqueda('')
    setCategoriaFiltro('Todas')
    setEstadoFiltro('Todos')
    setPaginaProductos(1)
  }

  const handleLimpiarFiltrosKardex = () => {
    setKardexBusqueda('')
    setKardexFecha('')
    setKardexTipo('Todos')
    setPaginaKardex(1)
  }

  // Acciones para crear, editar o eliminar productos y actualizar existencias.
  const handleAbrirNuevoProducto = () => {
    setProductoEnEdicion(null)
    setFormularioProducto(crearFormularioProducto())
    setErroresFormularioProducto({})
    setModalFormAbierto(true)
  }

  const handleAbrirEditar = (producto) => {
    setProductoEnEdicion(producto)
    setFormularioProducto(crearFormularioProducto(producto))
    setErroresFormularioProducto({})
    setModalFormAbierto(true)
  }

  const handleCambiarCampoProducto = (campo, valor) => {
    setFormularioProducto((prev) => ({ ...prev, [campo]: valor }))
    setErroresFormularioProducto((prev) => {
      if (!prev[campo]) return prev
      const siguientes = { ...prev }
      delete siguientes[campo]
      return siguientes
    })
  }

  // Guarda el producto y registra en el historial cualquier cambio de existencias.
  const handleGuardarProducto = () => {
    const errores = validarFormularioProducto(
      formularioProducto,
      productos,
      productoEnEdicion,
    )
    setErroresFormularioProducto(errores)
    if (Object.keys(errores).length > 0) return

    const datosProducto = {
      id: productoEnEdicion ? productoEnEdicion.id : undefined,
      nombre: formularioProducto.nombre.trim(),
      sku: formularioProducto.sku.trim().toUpperCase(),
      categoria: formularioProducto.categoria,
      descripcion: formularioProducto.descripcion.trim(),
      stockActual: Number(formularioProducto.stockActual),
      stockMinimo: Number(formularioProducto.stockMinimo),
      unidad: formularioProducto.unidad,
      precioCompra:
        formularioProducto.precioCompra === ''
          ? 0
          : Number(formularioProducto.precioCompra),
      precioUnitario: Number(formularioProducto.precioUnitario),
    }

    if (datosProducto.id) {
      const productoActualizado = { ...productoEnEdicion, ...datosProducto }
      setProductos((prev) =>
        prev.map((p) => (p.id === datosProducto.id ? productoActualizado : p)),
      )

      const stockAnterior = Number(productoEnEdicion.stockActual)
      if (productoActualizado.stockActual !== stockAnterior) {
        const diferenciaStock =
          productoActualizado.stockActual - stockAnterior
        const movimiento = crearMovimiento(
          productoActualizado,
          {
            tipo: diferenciaStock > 0 ? 'Entrada' : 'Salida',
            cantidad: Math.abs(diferenciaStock),
            stockAnterior,
            stockNuevo: productoActualizado.stockActual,
            responsable: 'Operador de bodega',
            motivo: 'Ajuste de existencias durante la edición del producto',
          },
          movimientos,
        )
        setMovimientos((prev) => [movimiento, ...prev])
      }

      setNotificacion(
        `Producto "${datosProducto.nombre}" actualizado correctamente.`,
      )
    } else {
      const nuevoProducto = {
        ...datosProducto,
        id: crearIdUnico('prod', productos),
      }
      setProductos((prev) => [nuevoProducto, ...prev])
      setPaginaProductos(1)

      if (nuevoProducto.stockActual > 0) {
        const movimientoInicial = crearMovimiento(
          nuevoProducto,
          {
            tipo: 'Entrada',
            cantidad: nuevoProducto.stockActual,
            stockAnterior: 0,
            stockNuevo: nuevoProducto.stockActual,
            responsable: 'Laura Restrepo',
            motivo: 'Inventario inicial al registrar producto',
          },
          movimientos,
        )
        setMovimientos((prev) => [movimientoInicial, ...prev])
      }

      setNotificacion(
        `Producto "${nuevoProducto.nombre}" agregado al inventario.`,
      )
    }

    setModalFormAbierto(false)
    setProductoEnEdicion(null)
    setFormularioProducto(null)
    setErroresFormularioProducto({})
  }

  const handleCancelarFormularioProducto = () => {
    setModalFormAbierto(false)
    setProductoEnEdicion(null)
    setFormularioProducto(null)
    setErroresFormularioProducto({})
  }

  const handleAbrirModalAjuste = (producto) => {
    setProductoAjuste(producto)
    setFormularioAjuste({ ...AJUSTE_INICIAL })
  }

  const handleCambiarCampoAjuste = (campo, valor) => {
    setFormularioAjuste((prev) => ({
      ...prev,
      [campo]: valor,
      error: campo === 'error' ? valor : '',
    }))
  }

  const handleAjusteRapido = (productoId, delta) => {
    const objetivo = productos.find((p) => p.id === productoId)
    if (!objetivo) {
      setNotificacion('No se encontró el producto para ajustar su stock.')
      return
    }

    if (!Number.isInteger(delta) || delta === 0) {
      setNotificacion('El ajuste rápido debe ser un número entero distinto de cero.')
      return
    }

    const stockAnterior = Number(objetivo.stockActual)
    const stockNuevo = stockAnterior + delta
    if (stockNuevo < 0) {
      setNotificacion('El stock no puede quedar por debajo de cero.')
      return
    }

    setProductos((prev) =>
      prev.map((p) =>
        p.id === objetivo.id ? { ...p, stockActual: stockNuevo } : p,
      ),
    )

    const nuevoMovimiento = crearMovimiento(
      objetivo,
      {
        tipo: delta > 0 ? 'Entrada' : 'Salida',
        cantidad: Math.abs(delta),
        stockAnterior,
        stockNuevo,
        responsable: 'Operador de bodega',
        motivo: delta > 0 ? 'Ajuste rápido (+1)' : 'Ajuste rápido (-1)',
      },
      movimientos,
    )

    setMovimientos((prev) => [nuevoMovimiento, ...prev])
    setNotificacion(
      `Stock de "${objetivo.nombre}" actualizado: ${stockAnterior} → ${stockNuevo} uds.`,
    )
  }

  // Evita retirar más unidades de las disponibles y registra cada cambio en el historial.
  const handleConfirmarAjuste = () => {
    const cantidadNumerica = Number(formularioAjuste.cantidad)
    const esDescuento =
      formularioAjuste.tipo === 'Salida' ||
      formularioAjuste.tipo === 'Merma' ||
      (formularioAjuste.tipo === 'Ajuste' &&
        formularioAjuste.direccionAjuste === 'restar')

    if (
      formularioAjuste.cantidad === '' ||
      Number.isNaN(cantidadNumerica) ||
      !Number.isInteger(cantidadNumerica) ||
      cantidadNumerica < 1
    ) {
      handleCambiarCampoAjuste(
        'error',
        'Ingresa una cantidad entera mayor o igual a 1.',
      )
      return
    }

    const objetivo = productos.find((p) => p.id === productoAjuste.id)
    if (!objetivo) {
      setProductoAjuste(null)
      setNotificacion('El producto ya no está disponible para ajustar.')
      return
    }

    const stockAnterior = Number(objetivo.stockActual)
    if (esDescuento && cantidadNumerica > stockAnterior) {
      handleCambiarCampoAjuste(
        'error',
        `No puedes descontar ${cantidadNumerica} unidades porque el stock actual es ${stockAnterior}.`,
      )
      return
    }

    const stockNuevo = esDescuento
      ? stockAnterior - cantidadNumerica
      : stockAnterior + cantidadNumerica

    if (stockNuevo < 0) {
      handleCambiarCampoAjuste(
        'error',
        'El ajuste no puede dejar el stock por debajo de cero.',
      )
      return
    }

    setProductos((prev) =>
      prev.map((p) =>
        p.id === objetivo.id ? { ...p, stockActual: stockNuevo } : p,
      ),
    )

    const motivoPorDefecto =
      formularioAjuste.tipo === 'Entrada'
        ? 'Entrada de inventario'
        : formularioAjuste.tipo === 'Salida'
          ? 'Salida de inventario'
          : formularioAjuste.tipo === 'Merma'
            ? 'Merma / producto dañado'
            : 'Ajuste manual de conteo'

    const nuevoMovimiento = crearMovimiento(
      objetivo,
      {
        tipo: formularioAjuste.tipo,
        cantidad: cantidadNumerica,
        stockAnterior,
        stockNuevo,
        responsable: formularioAjuste.responsable.trim() || 'Administrador',
        motivo: formularioAjuste.motivo.trim() || motivoPorDefecto,
      },
      movimientos,
    )

    setMovimientos((prev) => [nuevoMovimiento, ...prev])
    setProductoAjuste(null)
    setFormularioAjuste({ ...AJUSTE_INICIAL })
    setNotificacion(
      `Movimiento "${formularioAjuste.tipo}" registrado para "${objetivo.nombre}" (${stockAnterior} → ${stockNuevo} uds).`,
    )
  }

  const handleCancelarAjuste = () => {
    setProductoAjuste(null)
    setFormularioAjuste({ ...AJUSTE_INICIAL })
  }

  const handleConfirmarEliminar = (productoId) => {
    const objetivo = productos.find((p) => p.id === productoId)
    if (!objetivo) {
      setProductoEliminar(null)
      setNotificacion('El producto ya no está disponible para eliminar.')
      return
    }

    setProductos((prev) => prev.filter((p) => p.id !== productoId))
    setProductoEliminar(null)
    setNotificacion(`Producto "${objetivo.nombre}" eliminado del catálogo.`)
  }

  // Devuelve el catálogo y el historial a sus datos de ejemplo iniciales.
  const handleRestaurarEjemplo = () => {
    setProductos(PRODUCTOS_INICIALES)
    setMovimientos(MOVIMIENTOS_INICIALES)
    handleLimpiarFiltrosProductos()
    handleLimpiarFiltrosKardex()
    setNotificacion('Datos de ejemplo restaurados al estado inicial.')
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      {/* La portada no muestra el menú ni el pie de las secciones internas. */}
      {vistaActiva !== 'portada' && (
        <Navbar
          vistaActiva={vistaActiva}
          onCambiarVista={setVistaActiva}
          alertasCount={alertasCount}
          movimientosCount={movimientos.length}
          onAbrirNuevoProducto={handleAbrirNuevoProducto}
        />
      )}

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        {notificacion && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-md border border-available-border bg-available-bg px-4 py-3 text-sm font-medium text-available-text"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{notificacion}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotificacion(null)}
              aria-label="Cerrar notificación"
              className="rounded p-1 text-available-text transition hover:bg-surface/60"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* El resumen muestra las cifras actuales de productos, existencias y movimientos. */}
        {vistaActiva === 'portada' && (
          <Portada
            totalProductos={kpis.totalProductos}
            totalUnidades={kpis.totalUnidades}
            alertasCount={alertasCount}
            movimientosCount={movimientos.length}
            onIrInventario={() => setVistaActiva('inicio')}
            onVerAlertas={() => setVistaActiva('alertas')}
          />
        )}

        {vistaActiva === 'inicio' && (
          <Inicio
            kpis={kpis}
            productosPaginados={productosPaginados}
            totalFiltrados={productosFiltrados.length}
            paginaActual={paginaProductosSegura}
            totalPaginas={totalPaginasProductos}
            itemsPorPagina={ITEMS_POR_PAGINA}
            busqueda={busqueda}
            categoriaSeleccionada={categoriaFiltro}
            estadoSeleccionado={estadoFiltro}
            categorias={CATEGORIAS}
            contadoresEstado={contadoresEstado}
            hayFiltrosActivos={hayFiltrosProductos}
            onCambiarBusqueda={handleCambiarBusqueda}
            onCambiarCategoria={handleCambiarCategoria}
            onCambiarEstado={handleCambiarEstado}
            onLimpiarFiltros={handleLimpiarFiltrosProductos}
            onCambiarPagina={setPaginaProductos}
            onAbrirNuevoProducto={handleAbrirNuevoProducto}
            onRestaurarEjemplo={handleRestaurarEjemplo}
            onVolverPortada={() => setVistaActiva('portada')}
            onIrAlertas={() => setVistaActiva('alertas')}
            onAjusteRapido={handleAjusteRapido}
            onAbrirModalAjuste={handleAbrirModalAjuste}
            onAbrirEditar={handleAbrirEditar}
            onAbrirEliminar={setProductoEliminar}
          />
        )}

        {vistaActiva === 'alertas' && (
          <Alertas
            productos={productos}
            onVolverInicio={() => setVistaActiva('inicio')}
            onAbrirModalAjuste={handleAbrirModalAjuste}
          />
        )}

        {vistaActiva === 'kardex' && (
          <Kardex
            movimientosPaginados={movimientosPaginados}
            totalFiltrados={movimientosFiltrados.length}
            paginaActual={paginaKardexSegura}
            totalPaginas={totalPaginasKardex}
            itemsPorPagina={ITEMS_POR_PAGINA}
            busqueda={kardexBusqueda}
            fechaFiltro={kardexFecha}
            tipoFiltro={kardexTipo}
            onCambiarBusqueda={(v) => {
              setKardexBusqueda(v)
              setPaginaKardex(1)
            }}
            onCambiarFecha={(v) => {
              setKardexFecha(v)
              setPaginaKardex(1)
            }}
            onCambiarTipo={(v) => {
              setKardexTipo(v)
              setPaginaKardex(1)
            }}
            onLimpiarFiltros={handleLimpiarFiltrosKardex}
            onCambiarPagina={setPaginaKardex}
            onVolverInicio={() => setVistaActiva('inicio')}
          />
        )}

        {vistaActiva === 'exposicion' && (
          <GuiaExposicion
            kpis={kpis}
            movimientosCount={movimientos.length}
            onCambiarVista={setVistaActiva}
            onAbrirNuevoProducto={handleAbrirNuevoProducto}
          />
        )}
      </main>

      {/* El pie aparece en las secciones internas, no en la portada. */}
      {vistaActiva !== 'portada' && (
        <Footer
          totalProductos={kpis.totalProductos}
          totalUnidades={kpis.totalUnidades}
          totalMovimientos={movimientos.length}
          onIrExposicion={() => setVistaActiva('exposicion')}
        />
      )}

      {modalFormAbierto && (
        <ProductoForm
          key={productoEnEdicion ? productoEnEdicion.id : 'nuevo-producto'}
          productoEnEdicion={productoEnEdicion}
          categorias={CATEGORIAS}
          unidades={UNIDADES_MEDIDA}
          formulario={formularioProducto}
          errores={erroresFormularioProducto}
          onCambiarCampo={handleCambiarCampoProducto}
          onGuardar={handleGuardarProducto}
          onCancelar={handleCancelarFormularioProducto}
        />
      )}

      {productoAjuste && (
        <ModalAjusteStock
          key={productoAjuste.id}
          producto={productoAjuste}
          formulario={formularioAjuste}
          onCambiarCampo={handleCambiarCampoAjuste}
          onConfirmar={handleConfirmarAjuste}
          onCancelar={handleCancelarAjuste}
        />
      )}

      {productoEliminar && (
        <ModalEliminarProducto
          producto={productoEliminar}
          onConfirmar={handleConfirmarEliminar}
          onCancelar={() => setProductoEliminar(null)}
        />
      )}
    </div>
  )
}
