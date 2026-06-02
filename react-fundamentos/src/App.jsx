import NumeroInfo from './components/NumeroInfo.jsx'
import StatusUsuario from './components/StatusUsuario.jsx'
import ClassificacaoNota from './components/ClassificacaoNota.jsx'
import Produto from './components/Produto.jsx'
import PainelResumo from './components/PainelResumo.jsx'

function App() {
  return (
    <div className="app">
      <h1>React Fundamentos</h1>

      <div className="secao">
        <h2>Exercício 1 – Par, Ímpar ou Zero</h2>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          <NumeroInfo numero={0} />
          <NumeroInfo numero={4} />
          <NumeroInfo numero={7} />
        </div>
      </div>

      <div className="secao">
        <h2>Exercício 2 – Status de Usuário</h2>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          <StatusUsuario nome="João" ativo={true} />
          <StatusUsuario nome="Maria" ativo={false} />
        </div>
      </div>

      <div className="secao">
        <h2>Exercício 3 – Classificação de Nota</h2>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          <ClassificacaoNota nota={9.5} />
          <ClassificacaoNota nota={8} />
          <ClassificacaoNota nota={6} />
          <ClassificacaoNota nota={4} />
        </div>
      </div>

      <div className="secao">
        <h2>Exercício 4 – Produto em Estoque</h2>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Produto nome="Teclado" quantidade={10} />
          <Produto nome="Mouse" quantidade={0} />
        </div>
      </div>

      <div className="secao">
        <h2>Exercício 5 – Painel Resumo</h2>
        <PainelResumo />
      </div>
    </div>
  )
}

export default App