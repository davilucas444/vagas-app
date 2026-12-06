import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Vagas from './pages/Vagas'
import VagaDetalhe from './pages/VagaDetalhe'
import MinhasCandidaturas from './pages/MinhasCandidaturas'
import Perfil from './pages/Perfil'
import AdminEmpresas from './pages/admin/AdminEmpresas'
import AdminVagas from './pages/admin/AdminVagas'
import AdminCandidaturas from './pages/admin/AdminCandidaturas'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/vagas" element={<Vagas />} />
          <Route path="/vagas/:id" element={<VagaDetalhe />} />
          <Route path="/minhas-candidaturas" element={<MinhasCandidaturas />} />
          <Route path="/perfil" element={<Perfil />} />

          <Route element={<AdminRoute />}>
            <Route path="/admin/empresas" element={<AdminEmpresas />} />
            <Route path="/admin/vagas" element={<AdminVagas />} />
            <Route path="/admin/candidaturas" element={<AdminCandidaturas />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/vagas" replace />} />
    </Routes>
  )
}
