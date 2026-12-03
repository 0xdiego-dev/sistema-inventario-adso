# Fase 3: Capa SDD, Arquitectura UX/UI y Tokens Extraídos de Figma

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (*Ferretería El Constructor*)
- **Programa:** ADSO Ficha 3310115 — SENA CDMC
- **Instructora:** Paula Abad
- **Estado:** Completada (`[x]`)
- **Fecha de ejecución:** 2026-12-03

---

## 1. Extracción de Sistema de Diseño (5 HTML en `figma_html/`)

*(Nota operativa: La skill `Impeccable` no se encontraba instalada en el entorno; la extracción `/extract` se ejecutó directamente auditando los CSS `:root` y reglas de los 5 prototipos HTML en `figma_html/`).*

### 1.1 Variables CSS (`:root`) Exactas
```css
:root {
  --primary: #2563EB;
  --primary-hover: #1D4ED8;
  --primary-soft-bg: #DBEAFE;
  --primary-soft-text: #1E40AF;
  --secondary: #475569;
  --bg: #F8FAFC;
  --surface: #FFFFFF;
  --text: #0F172A;
  --border-input: #64748B;
  --border-subtle: #E2E8F0;
  --success-bg: #DCFCE7;
  --success-text: #15803D;
  --warning-bg: #FEF3C7;
  --warning-text: #92400E;
  --danger-bg: #FEE2E2;
  --danger-text: #B91C1C;
}
```

### 1.2 Tipografía y Escala
- **Fuentes Google Fonts (en `index.html`):**
  - `'Manrope'`, pesos `600`, `700`: usada en `h1` (`28px / 32px`), `h2` (`20px / 24px`), `.metrics-card__value` (`32px / 40px`), `.stock-current__value` (`20px / 24px`) y `.modal-header__icon`.
  - `'Inter'`, pesos `400`, `500`, `600`: cuerpo base (`16px / 24px`), etiquetas/inputs/tablas/botones (`14px`), SKU y subtítulos (`14px`, color `--secondary`).
- **Tabulación numérica:** `font-variant-numeric: tabular-nums` en columnas de precio, stock, stock mínimo, fechas y valores KPI.

### 1.3 Radios de Borde, Sombras y Espaciados
- **Contenedor principal (`.app-container`):** `max-width: 1440px`, `padding: 32px 40px`, `gap: 24px`.
- **Contenedor formulario (`.product-form`):** `max-width: 800px`, `gap: 24px`.
- **Contenedor modal (`.modal`):** `max-width: 480px` (y variante `.modal--wide` hasta `720px` para `ProductoForm` modal), `padding: 24px` (`32px` en confirmación de eliminación), `border: 1px solid #E2E8F0`, `border-radius: 8px`.
- **Overlay modal (`.modal-overlay`):** `background: rgba(15, 23, 42, 0.5)` centrado a pantalla completa (`position: fixed; inset: 0; z-index: 50`).
- **Radios de borde:**
  - `4px`: botones (`.btn`), inputs/selects (`.form-input`, `.form-group__control`), chips (`.chip`), badges (`.status-badge`, `.movement-badge`), caja de stock actual (`.stock-current`).
  - `8px`: tarjetas KPI (`.metrics-card`), banner de alerta (`.alert-banner`), paneles de tabla (`.products-panel`, `.history-panel`), secciones de formulario (`.form-section`), modales (`.modal`).
  - `50%`: ícono circular de alerta en `ModalEliminarProducto` (`.modal-header__icon` `48x48`).
- **Sombras y foco:** diseño plano con bordes `#E2E8F0` en paneles/modales y sombra sutil únicamente en elementos flotantes (`toast`, modales); `:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }`.

### 1.4 Estilos de Botones, Badges y Tablas
- **Botones (`.btn`):** `height: 40px`, `padding: 0 16px` (`0 24px` en acciones de formulario/modal), `font-size: 14px`, `font-weight: 600`, `border-radius: 4px`. Variantes: `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-danger-solid`, `.btn-quick` (`-1` / `+1` compactos).
- **Badges de estado (`.status-badge`):** `min-height: 24px`, `padding: 0 8px`, `border-radius: 4px`, `font-size: 14px`, `font-weight: 600`:
  - `.status-badge--ok` (`#DCFCE7` / `#15803D`)
  - `.status-badge--low` (`#FEF3C7` / `#92400E`)
  - `.status-badge--out` (`#FEE2E2` / `#B91C1C`)
- **Badges de Kardex (`.movement-badge`):**
  - `.movement-badge--in` (`#DCFCE7` / `#15803D`)
  - `.movement-badge--out` (`#F8FAFC` / `#0F172A`, borde `#E2E8F0`)
  - `.movement-badge--loss` (`#FEE2E2` / `#B91C1C`)

---

## 2. Arquitectura React y Capa SDD Generada

1. **Especificaciones congeladas (`specs/`):**
   - `specs/01-dominio-y-datos.spec.md`
   - `specs/02-contratos-props.spec.md`
   - `specs/03-criterios-aceptacion.spec.md`
2. **Estilos centralizados:** `src/styles/index.css` importado únicamente desde `src/main.jsx` (sin Tailwind CSS ni archivos CSS por componente).
3. **Datos semilla y utilidades puras:**
   - `src/data/productos.js` (catálogo inicial de ferretería en COP cubriendo `Disponible`, `Stock Bajo` y `Agotado`, más movimientos iniciales de Kardex).
   - `src/utils/inventarioUtils.js` (funciones puras de formato COP, cálculo de estado, valorización, KPIs y fecha).
4. **Scaffold Vite + React (`.jsx`/`.js`) + `lucide-react`:** listo para implementar los 13 componentes en Fase 4.

---

## Checklist de Subida a Figma (Fase 3)
*(Página destino en Figma: **`03 - Wireframes y Estructura`**)*

- [ ] Subir wireframe estructural de `Inicio` (`Navbar`, `Hero`, 4 KPIs, `BuscadorFiltro`, `ProductoTabla`, `Footer`).
- [ ] Subir wireframe de `Alertas` (`AlertaItem`), `Kardex`, `ProductoForm` (modal) y modales de ajuste/eliminación.
- [ ] Verificar grillas y espaciados (`max-width: 1440px`, `padding: 32px 40px`, `gap: 24px`) alineados a `src/styles/index.css`.
