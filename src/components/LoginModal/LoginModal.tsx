import { useState } from 'react';
import type { FormEvent } from 'react';
import { useAuth, CUENTAS_GUARDADAS } from '../../context/AuthContext';
import type { Usuario } from '../../context/AuthContext';
import './LoginModal.css';

interface LoginModalProps {
  onClose: () => void;
  onIrARegistro: () => void;
}

function LoginModal({ onClose, onIrARegistro }: LoginModalProps) {
  const { iniciarSesion } = useAuth();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');

  const handleSeleccionarCuenta = (cuenta: Usuario) => {
    setCorreo(cuenta.correo);
    setContrasena('••••••');
  };

  const handleAutenticar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!correo || !contrasena) {
      setError('Ingresa tu correo institucional y tu contraseña.');
      return;
    }

    const cuenta = CUENTAS_GUARDADAS.find((c) => c.correo === correo);
    iniciarSesion(correo, cuenta?.rol, cuenta?.nombre);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="login-modal__header">
          <span className="login-modal__badge">🔐 Iniciar Sesión SENA SpaceHub</span>
        </div>

        <p className="login-modal__hint">Cuentas guardadas</p>
        <div className="login-modal__cuentas">
          {CUENTAS_GUARDADAS.map((cuenta) => (
            <button
              type="button"
              key={cuenta.correo}
              className="cuenta-guardada-btn"
              onClick={() => handleSeleccionarCuenta(cuenta)}
            >
              <span className="cuenta-guardada-btn__nombre">
                {cuenta.nombre.startsWith('Ing.') ? '⚙️' : '🎓'} {cuenta.nombre}
              </span>
              <span className="cuenta-guardada-btn__rol">
                {cuenta.rol} • {cuenta.correo}
              </span>
            </button>
          ))}
        </div>

        <form className="login-modal__form" onSubmit={handleAutenticar}>
          <label className="login-field">
            <span>Correo Institucional</span>
            <input
              type="email"
              placeholder="aprendiz@misena.edu.co"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </label>

          <label className="login-field">
            <span>Contraseña</span>
            <input
              type="password"
              placeholder="••••••••"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
            />
          </label>

          {error && <p className="login-modal__error">{error}</p>}

          <div className="login-modal__acciones">
            <button type="button" className="btn-cancelar" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-autenticar">
              Autenticar
            </button>
          </div>
        </form>

        <p className="login-modal__footer">
          ¿No tienes cuenta?{' '}
          <button type="button" className="link-btn" onClick={onIrARegistro}>
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginModal;
