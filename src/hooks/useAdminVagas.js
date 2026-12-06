import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'

// Admin vê TODAS as vagas (abertas e encerradas)
export function useTodasVagas() {
  return useQuery({
    queryKey: ['vagas', 'todas'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vagas')
        .select('*, empresas(nome)')
        .order('id_vaga', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function useSalvarVaga() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id_vaga, ...campos }) => {
      const consulta = id_vaga
        ? supabase.from('vagas').update(campos).eq('id_vaga', id_vaga)
        : supabase.from('vagas').insert(campos)
      const { error } = await consulta
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vagas'] }),
  })
}

export function useExcluirVaga() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase.from('vagas').delete().eq('id_vaga', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vagas'] })
      queryClient.invalidateQueries({ queryKey: ['candidaturas'] })
    },
  })
}
