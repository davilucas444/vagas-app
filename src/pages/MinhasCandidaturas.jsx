import { Link } from 'react-router-dom'
import { useMinhasCandidaturas, useCancelarCandidatura } from '../hooks/useCandidaturas'
import { dataBR } from '../utils/formatar'
import Loading from '../components/Loading'
import ErroMsg from '../components/ErroMsg'

export default function MinhasCandidaturas() {
  const { data: candidaturas, isLoading, error } = useMinhasCandidaturas()
  const cancelar = useCancelarCandidatura()

  if (isLoading) return <Loading texto="Carregando candidaturas..." />
  if (error) return <ErroMsg mensagem={error.message} />

  return (
    <section>
      <h1>Minhas candidaturas</h1>
      {cancelar.error && <p className="erro">{cancelar.error.message}</p>}
      {candidaturas.length === 0 ? (
        <p>Você ainda não se candidatou a nenhuma vaga. <Link to="/vagas">Ver vagas</Link></p>
      ) : (
        <ul className="lista">
          {candidaturas.map((c) => (
            <li key={c.id_candidatura} className="item">
              <div>
                <Link to={`/vagas/${c.vagas.id_vaga}`}><strong>{c.vagas.titulo}</strong></Link>
                <p>{c.vagas.empresas?.nome} · enviada em {dataBR(c.data_candidatura)}</p>
              </div>
              <div className="acoes">
                <span className={`status ${c.status}`}>{c.status.replace('_', ' ')}</span>
                <button
                  className="sec"
                  disabled={cancelar.isPending}
                  onClick={() => cancelar.mutate(c.id_candidatura)}
                >
                  Cancelar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
