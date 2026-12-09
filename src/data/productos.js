// Productos y movimientos de ejemplo que aparecen al abrir o restaurar el inventario.
export const CATEGORIAS = [
  'Abrasivos',
  'Eléctricos',
  'Fijaciones',
  'Herramientas eléctricas',
  'Herramientas manuales',
  'Materiales de construcción',
  'Medición',
  'Pinturas',
  'Seguridad industrial',
]

export const UNIDADES_MEDIDA = [
  'Unidad',
  'Caja',
  'Kilogramo (kg)',
  'Metro',
  'Litro',
  'Galón',
]

let siguienteIdProducto = 1

/**
 * Construye un producto inicial con un identificador secuencial.
 * @param {string} sku
 * @param {string} nombre
 * @param {string} categoria
 * @param {string} descripcion
 * @param {number} precioCompra
 * @param {number} precioUnitario
 * @param {number} stockActual
 * @param {number} stockMinimo
 * @param {string} [unidad='Unidad']
 */
function item(sku, nombre, categoria, descripcion, precioCompra, precioUnitario, stockActual, stockMinimo, unidad = 'Unidad') {
  const id = `prod-${String(siguienteIdProducto).padStart(3, '0')}`
  siguienteIdProducto += 1

  return {
    id,
    sku,
    nombre,
    categoria,
    descripcion,
    precioCompra,
    precioUnitario,
    stockActual,
    stockMinimo,
    unidad,
  }
}

export const PRODUCTOS_INICIALES = [
  item('HER-0027', 'Martillo de carpintero 16 oz', 'Herramientas manuales', 'Cabeza en acero forjado de alto carbono y mango ergonómico antideslizante.', 21000, 34500, 3, 10, 'Unidad'),
  item('MAT-0101', 'Cemento gris 50 kg', 'Materiales de construcción', 'Cemento Portland uso general para mampostería, pisos y obras estructurales.', 24500, 32800, 0, 20, 'Kilogramo (kg)'),
  item('PIN-0007', 'Pintura vinilo blanco 1 galón', 'Pinturas', 'Vinilo acrílico lavable tipo 1 para interiores y exteriores de alto cubrimiento.', 52000, 74900, 4, 12, 'Galón'),
  item('ABR-0022', 'Disco de corte 4 1/2"', 'Abrasivos', 'Disco abrasivo extrafino de 1 mm para corte limpio en acero e inoxidable.', 3800, 6300, 0, 30, 'Unidad'),
  item('FIJ-0045', 'Tornillo drywall 1" (caja x100)', 'Fijaciones', 'Tornillo punta aguda fosfatado negro para fijación de placa de yeso.', 5800, 9700, 8, 25, 'Caja'),
  item('HER-0033', 'Llave inglesa 10"', 'Herramientas manuales', 'Llave ajustable de acero cromo-vanadio con escala métrica grabada.', 27000, 42600, 5, 8, 'Unidad'),
  item('HER-0012', 'Taladro percutor 13 mm', 'Herramientas eléctricas', 'Taladro percutor 750 W con velocidad variable reversible y maletín.', 210000, 289900, 14, 5, 'Unidad'),
  item('MED-0003', 'Cinta métrica 5 m', 'Medición', 'Flexómetro reforzado de 5 metros con freno magnético y gancho doble.', 11200, 18900, 42, 15, 'Unidad'),
  item('SEG-0018', 'Guantes de seguridad', 'Seguridad industrial', 'Guantes tejidos recubiertos en nitrilo resistente a abrasión y aceites.', 7500, 12400, 60, 20, 'Unidad'),
  item('ELE-0031', 'Cable calibre 12 (rollo 100 m)', 'Eléctricos', 'Conductor de cobre THHN/THWN-2 600 V certificado para instalaciones.', 138000, 185000, 19, 6, 'Metro'),
  item('PIN-0014', 'Brocha profesional 3"', 'Pinturas', 'Cerda sintética de alta retención para acabados finos en látex y esmalte.', 6900, 11500, 22, 10, 'Unidad'),
  item('SEG-0024', 'Casco de seguridad dieléctrico', 'Seguridad industrial', 'Casco tipo I clase E con suspensión de 4 puntos y ajuste tipo rachet.', 22000, 36000, 2, 8, 'Unidad'),
  item('ABR-0041', 'Lija de agua grano 120 (pliego)', 'Abrasivos', 'Lija al agua de carburo de silicio para acabados finos en metal y masilla.', 1400, 2500, 85, 30, 'Unidad'),
  item('ABR-0058', 'Disco flap grano 80 4 1/2"', 'Abrasivos', 'Disco laminado de óxido de aluminio para desbaste y pulido de soldaduras.', 8900, 14500, 11, 15, 'Unidad'),
  item('ELE-0044', 'Tomacorriente doble polarizado 15 A', 'Eléctricos', 'Tomacorriente con polo a tierra y placa termoplástica ignífuga.', 7800, 13200, 34, 12, 'Unidad'),
  item('ELE-0062', 'Breaker termomagnético 20 A', 'Eléctricos', 'Interruptor automático monopolar 120/240 V para tablero de distribución.', 19500, 31000, 6, 10, 'Unidad'),
  item('FIJ-0061', 'Chazo plástico 1/4" con tornillo (caja x50)', 'Fijaciones', 'Kit de anclaje expansivo en polietileno con tornillo galvanizado.', 6200, 10800, 28, 12, 'Caja'),
  item('FIJ-0079', 'Puntilla con cabeza 2 1/2" (kg)', 'Fijaciones', 'Clavo de acero brillante de uso general para carpintería y formaleta.', 7200, 11900, 18, 10, 'Kilogramo (kg)'),
  item('HER-0049', 'Pulidora angular 4 1/2" 850 W', 'Herramientas eléctricas', 'Amoladora compacta con guarda protectora ajustable y empuñadura lateral.', 185000, 259000, 9, 4, 'Unidad'),
  item('HER-0055', 'Caladora eléctrica 600 W', 'Herramientas eléctricas', 'Sierra caladora con acción pendular de 4 posiciones y base inclinable a 45°.', 168000, 235000, 0, 3, 'Unidad'),
  item('HER-0071', 'Juego de destornilladores x6 piezas', 'Herramientas manuales', 'Punta imantada en cromo-vanadio (planos y Phillips) con mango bimaterial.', 24000, 38900, 16, 8, 'Caja'),
  item('HER-0084', 'Alicate universal 8" aislado', 'Herramientas manuales', 'Pinza multifunción con mordaza dentada y mango aislante hasta 1000 V.', 19000, 31500, 12, 8, 'Unidad'),
  item('MAT-0118', 'Pegante cerámico gris 25 kg', 'Materiales de construcción', 'Mortero adhesivo de alta adherencia para cerámica en pisos y muros interiores.', 17500, 25900, 24, 15, 'Kilogramo (kg)'),
  item('MAT-0132', 'Tubo PVC sanitario 3" (metro)', 'Materiales de construcción', 'Tubería rígida de PVC para evacuación de aguas residuales y ventilación.', 14200, 21800, 40, 18, 'Metro'),
  item('MED-0019', 'Nivel de burbuja magnético 24"', 'Medición', 'Cuerpo en aluminio reforzado con 3 burbujas de alta visibilidad y base imantada.', 29500, 46500, 7, 5, 'Unidad'),
  item('MED-0027', 'Calibrador pie de rey 150 mm', 'Medición', 'Vernier en acero inoxidable con escala milimétrica y en pulgadas de precisión.', 34000, 54000, 3, 6, 'Unidad'),
  item('PIN-0029', 'Thinner acrílico corriente (litro)', 'Pinturas', 'Solvente diluyente para lacas, esmaltes sintéticos y limpieza de brochas.', 8500, 13800, 30, 12, 'Litro'),
  item('PIN-0036', 'Esmalte sintético negro mate 1 galón', 'Pinturas', 'Pintura anticorrosiva de alto rendimiento para rejas, puertas y estructuras.', 58000, 84500, 9, 6, 'Galón'),
  item('SEG-0035', 'Gafas de seguridad antiempañantes', 'Seguridad industrial', 'Lente en policarbonato transparente con protección UV y patillas ajustables.', 6800, 11500, 45, 20, 'Unidad'),
  item('SEG-0042', 'Protector auditivo tipo copa', 'Seguridad industrial', 'Orejera dieléctrica con atenuación de 26 dB y almohadillas acolchadas.', 24500, 39800, 4, 10, 'Unidad'),
]

