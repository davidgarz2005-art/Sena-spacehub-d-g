import { useState } from 'react';
import '../TarjetaFicha/TarjetaFicha.css'


// Contrato de Props con callback opcional para el modal
export interface TarjetaFichaProps {
  numeroFicha: string;
  programa: string;
  jornada: string;
  onAbrirModal?: () => void; // Callback tipada (sin retorno)
}

export default function TarjetaFicha({ numeroFicha, programa, jornada, onAbrirModal }: TarjetaFichaProps) {
  const [asistio, setAsistio] = useState<boolean>(false);

  return (
   <div className="tarjeta-ficha">
      <div className="tarjeta-header">
        <span className="badge-ficha">{numeroFicha}</span>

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
      {/* RENDERIZADO CONDICIONAL 2: Operador Cortocircuito (&&) */}
      {/* Si 'onAbrirModal' es una función válida (existente), renderiza este div completo */}
      {onAbrirModal && (
        <div className="tarjeta-acciones">
          <button onClick={onAbrirModal} className="badge-novedad">
            💬 Ver Novedades (Modal)
          </button>
        </div>
      )}

      <div className="tarjeta-footer">
        <span className="jornada-text">Jornada: {jornada}</span>
      </div>
    </div>
  );
}