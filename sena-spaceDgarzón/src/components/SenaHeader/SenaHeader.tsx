import '../SenaHeader/SenaHeader.css'
import { useState } from 'react';
export interface SenaHeaderProps {
  tituloPortal: string;
  centroFormacion: string;
}

// 2. Aplicamos la interface a las Props del componente
export default function SenaHeader({ tituloPortal, centroFormacion }: SenaHeaderProps) {
const [usuarioActivo, setUsuarioActivo] = useState(true);
  return (
    <header className="sena-header">
      <h1>{tituloPortal}</h1>
      <p>{centroFormacion}</p>

      <div className="user-status-btn" onClick={() => setUsuarioActivo(!usuarioActivo)}>
        <span className={`status-dot ${usuarioActivo ? 'active': 'inactive'}`}></span>
        <span className="user-name">David Garzón ({usuarioActivo ? 'Activo' : 'Ausente'})
        </span>
        <span className="arrow-icon">▼</span>
      </div>
    </header>


  );
}
