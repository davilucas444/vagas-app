import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Vagas from './pages/Vagas'
import VagaDetalhe from './pages/VagaDetalhe'
import MinhasCandidaturas from './pages/MinhasCandidaturas'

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
          {/* aqui entram: /perfil */}

          <Route element={<AdminRoute />}>
            {/* aqui entram: /admin/empresas, /admin/vagas, /admin/candidaturas */}
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/vagas" replace />} />
    </Routes>
  )
}
