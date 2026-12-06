import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'

// Lista as vagas abertas, trazendo o nome da empresa junto
export function useVagas() {
  return useQuery({
    queryKey: ['vagas'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vagas')
        .select('*, empresas(nome)')
        .eq('status', 'aberta')
        .order('id_vaga', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

// Busca uma vaga pelo id
export function useVaga(id) {
  return useQuery({
    queryKey: ['vaga', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vagas')
        .select('*, empresas(nome, email, telefone)')
        .eq('id_vaga', id)
        .single()
      if (error) throw error
      return data
    },
  })
}
