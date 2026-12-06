import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { perfil, isAdmin, sair } = useAuth()

  return (
    <header className="navbar">
      <strong>Plataforma de Vagas</strong>
      <nav>
        <NavLink to="/vagas">Vagas</NavLink>
        <NavLink to="/minhas-candidaturas">Minhas candidaturas</NavLink>
        <NavLink to="/perfil">Perfil</NavLink>
        {isAdmin && (
          <>
            <span className="separador">|</span>
            <NavLink to="/admin/empresas">Empresas</NavLink>
            <NavLink to="/admin/vagas">Gerenciar vagas</NavLink>
            <NavLink to="/admin/candidaturas">Candidaturas</NavLink>
          </>
        )}
      </nav>
      <div className="user">
        <span>{perfil?.nome}</span>
        {isAdmin && <span className="badge">admin</span>}
        <button className="sec" onClick={sair}>Sair</button>
      </div>
    </header>
  )
}
