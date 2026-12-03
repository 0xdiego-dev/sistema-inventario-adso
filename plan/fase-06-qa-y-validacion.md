# Fase 6: QA, Validación Funcional y Accesibilidad

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Pendiente (`[ ]`)
- **Precondición:** Fase 5 (`plan/fase-05-integracion-y-flujos.md`) completada.

---

## 1. Objetivo de la Fase
Ejecutar pruebas funcionales, visuales, de accesibilidad y de cumplimiento estricto de las **Reglas Inviolables de Clase** sobre todo el código fuente generado.

## 2. Alcance y Entregables Esperados
- Auditoría estática de código (`grep`/búsqueda) confirmando 0 ocurrencias de TypeScript, `useEffect`, `useReducer`, `useContext`, `useRef`, `localStorage`, `sessionStorage`, `fetch` y `react-router-dom`.
- Matriz de casos de prueba ejecutados sobre los 13 componentes y los 5 flujos de Figma.
- Verificación de atributos de accesibilidad (`role="table"`, `role="dialog"`, `role="alertdialog"`, `aria-modal`, `aria-pressed`, `aria-invalid`, `role="alert"`, contraste y foco visible).
- Validación de compilación de producción (`npm run build`) sin errores.

## 3. Checklist de Ejecución (Por completar en Fase 6)
- [ ] Auditar todos los archivos `.js`/`.jsx` contra la lista de tecnologías prohibidas.
- [ ] Probar creación, edición, validación de errores, ajuste de stock (+ entrada / - merma / ajuste manual) y eliminación.
- [ ] Probar filtros combinados en `Inicio`, `Alertas` y `Kardex` (incluyendo estados vacíos y paginación).
- [ ] Revisar diseño responsivo y fidelidad visual frente a `figma_html/`.
- [ ] Corregir cualquier hallazgo detectado y re-verificar build.
- [ ] Actualizar `PLAN.md` marcando Fase 6 `[x]` y registrar relevo hacia Fase 7.

## 4. Restricciones Técnicas Aplicables
- Cualquier corrección aplicada durante QA debe respetar `useState` + `props` unidireccionales en JavaScript puro.

## 5. Criterios de Salida y Relevo
- Cero defectos críticos/altos y cumplimiento certificado de reglas de clase para pasar a la **Fase 7**.

---

## Checklist de Subida a Figma
*(Página destino en Figma: **`06 - QA Visual y Estados`**)*

- [ ] Subir capturas/frames de estados borde: tabla vacía, error de validación en `ProductoForm`, stock bajo y agotado.
- [ ] Subir evidencia de foco visible (`:focus-visible`) y contraste WCAG en badges y botones.
- [ ] Registrar comparación lado a lado entre `figma_html/` y la aplicación React final.
