import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute() {
  const { isAdmin, loading, perfil } = useAuth()
  if (loading || !perfil) return <p>Carregando...</p>
  return isAdmin ? <Outlet /> : <Navigate to="/vagas" replace />
}
