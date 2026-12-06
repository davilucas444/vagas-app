import { useState } from 'react'
import { useEmpresas, useSalvarEmpresa, useExcluirEmpresa } from '../../hooks/useEmpresas'
import Loading from '../../components/Loading'
import ErroMsg from '../../components/ErroMsg'

const vazio = { nome: '', documento: '', email: '', telefone: '', ativo: true }

export default function AdminEmpresas() {
  const { data: empresas, isLoading, error } = useEmpresas()
  const salvar = useSalvarEmpresa()
  const excluir = useExcluirEmpresa()
  const [form, setForm] = useState(vazio)
  const [editandoId, setEditandoId] = useState(null)

  function alterar(e) {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  function enviar(e) {
    e.preventDefault()
    salvar.mutate(
      { ...form, id_empresa: editandoId },
      { onSuccess: () => { setForm(vazio); setEditandoId(null) } }
    )
  }

  function editar(emp) {
    setEditandoId(emp.id_empresa)
    setForm({
      nome: emp.nome,
      documento: emp.documento ?? '',
      email: emp.email ?? '',
      telefone: emp.telefone ?? '',
      ativo: emp.ativo,
    })
  }

  function remover(emp) {
    if (window.confirm(`Excluir "${emp.nome}"? As vagas e candidaturas dela também serão apagadas.`)) {
      excluir.mutate(emp.id_empresa)
    }
  }

  if (isLoading) return <Loading texto="Carregando empresas..." />
  if (error) return <ErroMsg mensagem={error.message} />

  return (
    <section>
      <h1>Empresas</h1>

      <form className="form-box" onSubmit={enviar}>
        <h3>{editandoId ? 'Editar empresa' : 'Nova empresa'}</h3>
        <div className="form-grid">
          <input name="nome" placeholder="Nome" value={form.nome} onChange={alterar} required />
          <input name="documento" placeholder="CNPJ" value={form.documento} onChange={alterar} />
          <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={alterar} />
          <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={alterar} />
        </div>
        <label className="check">
          <input name="ativo" type="checkbox" checked={form.ativo} onChange={alterar} /> Empresa ativa
        </label>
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
            <tr><th>Nome</th><th>CNPJ</th><th>E-mail</th><th>Telefone</th><th>Ativa</th><th></th></tr>
          </thead>
          <tbody>
            {empresas.map((emp) => (
              <tr key={emp.id_empresa}>
                <td>{emp.nome}</td>
                <td>{emp.documento}</td>
                <td>{emp.email}</td>
                <td>{emp.telefone}</td>
                <td>{emp.ativo ? 'Sim' : 'Não'}</td>
                <td className="acoes">
                  <button className="sec" onClick={() => editar(emp)}>Editar</button>
                  <button className="perigo" onClick={() => remover(emp)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
