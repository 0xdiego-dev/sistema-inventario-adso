# SPEC-02: Contratos de Props, Eventos y Clases CSS Base (13 Componentes)

- **Proyecto:** Proyecto 6 — Sistema de Inventario (*Ferretería El Constructor*)
- **Estado:** Congelado para desarrollo paralelo (Fases 4–5)
- **Regla de arquitectura:** Único `useState` global en `src/App.jsx` (flujo unidireccional por `props`). Cero `useContext`, `useEffect`, `useReducer`, `useRef`, `react-router-dom`.

---

## 1. Estado Global en `src/App.jsx`

```js
const [vistaActiva, setVistaActiva] = useState('inicio'); // 'inicio' | 'alertas' | 'kardex'
const [productos, setProductos] = useState(productosIniciales);
const [movimientos, setMovimientos] = useState(movimientosIniciales);
const [busqueda, setBusqueda] = useState('');
const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
const [estadoFiltro, setEstadoFiltro] = useState('Todos'); // 'Todos' | 'Disponible' | 'Stock Bajo' | 'Agotado'
const [modalFormAbierto, setModalFormAbierto] = useState(false);
const [productoEditando, setProductoEditando] = useState(null);
const [productoAjustando, setProductoAjustando] = useState(null);
const [productoEliminando, setProductoEliminando] = useState(null);
const [toast, setToast] = useState(null);
```

---

## 2. Tabla de Contratos de Props y Clases CSS Base (13 Componentes `.jsx`)

| Componente | Ubicación | Props recibidas | Callbacks / Eventos emitidos | Clases CSS base (`src/styles/index.css`) |
| :--- | :--- | :--- | :--- | :--- |
| `App.jsx` | `src/App.jsx` | Ninguna (raíz) | Provee `onNavigate`, `onNuevoProducto`, `onEditarProducto`, `onAjustarStock`, `onEliminarProducto`, `onGuardarProducto`, `onConfirmarAjuste`, `onConfirmarEliminar`, `onCerrarModal`, `onCerrarToast`, `onRestaurarDatos` | `.app-shell`, `.app-container`, `.toast`, `.toast--{tipo}` |
| `Navbar.jsx` | `src/components/Navbar.jsx` | `vistaActiva`, `totalAlertas`, `totalMovimientos`, `onNavigate`, `onNuevoProducto` | `onNavigate(vista)`, `onNuevoProducto()` | `.navbar`, `.navbar__inner`, `.navbar__brand`, `.navbar__links`, `.navbar__link`, `.navbar__link--active`, `.navbar__badge`, `.btn .btn-primary` |
| `Hero.jsx` | `src/components/Hero.jsx` | `titulo`, `subtitulo`, `accionLabel`, `onAccion`, `secundariaLabel`, `onSecundaria` | `onAccion()`, `onSecundaria()` | `.inventory-header`, `.inventory-header__text`, `.inventory-header__title`, `.inventory-header__subtitle`, `.inventory-header__actions` |
| `Footer.jsx` | `src/components/Footer.jsx` | `totalProductos`, `totalMovimientos` | Ninguno | `.app-footer`, `.app-footer__inner`, `.app-footer__meta` |
| `Inicio.jsx` | `src/pages/Inicio.jsx` | `productos`, `productosFiltrados`, `kpis`, `busqueda`, `categoriaFiltro`, `estadoFiltro`, `categorias`, `onBusquedaChange`, `onCategoriaChange`, `onEstadoChange`, `onNuevoProducto`, `onEditarProducto`, `onAjustarStock`, `onAjusteRapido`, `onEliminarProducto`, `onNavigate`, `onRestaurarDatos` | Propaga filtros y acciones a `Hero`, `BuscadorFiltro`, `ProductoTabla` y banner de alertas (`onNavigate('alertas')`) | `.metrics`, `.metrics-card`, `.metrics-card--total`, `.metrics-card--ok`, `.metrics-card--low`, `.metrics-card--out`, `.alert-banner` |
| `Alertas.jsx` | `src/pages/Alertas.jsx` | `productosAlerta`, `kpis`, `onAjustarStock`, `onNavigate` | `onAjustarStock(producto)`, `onNavigate('inicio')` | `.alerts-section`, `.alerts-grid`, `.empty-state` |
| `Kardex.jsx` | `src/pages/Kardex.jsx` | `movimientos`, `onNavigate` | `onNavigate('inicio')` (y filtros locales controlados con `useState` para búsqueda/fecha/tipo en la vista) | `.kardex-header`, `.filter-bar`, `.history-panel`, `.history-table`, `.history-table__row`, `.movement-badge` |
| `BuscadorFiltro.jsx` | `src/components/BuscadorFiltro.jsx` | `busqueda`, `categoriaFiltro`, `estadoFiltro`, `categorias`, `contadores`, `onBusquedaChange`, `onCategoriaChange`, `onEstadoChange` | `onBusquedaChange(valor)`, `onCategoriaChange(cat)`, `onEstadoChange(est)` | `.filter-bar`, `.filter-bar__left`, `.form-group`, `.form-group__control`, `.chip-group`, `.chip` |
| `ProductoTabla.jsx` | `src/components/ProductoTabla.jsx` | `productos`, `onEditarProducto`, `onAjustarStock`, `onAjusteRapido`, `onEliminarProducto`, `onLimpiarFiltros` | `onEditarProducto(producto)`, `onAjustarStock(producto)`, `onAjusteRapido(producto, delta)`, `onEliminarProducto(producto)`, `onLimpiarFiltros()` | `.products-panel`, `.stock-table`, `.stock-table__row`, `.stock-table__cell`, `.status-badge`, `.stock-value`, `.btn-quick` |
| `AlertaItem.jsx` | `src/components/AlertaItem.jsx` | `producto`, `onAjustarStock` | `onAjustarStock(producto)` | `.alert-card`, `.alert-card--out`, `.alert-card--low`, `.status-badge`, `.btn .btn-primary` |
| `ProductoForm.jsx` | `src/components/ProductoForm.jsx` | `abierto`, `productoEditando`, `productosExistentes`, `categorias`, `onGuardarProducto`, `onCerrarModal` | `onGuardarProducto(datosProducto)`, `onCerrarModal()` | `.modal-overlay`, `.modal .modal--wide`, `.product-form`, `.form-section`, `.form-row`, `.form-input`, `.form-input--error`, `.form-error` |
| `ModalAjusteStock.jsx` | `src/components/ModalAjusteStock.jsx` | `producto`, `onConfirmarAjuste`, `onCerrarModal` | `onConfirmarAjuste({ productoId, tipo, cantidad, motivo })`, `onCerrarModal()` | `.modal-overlay`, `.modal`, `.stock-current`, `.form-group`, `.form-input`, `.modal-actions` |
| `ModalEliminarProducto.jsx` | `src/components/ModalEliminarProducto.jsx` | `producto`, `onConfirmarEliminar`, `onCerrarModal` | `onConfirmarEliminar(producto.id)`, `onCerrarModal()` | `.modal-overlay`, `.modal`, `.modal-header__icon`, `.modal-body`, `.modal-actions`, `.btn-danger` |
