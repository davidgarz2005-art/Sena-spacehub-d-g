import SenaHeader from '../../componets/SenaHeader/SenaHeader';
import './MainLayout.css';

function MainLayout({ children }) {
  return (
    <div className="layout-wrapper">
      {/* 1. Encabezado Global */}
      <SenaHeader />

      {/* 2. Contenedor Flexible de la Página Actual */}
      <main className="layout-content">
        {children}
      </main>

      {/* 3. Pie de Página Institucional */}
      <footer className="sena-footer">
        MainLayout • SENA Servicio Nacional de Aprendizaje © 2026
      </footer>
    </div>
  );
}

export default MainLayout;
