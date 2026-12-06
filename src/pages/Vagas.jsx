import { useState } from 'react'
import { useVagas } from '../hooks/useVagas'
import VagaCard from '../components/VagaCard'
import Loading from '../components/Loading'
import ErroMsg from '../components/ErroMsg'

export default function Vagas() {
  const { data: vagas, isLoading, error } = useVagas()
  const [busca, setBusca] = useState('')

  if (isLoading) return <Loading texto="Carregando vagas..." />
  if (error) return <ErroMsg mensagem={error.message} />

  const filtradas = vagas.filter((v) =>
    `${v.titulo} ${v.localizacao ?? ''} ${v.empresas?.nome ?? ''}`
      .toLowerCase()
      .includes(busca.toLowerCase())
  )

  return (
    <section>
      <h1>Vagas abertas</h1>
      <input
        className="busca"
        placeholder="Buscar por título, empresa ou cidade..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      {filtradas.length === 0 ? (
        <p>Nenhuma vaga encontrada.</p>
      ) : (
        <div className="grid">
          {filtradas.map((vaga) => (
            <VagaCard key={vaga.id_vaga} vaga={vaga} />
          ))}
        </div>
      )}
    </section>
  )
}
