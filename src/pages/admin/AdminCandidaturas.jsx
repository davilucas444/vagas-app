import { useTodasCandidaturas, useAtualizarStatus } from '../../hooks/useAdminCandidaturas'
import { dataBR } from '../../utils/formatar'
import Loading from '../../components/Loading'
import ErroMsg from '../../components/ErroMsg'

const STATUS = ['enviada', 'em_analise', 'aprovada', 'recusada']

export default function AdminCandidaturas() {
  const { data: candidaturas, isLoading, error } = useTodasCandidaturas()
  const atualizar = useAtualizarStatus()

  if (isLoading) return <Loading texto="Carregando candidaturas..." />
  if (error) return <ErroMsg mensagem={error.message} />

  return (
    <section>
      <h1>Candidaturas recebidas</h1>
      {atualizar.error && <p className="erro">{atualizar.error.message}</p>}
      {candidaturas.length === 0 ? (
        <p>Nenhuma candidatura ainda.</p>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr><th>Candidato</th><th>Vaga</th><th>Empresa</th><th>Data</th><th>Status</th></tr>
            </thead>
            <tbody>
              {candidaturas.map((c) => (
                <tr key={c.id_candidatura}>
                  <td>{c.perfis?.nome}</td>
                  <td>{c.vagas?.titulo}</td>
                  <td>{c.vagas?.empresas?.nome}</td>
                  <td>{dataBR(c.data_candidatura)}</td>
                  <td>
                    <select
                      value={c.status}
                      disabled={atualizar.isPending}
                      onChange={(e) => atualizar.mutate({ id: c.id_candidatura, status: e.target.value })}
                    >
                      {STATUS.map((s) => (
                        <option key={s} value={s}>{s.replace('_', ' ')}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
