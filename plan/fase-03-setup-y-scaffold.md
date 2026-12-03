# Fase 3: Setup del Entorno y Scaffold Base

- **Proyecto:** Proyecto 6 — Sistema de Inventario para Pequeña Empresa (ADSO Ficha 3310115 — SENA CDMC)
- **Estado:** Pendiente (`[ ]`)
- **Precondición:** Fase 2 (`plan/fase-02-diseno-y-arquitectura.md`) completada.

---

## 1. Objetivo de la Fase
Inicializar el proyecto Vite + React en JavaScript puro dentro de `sistema_inventario/`, configurar Tailwind CSS e instalar `lucide-react`, dejando creada la estructura base de carpetas, fuentes (`Inter` y `Manrope`) y archivos semilla sin código prohibido.

## 2. Alcance y Entregables Esperados
- `package.json` con dependencias mínimas permitidas (`react`, `react-dom`, `lucide-react`, `vite`, `@vitejs/plugin-react`, `tailwindcss`).
- Configuración de Vite y Tailwind CSS (`index.html` con Google Fonts `Inter` y `Manrope`, `src/index.css`).
- Carpeta `src/data/` con los datos iniciales en JavaScript puro (`productosIniciales.js`, `movimientosIniciales.js`, constantes de categorías/unidades).
- Esqueletos iniciales de los 13 componentes en `src/components/` y `src/App.jsx`.

## 3. Checklist de Ejecución (Por completar en Fase 3)
- [ ] Inicializar Vite con plantilla React JavaScript (sin TypeScript).
- [ ] Instalar y verificar Tailwind CSS y `lucide-react`.
- [ ] Configurar `index.html` (idioma `es`, fuentes `Inter` y `Manrope`) y tokens de color en `src/index.css`.
- [ ] Crear archivos de datos iniciales en `src/data/` y estructura vacía/base de los 13 componentes.
- [ ] Comprobar arranque limpio con `npm run build` / servidor de desarrollo.
- [ ] Actualizar `PLAN.md` marcando Fase 3 `[x]` y registrar relevo hacia Fase 4.

## 4. Restricciones Técnicas Aplicables
- Prohibido TypeScript (`.ts`/`.tsx`), `react-router-dom` o librerías de estado/peticiones externas.
- Conservar intactos `files.zip` y `figma_html/`.

## 5. Criterios de Salida y Relevo
- Proyecto compila sin errores ni advertencias y está listo para implementar la UI y lógica de los componentes en la **Fase 4**.

---

## Checklist de Subida a Figma
*(Página destino en Figma: **`03 - Wireframes y Estructura`**)*

- [ ] Subir wireframe estructural de `Inicio` (`Navbar`, `Hero`, 4 KPIs, `BuscadorFiltro`, `ProductoTabla`, `Footer`).
- [ ] Subir wireframe de `Alertas` (`AlertaItem`), `Kardex`, `ProductoForm` (modal) y modales de ajuste/eliminación.
- [ ] Verificar grillas responsivas (1440px desktop / tablet / móvil) alineadas a Tailwind CSS.
