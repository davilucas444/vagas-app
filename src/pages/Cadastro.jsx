import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Cadastro() {
  const { cadastrar } = useAuth()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    const { error } = await cadastrar(nome, email, senha)
    setEnviando(false)
    if (error) return setErro(error.message)
    navigate('/vagas')
  }

  return (
    <form className="card" onSubmit={enviar}>
      <h1>Criar conta</h1>
      <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
      <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Senha (mín. 6)" minLength={6} value={senha} onChange={(e) => setSenha(e.target.value)} required />
      {erro && <p className="erro">{erro}</p>}
      <button disabled={enviando}>{enviando ? 'Criando...' : 'Cadastrar'}</button>
      <p>Já tem conta? <Link to="/login">Entrar</Link></p>
    </form>
  )
}
