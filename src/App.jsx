import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import PacientesPage from './pages/PacientesPage';
import AlertasPage from './pages/AlertasPage';
import ConfiguracionPage from './pages/ConfiguracionPage';
import ReportesPage from './pages/ReportesPage';

export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-56 min-h-screen overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/pacientes" replace />} />
          <Route path="/pacientes" element={<PacientesPage />} />
          <Route path="/alertas" element={<AlertasPage />} />
          <Route path="/configuracion" element={<ConfiguracionPage />} />
          <Route path="/reportes" element={<ReportesPage />} />
        </Routes>
      </main>
    </div>
  );
}
