import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'

export function useEmpresas() {
  return useQuery({
    queryKey: ['empresas'],
    queryFn: async () => {
      const { data, error } = await supabase.from('empresas').select('*').order('id_empresa')
      if (error) throw error
      return data
    },
  })
}

// Cria (sem id) ou atualiza (com id) uma empresa
export function useSalvarEmpresa() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id_empresa, ...campos }) => {
      const consulta = id_empresa
        ? supabase.from('empresas').update(campos).eq('id_empresa', id_empresa)
        : supabase.from('empresas').insert(campos)
      const { error } = await consulta
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['empresas'] })
      queryClient.invalidateQueries({ queryKey: ['vagas'] })
    },
  })
}

export function useExcluirEmpresa() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase.from('empresas').delete().eq('id_empresa', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['empresas'] })
      queryClient.invalidateQueries({ queryKey: ['vagas'] })
      queryClient.invalidateQueries({ queryKey: ['candidaturas'] })
    },
  })
}
