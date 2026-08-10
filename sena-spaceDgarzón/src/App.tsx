import MainLayout from './layouts/MainLayout/MainLayout';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import './App.css'

export default function App() {
  return (
    <MainLayout>
      <DashboardPage />
    </MainLayout>
  );
}