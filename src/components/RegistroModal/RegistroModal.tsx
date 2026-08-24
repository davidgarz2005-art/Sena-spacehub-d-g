import { useState } from 'react';
import type { FormEvent } from 'react';
import { useAuth } from '../../context/AuthContext';
import './RegistroModal.css';

const ROLES = ['Aprendiz', 'Operario/Admin'];

interface RegistroModalProps {
  onClose: () => void;
  onIrALogin: () => void;
}

function RegistroModal({ onClose, onIrALogin }: RegistroModalProps) {
  const { iniciarSesion } = useAuth();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [rol, setRol] = useState('Aprendiz');
  const [error, setError] = useState('');

  const handleCrearUsuario = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre || !correo || !contrasena) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (!correo.endsWith('.edu.co')) {
      setError('Usa tu correo institucional (@...edu.co).');
      return;
    }

    // Encadena el guardado: crea el usuario y de una vez inicia su sesión.
    iniciarSesion(correo, rol, nombre);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="registro-modal" onClick={(e) => e.stopPropagation()}>
        <div className="registro-modal__header">
          <span className="registro-modal__badge">📝 Registro de Usuarios (SENA SpaceHub)</span>
        </div>

        <form className="registro-modal__form" onSubmit={handleCrearUsuario}>
          <label className="registro-field">
            <span>Nombre Completo</span>
            <input
              type="text"
              placeholder="Damaris"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

          <label className="registro-field">
            <span>Correo Institucional</span>
            <input
              type="email"
              placeholder="damaris@misena.edu.co"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </label>

          <label className="registro-field">
            <span>Contraseña</span>
            <input
              type="password"
              placeholder="••••••••"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
            />
          </label>

          <label className="registro-field">
            <span>Rol</span>
            <div className="registro-rol-group">
              {ROLES.map((r) => (
                <button
                  type="button"
                  key={r}
                  className={`registro-rol-btn ${rol === r ? 'activo' : ''}`}
                  onClick={() => setRol(r)}
                >
                  {r === 'Aprendiz' ? '🎓 Aprendiz' : '⚙️ Admin'}
                </button>
              ))}
            </div>
          </label>

          {error && <p className="registro-modal__error">{error}</p>}

          <div className="registro-modal__acciones">
            <button type="button" className="btn-cancelar" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-crear">
              Crear Usuario
            </button>
          </div>
        </form>

        <p className="registro-modal__footer">
          ¿Ya tienes cuenta?{' '}
          <button type="button" className="link-btn" onClick={onIrALogin}>
            Inicia sesión aquí
          </button>
        </p>
      </div>
    </div>
  );
}

export default RegistroModal;
