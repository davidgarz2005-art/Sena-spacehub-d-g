import { useState } from 'react'
import './App.css'
import MainLayout from './layouts/MainLayout/MainLayout'
import PerfilPage from './pages/PerfilPage/PerfilPage'
import DashboardPage from './pages/DashboardPage/DashboardPage'

function App() {


  return (
    <>
      <MainLayout>
        <PerfilPage></PerfilPage>
      </MainLayout>
    </>
  )
}

export default App
