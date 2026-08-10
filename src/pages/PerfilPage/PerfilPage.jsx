import { useState } from 'react';
import './PerfilPage.css';

function PerfilPage() {

  const [mostrarFoto, setMostrarFoto] = useState(true);

  return (
    <div className="perfil-container">
      <div className="perfil-card">

        <div className="perfil-header">
          <div className="perfil-header-brand">
            <span className="perfil-badge-sena">SENA</span>
            <span className="perfil-ficha">Ficha #3407169</span>
          </div>
          <span className="perfil-estado">● Activo</span>
        </div>

        <div className="perfil-body">
          {mostrarFoto && (
            <div className="perfil-foto-container">
              <img
                src="https://play-lh.googleusercontent.com/FRhz4yLO6oRjrxTJ7gBmHfNvTWgnslugnMeE4mm0yj2SdlaeoRUXC86xU1J5XKCzZMfDot-d9Lu9uW38ZCfWjw"
                alt="Foto Perfil Aprendiz"
                className="perfil-foto"
              />
            </div>
          )}

          <div>
            <h5 className="perfil-nombre">David Garzón </h5>
            <p className="perfil-programa">Aprendiz ADSO • Nivel Tecnólogo</p>
            <p className="perfil-centro">Analisis y Desarrollo de Software</p>
          </div>

          <div className="perfil-datos">
            <div className="perfil-dato-fila">
              <span className="perfil-dato-label">Documento:</span>
              <span className="perfil-dato-valor">TI 1028866541</span>
            </div>
            <div className="perfil-dato-fila">
              <span className="perfil-dato-label">Correo:</span>
              <span className="perfil-dato-valor">gdavidva@sena.edu.co</span>
            </div>
          </div>
          <button
            onClick={() => setMostrarFoto(!mostrarFoto)}
            className="perfil-btn-toggle"
          >
            <span>{mostrarFoto ? '👁️' : '🧑‍💻'}</span>
            <span>{mostrarFoto ? 'Ocultar Foto de Perfil' : 'Mostrar Foto de Perfil'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default PerfilPage;
