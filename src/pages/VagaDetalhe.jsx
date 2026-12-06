import { Link, useParams } from 'react-router-dom'
import { useVaga } from '../hooks/useVagas'
import { useMinhasCandidaturas, useCandidatar } from '../hooks/useCandidaturas'
import { moeda } from '../utils/formatar'
import Loading from '../components/Loading'
import ErroMsg from '../components/ErroMsg'

export default function VagaDetalhe() {
  const { id } = useParams()
  const { data: vaga, isLoading, error } = useVaga(id)
  const { data: candidaturas } = useMinhasCandidaturas()
  const candidatar = useCandidatar()

  if (isLoading) return <Loading texto="Carregando vaga..." />
  if (error) return <ErroMsg mensagem={error.message} />

  const jaCandidatou = candidaturas?.some((c) => c.id_vaga === vaga.id_vaga)

  return (
    <section className="detalhe">
      <Link to="/vagas">← Voltar</Link>
      <h1>{vaga.titulo}</h1>
      <p className="empresa">{vaga.empresas?.nome}</p>
      <p>📍 {vaga.localizacao || 'Local não informado'}</p>
      <p>💰 {moeda(vaga.salario)}</p>
      <h3>Descrição</h3>
      <p>{vaga.descricao || 'Sem descrição.'}</p>
      <h3>Contato da empresa</h3>
      <p>{vaga.empresas?.email} · {vaga.empresas?.telefone}</p>

      {candidatar.isSuccess && <p className="sucesso">Candidatura enviada com sucesso!</p>}
      {candidatar.error && <p className="erro">{candidatar.error.message}</p>}

      <button
        disabled={jaCandidatou || candidatar.isPending}
        onClick={() => candidatar.mutate(vaga.id_vaga)}
      >
        {jaCandidatou ? 'Você já se candidatou' : candidatar.isPending ? 'Enviando...' : 'Candidatar-se'}
      </button>
    </section>
  )
}
