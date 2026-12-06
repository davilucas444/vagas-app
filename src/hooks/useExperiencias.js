import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

export function useExperiencias() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['experiencias', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('experiencias')
        .select('*')
        .eq('user_id', user.id)
        .order('data_inicio', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function useAdicionarExperiencia() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (campos) => {
      const { error } = await supabase.from('experiencias').insert({ ...campos, user_id: user.id })
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['experiencias'] }),
  })
}

export function useExcluirExperiencia() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase.from('experiencias').delete().eq('id_experiencia', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['experiencias'] }),
  })
}
