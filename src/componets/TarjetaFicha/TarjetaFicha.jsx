import { useState } from 'react';
import './TarjetaFicha.css';

function TarjetaFicha({ ficha, programa, instructor, jornada, estado, onAbrirModal }) {
const [asistio, setAsistio] = useState(estado === 'Activa');

  return (
    <div className="tarjeta-ficha">
      <div className="tarjeta-header">
        <span className="badge-ficha">{ficha}</span>

        {/* RENDERIZADO CONDICIONAL 1: Operador Ternario (? :) */}
        {/* Si asistio es true usa clase 'asistio' y texto ✅, si es false usa 'ausente' y ❌ */}

        <button
            onClick={() => setAsistio(!asistio)}
            className={`btn-asistencia ${asistio ? 'asistio' : 'ausente'}`}
        >
        {asistio ? '✅ Asistencia: Marcada' : '❌ Asistencia: Ausente'}
        </button>
      </div>

      <h4 className="tarjeta-titulo">{programa}</h4>
      <p className="tarjeta-instructor">Instructor: {instructor}</p>

      {/* RENDERIZADO CONDICIONAL 2: Operador Cortocircuito (&&) */}
      {/* Si 'onAbrirModal' es una función válida (existente), renderiza este div completo */}
      {onAbrirModal && (
        <div className="tarjeta-acciones">
          <button onClick={onAbrirModal} className="btn-modal-trigger">
            💬 Ver Novedades (Modal)
          </button>
        </div>
      )}

      <div className="tarjeta-footer">
        <span className="jornada-text">Jornada: {jornada}</span>
        <span className="bloque-text">{estado}</span>
      </div>
    </div>
  );
}
export default TarjetaFicha;