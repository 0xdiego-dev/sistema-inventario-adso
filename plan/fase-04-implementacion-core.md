# Fase 4: Implementación Core (Componentes y Estado en `App.jsx`)

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Pendiente (`[ ]`)
- **Precondición:** Fase 3 (`plan/fase-03-setup-y-scaffold.md`) completada.

---

## 1. Objetivo de la Fase
Implementar la interfaz visual y el comportamiento individual de los 13 componentes React con Tailwind CSS y `lucide-react`, replicando con fidelidad la estética, accesibilidad y semántica de los 5 HTML de `figma_html/`.

## 2. Alcance y Entregables Esperados
- Layout global: `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`.
- Vista principal: `Inicio.jsx`, `BuscadorFiltro.jsx`, `ProductoTabla.jsx` (con badges de estado, formato de moneda COP y paginación).
- Vista de alertas: `Alertas.jsx`, `AlertaItem.jsx`.
- Vista de historial: `Kardex.jsx` (filtros por texto/fecha/tipo, tabla de 6 columnas y badges de movimiento).
- Formularios y modales: `ProductoForm.jsx`, `ModalAjusteStock.jsx`, `ModalEliminarProducto.jsx`.
- Estado centralizado en `App.jsx` con `useState`.

## 3. Checklist de Ejecución (Por completar en Fase 4)
- [ ] Implementar `Navbar.jsx`, `Hero.jsx` y `Footer.jsx`.
- [ ] Implementar `Inicio.jsx`, `BuscadorFiltro.jsx` y `ProductoTabla.jsx`.
- [ ] Implementar `Alertas.jsx` y `AlertaItem.jsx`.
- [ ] Implementar `Kardex.jsx`.
- [ ] Implementar `ProductoForm.jsx`, `ModalAjusteStock.jsx` y `ModalEliminarProducto.jsx`.
- [ ] Verificar que todos los íconos usen `lucide-react` y que no exista ningún hook o API prohibida.
- [ ] Actualizar `PLAN.md` marcando Fase 4 `[x]` y registrar relevo hacia Fase 5.

## 4. Restricciones Técnicas Aplicables
- Solo `useState` en `App.jsx` (y estado controlado local únicamente cuando sea estrictamente UI efímera si aplica, priorizando centralización en `App.jsx` mediante `props`).
- Cero `useEffect`, `useRef`, `useContext`, `useReducer`, `localStorage`, `sessionStorage`, `fetch`, `react-router-dom`.

## 5. Criterios de Salida y Relevo
- Los 13 componentes renderizan fielmente los 5 diseños de Figma y están listos para conectar todos los flujos interactivos en la **Fase 5**.

---

## Checklist de Subida a Figma
*(Página destino en Figma: **`04 - UI Kit y Design System`**)*

- [ ] Documentar tokens de color (`#2563EB`, `#F8FAFC`, `#FFFFFF`, `#0F172A`, semánticos éxito/advertencia/peligro).
- [ ] Documentar escalas tipográficas (`Manrope` y `Inter`), botones, inputs, selects, chips y badges.
- [ ] Registrar el set de íconos `lucide-react` utilizados en los 13 componentes.
