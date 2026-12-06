import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useExperiencias, useAdicionarExperiencia, useExcluirExperiencia } from '../hooks/useExperiencias'
import { dataBR } from '../utils/formatar'
import Loading from '../components/Loading'
import ErroMsg from '../components/ErroMsg'

const vazio = { empresa: '', cargo: '', data_inicio: '', data_fim: '', descricao: '' }

export default function Perfil() {
  const { perfil, user } = useAuth()
  const { data: experiencias, isLoading, error } = useExperiencias()
  const adicionar = useAdicionarExperiencia()
  const excluir = useExcluirExperiencia()
  const [form, setForm] = useState(vazio)

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function enviar(e) {
    e.preventDefault()
    adicionar.mutate(
      { ...form, data_inicio: form.data_inicio || null, data_fim: form.data_fim || null },
      { onSuccess: () => setForm(vazio) }
    )
  }

  return (
    <section>
      <h1>Meu perfil</h1>
      <div className="form-box">
        <p><strong>Nome:</strong> {perfil?.nome}</p>
        <p><strong>E-mail:</strong> {user?.email}</p>
        <p><strong>Tipo de conta:</strong> {perfil?.perfil}</p>
      </div>

      <h2>Experiências profissionais</h2>
      <form className="form-box" onSubmit={enviar}>
        <div className="form-grid">
          <input name="empresa" placeholder="Empresa" value={form.empresa} onChange={alterar} required />
          <input name="cargo" placeholder="Cargo" value={form.cargo} onChange={alterar} required />
          <label>Início <input name="data_inicio" type="date" value={form.data_inicio} onChange={alterar} required /></label>
          <label>Fim <input name="data_fim" type="date" value={form.data_fim} onChange={alterar} /></label>
        </div>
        <textarea name="descricao" rows={2} placeholder="O que você fazia?" value={form.descricao} onChange={alterar} />
        {adicionar.error && <p className="erro">{adicionar.error.message}</p>}
        {adicionar.isSuccess && <p className="sucesso">Experiência adicionada!</p>}
        <button disabled={adicionar.isPending}>{adicionar.isPending ? 'Salvando...' : 'Adicionar experiência'}</button>
      </form>

      {isLoading && <Loading />}
      {error && <ErroMsg mensagem={error.message} />}
      {excluir.error && <p className="erro">{excluir.error.message}</p>}
      {experiencias?.length === 0 && <p>Nenhuma experiência cadastrada.</p>}
      <ul className="lista">
        {experiencias?.map((x) => (
          <li key={x.id_experiencia} className="item">
            <div>
              <strong>{x.cargo}</strong> · {x.empresa}
              <p>{x.data_inicio && dataBR(x.data_inicio + 'T00:00:00')} — {x.data_fim ? dataBR(x.data_fim + 'T00:00:00') : 'atual'}</p>
              {x.descricao && <p>{x.descricao}</p>}
            </div>
            <button className="perigo" disabled={excluir.isPending} onClick={() => excluir.mutate(x.id_experiencia)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
