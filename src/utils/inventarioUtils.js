export function formatearCOP(valor) {
  const numero = Number(valor) || 0;
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(numero);
}

export function obtenerEstadoProducto(stockActual, stockMinimo) {
  const actual = Number(stockActual);
  const minimo = Number(stockMinimo);

  if (actual === 0) {
    return 'Agotado';
  }
  if (actual <= minimo) {
    return 'Stock Bajo';
  }
  return 'Disponible';
}

export function calcularValorItem(precioUnitario, stockActual) {
  return (Number(precioUnitario) || 0) * (Number(stockActual) || 0);
}

export function calcularKPIs(productos) {
  const totalProductos = productos.length;
  const disponibles = productos.filter(
    (p) => p.stockActual > p.stockMinimo
  ).length;
  const stockBajo = productos.filter(
    (p) => p.stockActual > 0 && p.stockActual <= p.stockMinimo
  ).length;
  const agotados = productos.filter((p) => p.stockActual === 0).length;
  const valorTotal = productos.reduce(
    (acc, p) => acc + calcularValorItem(p.precioUnitario, p.stockActual),
    0
  );
  const totalUnidades = productos.reduce(
    (acc, p) => acc + (Number(p.stockActual) || 0),
    0
  );

  return {
    totalProductos,
    disponibles,
    stockBajo,
    agotados,
    alertas: stockBajo + agotados,
    valorTotal,
    totalUnidades,
  };
}

export function obtenerFechaActualFormateada() {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  const horas = String(ahora.getHours()).padStart(2, '0');
  const minutos = String(ahora.getMinutes()).padStart(2, '0');
  return `${anio}-${mes}-${dia} ${horas}:${minutos}`;
}
