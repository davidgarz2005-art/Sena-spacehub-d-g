import { useState } from 'react';
import './App.css';
import MainLayout from './layouts/MainLayout/MainLayout';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import InventarioPage from './pages/InventarioPage/InventarioPage';
import PrestamosPage from './pages/PrestamosPage/PrestamosPage';
import TicketsPage from './pages/TicketsPage/TicketsPage';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [tabActiva, setTabActiva] = useState('dashboard');

  const renderPagina = () => {
    switch (tabActiva) {
      case 'inventario':
        return <InventarioPage />;
      case 'prestamos':
        return <PrestamosPage />;
      case 'tickets':
        return <TicketsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <AuthProvider>
      <MainLayout tabActiva={tabActiva} onCambiarTab={setTabActiva}>
        {renderPagina()}
      </MainLayout>
    </AuthProvider>
  );
}

export default App;
