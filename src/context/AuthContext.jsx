import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const [loading, setLoading] = useState(true)

  async function carregarPerfil(u) {
    if (!u) return setPerfil(null)
    const { data } = await supabase.from('perfis').select('*').eq('user_id', u.id).single()
    setPerfil(data)
  }

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user ?? null
      setUser(u)
      await carregarPerfil(u)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_evento, session) => {
      const u = session?.user ?? null
      setUser(u)
      setTimeout(() => carregarPerfil(u), 0)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const login = (email, password) => supabase.auth.signInWithPassword({ email, password })
  const cadastrar = (nome, email, password) =>
    supabase.auth.signUp({ email, password, options: { data: { nome } } })
  const sair = () => supabase.auth.signOut()

  const value = { user, perfil, isAdmin: perfil?.perfil === 'admin', loading, login, cadastrar, sair }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
