# Fase 4: Implementación Core (Componentes y Estado en `App.jsx`)

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Completada (`[x]`)
- **Precondición:** Fase 3 (capa SDD + scaffold Vite/React) completada.

---

## 1. Objetivo de la Fase
Implementar la interfaz visual y el comportamiento individual de los 13 componentes React con Tailwind CSS e íconos `lucide-react`, replicando la estética, accesibilidad y semántica de los 5 HTML de `figma_html/`.

## 2. Alcance y Entregables
- Layout global: `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`.
- Vista principal: `Inicio.jsx`, `BuscadorFiltro.jsx`, `ProductoTabla.jsx` (5 tarjetas KPI, badges de estado, moneda COP, ajuste rápido y paginación).
- Vista de alertas: `Alertas.jsx`, `AlertaItem.jsx`.
- Vista de historial: `Kardex.jsx` (filtros por texto/fecha/tipo y tabla de 6 columnas + motivo).
- Formularios y modales: `ProductoForm.jsx`, `ModalAjusteStock.jsx`, `ModalEliminarProducto.jsx`.
- Vista de apoyo: `GuiaExposicion.jsx` para la sustentación en vivo.
- Estado centralizado en `App.jsx` con `useState` y flujo unidireccional por `props`.

## 3. Checklist de Ejecución
- [x] Implementar `Navbar.jsx`, `Hero.jsx` y `Footer.jsx`.
- [x] Implementar `Inicio.jsx`, `BuscadorFiltro.jsx` y `ProductoTabla.jsx`.
- [x] Implementar `Alertas.jsx` y `AlertaItem.jsx`.
- [x] Implementar `Kardex.jsx` con tabla de historial.
- [x] Implementar `ProductoForm.jsx`, `ModalAjusteStock.jsx` y `ModalEliminarProducto.jsx`.
- [x] Verificar que todos los íconos usen `lucide-react` y que no exista ningún hook o API prohibida.
- [x] Actualizar `PLAN.md` marcando Fase 4 `[x]` y registrar relevo hacia Fase 5.

## 4. Registro de Ejecución (2026-12-03)
- **Diseño restaurado:** se recuperó la implementación original del commit `bf5f1b8` (`feat/implementacion-completa`) con Tailwind CSS, quinta tarjeta KPI, paginación, `GuiaExposicion.jsx`, formulario ampliado (descripción, unidad y precio de compra) y modal con `Entrada`, `Salida`, `Merma`, `Ajuste manual` y responsable.
- **Estado:** centralizado en `App.jsx` con `useState` y distribución por `props`; sin `useEffect`, `useRef`, `useContext`, `useReducer`, `localStorage`, `sessionStorage`, `fetch` ni router.
- **Datos:** 12 productos de ferretería en COP con metadatos del formulario y 10 movimientos iniciales de Kardex.
- **Reglas de negocio:** bloqueo de stock negativo, SKU único, registro automático en Kardex en creación/entrada/salida/ajuste y restauración de datos semilla.
- **Verificación:** `npm install` limpio y `npm run build` exitoso (Vite 7.3.8, 0 errores).

## 5. Restricciones Técnicas Aplicables
- Solo `useState` en `App.jsx` (y estado controlado local únicamente para UI efímera: filtros de Kardex, campos de formulario y modal).
- Cero `useEffect`, `useRef`, `useContext`, `useReducer`, `localStorage`, `sessionStorage`, `fetch`, `react-router-dom`, TypeScript.

## 6. Criterios de Salida y Relevo
- Los 13 componentes renderizan fielmente los 5 diseños de Figma y quedan listos para conectar todos los flujos interactivos en la **Fase 5**.

---

## Checklist de Subida a Figma
*(Página destino en Figma: **`04 - UI Kit y Design System`**)*

- [ ] Documentar tokens de color (`#2563EB`, `#F8FAFC`, `#FFFFFF`, `#0F172A`, semánticos éxito/advertencia/peligro).
- [ ] Documentar escalas tipográficas (`Manrope` e `Inter`), botones, inputs, selects, chips y badges.
- [ ] Registrar el set de íconos `lucide-react` utilizados en los 13 componentes.
