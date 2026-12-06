import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'

// Todas as candidaturas, com nome do candidato e da vaga (a regra RLS libera para admin)
export function useTodasCandidaturas() {
  return useQuery({
    queryKey: ['candidaturas', 'todas'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('candidaturas')
        .select('*, perfis(nome), vagas(titulo, empresas(nome))')
        .order('data_candidatura', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function useAtualizarStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status }) => {
      const { error } = await supabase
        .from('candidaturas')
        .update({ status })
        .eq('id_candidatura', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['candidaturas'] }),
  })
}
