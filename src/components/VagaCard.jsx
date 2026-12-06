import { Link } from 'react-router-dom'
import { moeda } from '../utils/formatar'

// Props: vaga (objeto da vaga, com a empresa junto)
export default function VagaCard({ vaga }) {
  return (
    <article className="vaga-card">
      <h3>{vaga.titulo}</h3>
      <p className="empresa">{vaga.empresas?.nome}</p>
      <p>📍 {vaga.localizacao || 'Local não informado'}</p>
      <p>💰 {moeda(vaga.salario)}</p>
      <Link className="btn" to={`/vagas/${vaga.id_vaga}`}>Ver detalhes</Link>
    </article>
  )
}
