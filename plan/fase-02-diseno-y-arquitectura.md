# Fase 2: Diseño y Arquitectura de Componentes

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Pendiente (`[ ]`)
- **Precondición:** Fase 1 (`plan/fase-01-discovery.md`) completada.

---

## 1. Objetivo de la Fase
Definir la arquitectura detallada en JavaScript puro para los **13 componentes React**, el modelo de datos iniciales (productos, categorías, unidades, movimientos Kardex), el árbol de estado exclusivo en `App.jsx` (`useState`) y el contrato completo de `props` y callbacks unidireccionales.

## 2. Alcance y Entregables Esperados
- Estructura de carpetas de `src/` (`src/data/`, `src/components/`, `src/App.jsx`, `src/main.jsx`).
- Esquema de objetos para `Producto` y `MovimientoKardex`.
- Diseño del estado global en `App.jsx` (solo `useState`, sin `useEffect`/`useContext`/`useReducer`/`useRef`).
- Tabla de contratos (`props` recibidas y eventos emitidos) para cada uno de los 13 componentes:
  `App.jsx`, `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`, `Inicio.jsx`, `Alertas.jsx`, `Kardex.jsx`, `BuscadorFiltro.jsx`, `ProductoTabla.jsx`, `AlertaItem.jsx`, `ProductoForm.jsx`, `ModalAjusteStock.jsx`, `ModalEliminarProducto.jsx`.
- Reglas de cálculo derivado en render (KPIs, estados `Disponible` / `Stock bajo` / `Agotado`, filtrado y paginación).

## 3. Checklist de Ejecución (Por completar en Fase 2)
- [ ] Definir el modelo de datos semilla basado en los 10 productos y 10 movimientos de `figma_html/`.
- [ ] Documentar todos los `useState` requeridos en `App.jsx` y sus funciones manejadoras (`handlers`).
- [ ] Especificar las `props` exactas de los 12 componentes hijos.
- [ ] Verificar cero dependencias prohibidas en el diseño.
- [ ] Actualizar `PLAN.md` marcando Fase 2 `[x]` y registrar relevo hacia Fase 3.

## 4. Restricciones Técnicas Aplicables
- JavaScript puro (`.jsx` / `.js`), Tailwind CSS, `lucide-react`.
- Prohibido TypeScript, `useEffect`, `useReducer`, `useContext`, `useRef`, `localStorage`, `sessionStorage`, `fetch`, APIs y `react-router-dom`.

## 5. Criterios de Salida y Relevo
- Contrato de arquitectura aprobado y documentado en este archivo para iniciar el scaffold en la **Fase 3**.
