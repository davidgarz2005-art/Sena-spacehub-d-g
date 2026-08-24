import './PrestamosPage.css';

interface Prestamo {
  aprendiz: string;
  equipo: string;
  prestamo: string;
  devolucion: string;
  estado: 'Activo' | 'Devuelto';
}

const PRESTAMOS: Prestamo[] = [
  { aprendiz: 'Damaris', equipo: 'PC-301-02', prestamo: '2026-08-18', devolucion: '2026-08-25', estado: 'Activo' },
  { aprendiz: 'Julián Torres', equipo: 'PC-302-05', prestamo: '2026-08-20', devolucion: '2026-08-27', estado: 'Activo' },
  { aprendiz: 'Camila Rojas', equipo: 'PC-303-01', prestamo: '2026-08-10', devolucion: '2026-08-17', estado: 'Devuelto' },
];

function badgeClase(estado: Prestamo['estado']) {
  return estado === 'Activo' ? 'badge badge--cyan' : 'badge badge--verde';
}

function PrestamosPage() {
  return (
    <div className="prestamos-page">
      <div className="prestamos-page__header">
        <div>
          <h2>Préstamos de Equipos</h2>
          <p>Seguimiento de equipos prestados a aprendices ADSO</p>
        </div>
        <button className="btn-agregar">➕ Nuevo Préstamo</button>
      </div>

      <div className="prestamos-page__tabla-wrap">
        <table className="tabla">
          <thead>
            <tr>
              <th>Aprendiz</th>
              <th>Equipo</th>
              <th>Fecha Préstamo</th>
              <th>Fecha Devolución</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {PRESTAMOS.map((p) => (
              <tr key={`${p.aprendiz}-${p.equipo}`}>
                <td>{p.aprendiz}</td>
                <td className="celda-codigo">{p.equipo}</td>
                <td>{p.prestamo}</td>
                <td>{p.devolucion}</td>
                <td><span className={badgeClase(p.estado)}>{p.estado}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PrestamosPage;
