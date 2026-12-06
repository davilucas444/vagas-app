import { useState } from 'react'
import { useEmpresas } from '../../hooks/useEmpresas'
import { useTodasVagas, useSalvarVaga, useExcluirVaga } from '../../hooks/useAdminVagas'
import { moeda } from '../../utils/formatar'
import Loading from '../../components/Loading'
import ErroMsg from '../../components/ErroMsg'

const vazio = { id_empresa: '', titulo: '', descricao: '', localizacao: '', salario: '', status: 'aberta' }

export default function AdminVagas() {
  const { data: vagas, isLoading, error } = useTodasVagas()
  const { data: empresas } = useEmpresas()
  const salvar = useSalvarVaga()
  const excluir = useExcluirVaga()
  const [form, setForm] = useState(vazio)
  const [editandoId, setEditandoId] = useState(null)

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function enviar(e) {
    e.preventDefault()
    const campos = {
      id_empresa: Number(form.id_empresa),
      titulo: form.titulo,
      descricao: form.descricao,
      localizacao: form.localizacao,
      salario: form.salario === '' ? null : Number(form.salario),
      status: form.status,
      id_vaga: editandoId,
    }
    salvar.mutate(campos, { onSuccess: () => { setForm(vazio); setEditandoId(null) } })
  }

  function editar(v) {
    setEditandoId(v.id_vaga)
    setForm({
      id_empresa: String(v.id_empresa),
      titulo: v.titulo,
      descricao: v.descricao ?? '',
      localizacao: v.localizacao ?? '',
      salario: v.salario ?? '',
      status: v.status,
    })
  }

  function remover(v) {
    if (window.confirm(`Excluir a vaga "${v.titulo}"? As candidaturas dela também serão apagadas.`)) {
      excluir.mutate(v.id_vaga)
    }
  }

  if (isLoading) return <Loading texto="Carregando vagas..." />
  if (error) return <ErroMsg mensagem={error.message} />

  return (
    <section>
      <h1>Vagas (admin)</h1>

      <form className="form-box" onSubmit={enviar}>
        <h3>{editandoId ? 'Editar vaga' : 'Nova vaga'}</h3>
        <div className="form-grid">
          <select name="id_empresa" value={form.id_empresa} onChange={alterar} required>
            <option value="">Selecione a empresa</option>
            {empresas?.map((e) => (
              <option key={e.id_empresa} value={e.id_empresa}>{e.nome}</option>
            ))}
          </select>
          <input name="titulo" placeholder="Título da vaga" value={form.titulo} onChange={alterar} required />
          <input name="localizacao" placeholder="Localização" value={form.localizacao} onChange={alterar} />
          <input name="salario" type="number" step="0.01" min="0" placeholder="Salário (R$)" value={form.salario} onChange={alterar} />
          <select name="status" value={form.status} onChange={alterar}>
            <option value="aberta">Aberta</option>
            <option value="encerrada">Encerrada</option>
          </select>
        </div>
        <textarea name="descricao" rows={3} placeholder="Descrição" value={form.descricao} onChange={alterar} />
        {salvar.error && <p className="erro">{salvar.error.message}</p>}
        {salvar.isSuccess && <p className="sucesso">Salvo com sucesso!</p>}
        <div className="acoes">
          <button disabled={salvar.isPending}>{salvar.isPending ? 'Salvando...' : 'Salvar'}</button>
          {editandoId && (
            <button type="button" className="sec" onClick={() => { setForm(vazio); setEditandoId(null) }}>
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      {excluir.error && <p className="erro">{excluir.error.message}</p>}
      <div className="tabela-wrap">
        <table className="tabela">
          <thead>
            <tr><th>Título</th><th>Empresa</th><th>Local</th><th>Salário</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {vagas.map((v) => (
              <tr key={v.id_vaga}>
                <td>{v.titulo}</td>
                <td>{v.empresas?.nome}</td>
                <td>{v.localizacao}</td>
                <td>{moeda(v.salario)}</td>
                <td>{v.status}</td>
                <td className="acoes">
                  <button className="sec" onClick={() => editar(v)}>Editar</button>
                  <button className="perigo" onClick={() => remover(v)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