let siguienteIdMovimiento = 1

/**
 * Construye un movimiento inicial y resuelve el nombre del producto por SKU.
 * @param {string} fecha
 * @param {string} sku
 * @param {string} tipo
 * @param {number} cantidad
 * @param {number} stockAnterior
 * @param {number} stockNuevo
 * @param {string} responsable
 * @param {string} motivo
 */
function mov(fecha, sku, tipo, cantidad, stockAnterior, stockNuevo, responsable, motivo) {
  const id = `mov-${String(siguienteIdMovimiento).padStart(3, '0')}`
  siguienteIdMovimiento += 1

  return {
    id,
    fecha,
    sku,
    productoNombre: PRODUCTOS_INICIALES.find((producto) => producto.sku === sku)?.nombre,
    tipo,
    cantidad,
    stockAnterior,
    stockNuevo,
    responsable,
    motivo,
  }
}

export const MOVIMIENTOS_INICIALES = [
  mov('2026-10-26 09:12', 'MAT-0101', 'Salida', 12, 12, 0, 'Laura Restrepo', 'Venta mostrador obra local'),
  mov('2026-10-25 17:45', 'ABR-0022', 'Merma', 6, 6, 0, 'Andrés Cardona', 'Lote fracturado en transporte'),
  mov('2026-10-25 15:20', 'SEG-0018', 'Entrada', 40, 20, 60, 'Laura Restrepo', 'Factura proveedor #4581'),
  mov('2026-10-25 11:05', 'HER-0027', 'Salida', 4, 7, 3, 'Camila Ospina', 'Despacho pedido ferretero'),
  mov('2026-10-24 16:30', 'PIN-0007', 'Salida', 5, 9, 4, 'Camila Ospina', 'Venta cliente contratista'),
  mov('2026-10-24 14:30', 'HER-0012', 'Entrada', 10, 4, 14, 'Laura Restrepo', 'Reposición mensual herramienta eléctrica'),
  mov('2026-10-24 10:18', 'FIJ-0045', 'Merma', 2, 10, 8, 'Andrés Cardona', 'Cajas afectadas por humedad'),
  mov('2026-10-23 15:52', 'HER-0033', 'Salida', 3, 8, 5, 'Camila Ospina', 'Venta mostrador'),
  mov('2026-10-23 09:40', 'ELE-0031', 'Entrada', 12, 7, 19, 'Laura Restrepo', 'Orden de compra #892'),
  mov('2026-10-22 16:05', 'MED-0003', 'Salida', 8, 50, 42, 'Camila Ospina', 'Venta cuadrilla de obra'),
]
