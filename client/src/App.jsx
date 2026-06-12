import { Navigate, Route, Routes } from 'react-router-dom';

import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import ClientDetail from './pages/ClientDetail';
import ClientForm from './pages/ClientForm';
import ConsultationForm from './pages/ConsultationForm';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="clients" element={<Clients />} />
        <Route path="clients/new" element={<ClientForm mode="create" />} />
        <Route path="clients/:id" element={<ClientDetail />} />
        <Route path="clients/:id/edit" element={<ClientForm mode="edit" />} />
        <Route path="consultations/new" element={<ConsultationForm mode="create" />} />
        <Route path="consultations/:id/edit" element={<ConsultationForm mode="edit" />} />
        <Route path="dashboard" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}