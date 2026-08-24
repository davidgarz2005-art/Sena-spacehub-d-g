import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Usuario {
  nombre: string;
  correo: string;
  rol: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  estaAutenticado: boolean;
  iniciarSesion: (correo: string, rol?: string, nombre?: string) => void;
  cerrarSesion: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

/**
 * Cuentas de ejemplo para probar el flujo de login rápido
 * (equivalente a los "botones de guardado de usuarios" del wireframe).
 */
export const CUENTAS_GUARDADAS: Usuario[] = [
  {
    nombre: 'David Garzón',
    correo: 'Davidgarz@sena.edu.co',
    rol: 'Aprendiz',
  },
  {
    nombre: 'Ing. Jennifer Fajardo',
    correo: 'jfajardo@sena.edu.co',
    rol: 'Operario/Admin',
  },
];

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  const iniciarSesion = (correo: string, rol?: string, nombre?: string) => {
    setUsuario({
      nombre: nombre || correo.split('@')[0],
      correo,
      rol: rol || 'Aprendiz',
    });
  };

  const cerrarSesion = () => setUsuario(null);

  const value: AuthContextType = {
    usuario,
    estaAutenticado: !!usuario,
    iniciarSesion,
    cerrarSesion,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de un <AuthProvider>');
  }
  return ctx;
}
