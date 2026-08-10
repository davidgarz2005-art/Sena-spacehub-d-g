import { useState } from 'react';
import TarjetaFicha from '../../componets/TarjetaFicha/TarjetaFicha';
import ModalNovedad from '../../componets/ModalNovedad/ModalNovedad';
import './DashboardPage.css';

const fichasIniciales = [
  {
    id: 1,
    ficha: 'Ficha #3407169',
    programa: 'Análisis y Desarrollo de Software',
    instructor: 'Jennifer Fajardo',
    jornada: 'Diurna',
    estado: 'Activa',
    tieneModal: true
  },
  {
    id: 2,
    ficha: 'Ficha #2879432',
    programa: 'Bases de Datos Relacionales (SQL)',
    instructor: 'Lic. María Fernández',
    jornada: 'Nocturna',
    estado: 'Finalizada',
    tieneModal: false
  }
];

function DashboardPage() {
  // Estado 1: Filtro de vista
  const [filtro, setFiltro] = useState('todas');
  
  // Estado 2: Control de apertura del Modal
  const [mostrarModal, setMostrarModal] = useState(false);

  const fichasFiltradas = fichasIniciales.filter(f => 
    filtro === 'todas' ? true : f.estado === 'Activa'
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Panel Principal de Formación</h2>
          <p className="dashboard-sub">Bienvenido a tu resumen técnico de la Ficha 2879451</p>
        </div>

        <div className="filter-group">
          <button 
            onClick={() => setFiltro('todas')}
            className={`btn-filter ${filtro === 'todas' ? 'active' : ''}`}
          >
            Todas ({fichasIniciales.length})
          </button>
          <button 
            onClick={() => setFiltro('activas')}
            className={`btn-filter ${filtro === 'activas' ? 'active' : ''}`}
          >
            Activas (1)
          </button>
        </div>
      </div>

      <div className="grid-tarjetas">
        {fichasFiltradas.map((item) => (
          <TarjetaFicha 
            key={item.id}
            ficha={item.ficha}
            programa={item.programa}
            instructor={item.instructor}
            jornada={item.jornada}
            estado={item.estado}
            /* Pasamos la función para abrir el modal si la ficha lo requiere */
            onAbrirModal={item.tieneModal ? () => setMostrarModal(true) : null}
          />
        ))}
      </div>

      {/* Renderizado Condicional: Si mostrarModal es true, inyectamos el Modal */}
      {mostrarModal && (
        <ModalNovedad onClose={() => setMostrarModal(false)} />
      )}
    </div>
  );
}

export default DashboardPage;