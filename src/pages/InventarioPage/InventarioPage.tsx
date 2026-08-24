import './InventarioPage.css';

interface Equipo {
  codigo: string;
  tipo: string;
  ubicacion: string;
  estado: 'Operativo' | 'Mantenimiento';
}

const EQUIPOS: Equipo[] = [
  { codigo: 'PC-301-01', tipo: 'Computador de Escritorio', ubicacion: 'Ambiente 301', estado: 'Operativo' },
  { codigo: 'PC-301-02', tipo: 'Computador de Escritorio', ubicacion: 'Ambiente 301', estado: 'Operativo' },
  { codigo: 'PC-302-05', tipo: 'Computador Portátil', ubicacion: 'Ambiente 302', estado: 'Mantenimiento' },
  { codigo: 'SW-302-01', tipo: 'Switch de Red', ubicacion: 'Ambiente 302', estado: 'Operativo' },
  { codigo: 'PC-303-03', tipo: 'Computador de Escritorio', ubicacion: 'Ambiente 303', estado: 'Mantenimiento' },
];

function badgeClase(estado: Equipo['estado']) {
  return estado === 'Operativo' ? 'badge badge--verde' : 'badge badge--amarillo';
}

function InventarioPage() {
  return (
    <div className="inventario-page">
      <div className="inventario-page__header">
        <div>
          <h2>Inventario de Equipos de Cómputo</h2>
          <p>Consulta y gestiona los equipos de los laboratorios ADSO</p>
        </div>
        <button className="btn-agregar">➕ Agregar Equipo</button>
      </div>

      <div className="inventario-page__tabla-wrap">
        <table className="tabla">
          <thead>
            <tr>
              <th>Código</th>
              <th>Tipo de Equipo</th>
              <th>Ubicación</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {EQUIPOS.map((eq) => (
              <tr key={eq.codigo}>
                <td className="celda-codigo">{eq.codigo}</td>
                <td>{eq.tipo}</td>
                <td>{eq.ubicacion}</td>
                <td><span className={badgeClase(eq.estado)}>{eq.estado}</span></td>
                <td>
                  <button className="btn-fila">Ver</button>
                  <button className="btn-fila">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InventarioPage;
