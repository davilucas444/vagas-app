import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

// Candidaturas do usuário logado (a regra RLS já garante que ele só vê as dele)
export function useMinhasCandidaturas() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['candidaturas', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('candidaturas')
        .select('*, vagas(id_vaga, titulo, empresas(nome))')
        .eq('user_id', user.id)
        .order('data_candidatura', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function useCandidatar() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (idVaga) => {
      const { error } = await supabase
        .from('candidaturas')
        .insert({ id_vaga: idVaga, user_id: user.id })
      if (error) {
        // 23505 = violação da regra unique (já se candidatou a essa vaga)
        if (error.code === '23505') throw new Error('Você já se candidatou a esta vaga.')
        throw error
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['candidaturas'] }),
  })
}

export function useCancelarCandidatura() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (idCandidatura) => {
      const { error } = await supabase
        .from('candidaturas')
        .delete()
        .eq('id_candidatura', idCandidatura)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['candidaturas'] }),
  })
}
