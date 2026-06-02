import { useState, useEffect } from 'react'
import './App.css'

const API = 'http://localhost:3001/produtos'

function App() {
  const [produtos, setProdutos] = useState([])
  const [form, setForm] = useState({ nome: '', preco: '', categoria: '' })

  const listarProdutos = async () => {
    try {
      const res = await fetch(API)
      const data = await res.json()
      setProdutos(data)
    } catch (err) {
      console.error('Erro ao listar:', err)
    }
  }

  useEffect(() => {
    listarProdutos()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.nome || !form.preco || !form.categoria) {
      alert('Preencha todos os campos!')
      return
    }

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: form.nome,
          preco: parseFloat(form.preco),
          categoria: form.categoria,
        }),
      })
      const novoProduto = await res.json()
      setProdutos([...produtos, novoProduto])
      setForm({ nome: '', preco: '', categoria: '' })
    } catch (err) {
      console.error('Erro ao cadastrar:', err)
    }
  }

  return (
    <div className="app">
      <h1>Cadastro de Produtos</h1>

      <div className="card">
        <h2>Novo Produto</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="nome"
            placeholder="Nome do produto"
            value={form.nome}
            onChange={handleChange}
          />
          <input
            name="preco"
            type="number"
            step="0.01"
            placeholder="Preço"
            value={form.preco}
            onChange={handleChange}
          />
          <input
            name="categoria"
            placeholder="Categoria"
            value={form.categoria}
            onChange={handleChange}
          />
          <button type="submit">Cadastrar</button>
        </form>
      </div>

      <div className="card">
        <h2>Produtos Cadastrados ({produtos.length})</h2>
        {produtos.length === 0 ? (
          <p className="vazio">Nenhum produto encontrado.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Preço</th>
                <th>Categoria</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nome}</td>
                  <td>R$ {p.preco.toFixed(2)}</td>
                  <td>{p.categoria}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default App