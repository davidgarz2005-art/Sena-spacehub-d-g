import React from 'react';
import SenaHeader from '../../components/SenaHeader/SenaHeader';
import '../MainLayout/MainLayout.css'

// Tipamos la prop especial children con React.ReactNode
export interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="layout-wrapper">
      <SenaHeader 
        tituloPortal="Portal ADSO" 
        centroFormacion="Centro de Gestión de Mercados, Logística y TI" 
      />

      <main className="main-content-container">
        {children}
      </main>

      <footer className="footer-layout">
        <p>SENA • Centro de Gestión de Mercados, Logística y TI © 2026</p>
      </footer>
    </div>
  );
}