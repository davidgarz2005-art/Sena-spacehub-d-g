import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../LoginModal/LoginModal';
import RegistroModal from '../RegistroModal/RegistroModal';
import './SenaHeader.css';

interface Tab {
  id: string;
  label: string;
  icon: string;
  contador: number | null;
}

const TABS: Tab[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊', contador: null },
  { id: 'inventario', label: 'Inventario', icon: '💻', contador: 5 },
  { id: 'prestamos', label: 'Préstamos', icon: '📦', contador: 3 },
  { id: 'tickets', label: 'Tickets', icon: '🎫', contador: 2 },
];

type ModalTipo = 'login' | 'registro' | null;

interface SenaHeaderProps {
  tabActiva: string;
  onCambiarTab: (tabId: string) => void;
}

function SenaHeader({ tabActiva, onCambiarTab }: SenaHeaderProps) {
  const { usuario, estaAutenticado, cerrarSesion } = useAuth();
  const [modal, setModal] = useState<ModalTipo>(null); // null | 'login' | 'registro'

  return (
    <>
      <header className="sena-header">
        <div className="sena-header__top">
          <div className="header-brand">
            <span className="logo-badge">SENA</span>
            <div>
              <h1 className="header-title">SENA SpaceHub</h1>
              <p className="header-sub">Centro de Gestión de Mercados, Logística y TI</p>
            </div>
          </div>

          {estaAutenticado && usuario ? (
            <div className="header-usuario">
              <div className="header-usuario__info">
                <span className="header-usuario__nombre">{usuario.nombre}</span>
                <span className="header-usuario__rol">{usuario.rol}</span>
              </div>
              <button className="btn-cerrar-sesion" onClick={cerrarSesion}>
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="header-acciones">
              <button className="btn-iniciar-sesion" onClick={() => setModal('login')}>
                🔓 Iniciar Sesión
              </button>
              <button className="btn-registrarse" onClick={() => setModal('registro')}>
                📝 Registrarse
              </button>
            </div>
          )}
        </div>

        <nav className="sena-header__nav">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`nav-tab ${tabActiva === tab.id ? 'activo' : ''}`}
              onClick={() => onCambiarTab(tab.id)}
            >
              <span>{tab.icon} {tab.label}</span>
              {tab.contador !== null && <span className="nav-tab__contador">{tab.contador}</span>}
            </button>
          ))}
        </nav>

        {!estaAutenticado && (
          <div className="sena-header__aviso">
            <span>⚠ No has iniciado sesión. Para solicitar préstamos de equipos, inicia sesión como Aprendiz u Operario.</span>
            <button className="btn-iniciar-ahora" onClick={() => setModal('login')}>
              Iniciar Sesión Ahora
            </button>
          </div>
        )}
      </header>

      {modal === 'login' && (
        <LoginModal onClose={() => setModal(null)} onIrARegistro={() => setModal('registro')} />
      )}
      {modal === 'registro' && (
        <RegistroModal onClose={() => setModal(null)} onIrALogin={() => setModal('login')} />
      )}
    </>
  );
}

export default SenaHeader;
