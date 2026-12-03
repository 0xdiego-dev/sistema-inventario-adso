import { useState } from 'react';
import { Package } from 'lucide-react';
import { productosIniciales, movimientosIniciales } from './data/productos.js';

export default function App() {
  const [productos] = useState(productosIniciales);
  const [movimientos] = useState(movimientosIniciales);

  return (
    <div className="app-shell">
      <main className="app-container">
        <header className="inventory-header">
          <div className="inventory-header__text">
            <h1 className="inventory-header__title">
              Inventario de productos — Ferretería El Constructor
            </h1>
            <p className="inventory-header__subtitle">
              Scaffold base Fase 3 listo ({productos.length} productos y{' '}
              {movimientos.length} movimientos semilla).
            </p>
          </div>
          <span className="status-badge status-badge--ok">
            <Package size={16} aria-hidden="true" />
            Fase 3 lista
          </span>
        </header>
      </main>
    </div>
  );
}
