import type { ReactNode } from 'react';
import SenaHeader from '../../components/SenaHeader/SenaHeader';
import './MainLayout.css';

interface MainLayoutProps {
  children: ReactNode;
  tabActiva: string;
  onCambiarTab: (tabId: string) => void;
}

function MainLayout({ children, tabActiva, onCambiarTab }: MainLayoutProps) {
  return (
    <div className="layout-wrapper">
      {/* 1. Encabezado Global */}
      <SenaHeader tabActiva={tabActiva} onCambiarTab={onCambiarTab} />

      {/* 2. Contenedor Flexible de la Página Actual */}
      <main className="layout-content">
        {children}
      </main>

      {/* 3. Pie de Página Institucional */}
      <footer className="sena-footer">
        SENA SpaceHub • Servicio Nacional de Aprendizaje © 2026
      </footer>
    </div>
  );
}

export default MainLayout;
