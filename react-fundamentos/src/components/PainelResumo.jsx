import NumeroInfo from './NumeroInfo.jsx'
import StatusUsuario from './StatusUsuario.jsx'
import ClassificacaoNota from './ClassificacaoNota.jsx'
import Produto from './Produto.jsx'
import './PainelResumo.css'

const PainelResumo = () => {
  return (
    <div className="painel-resumo">
      <div className="painel-grid">
        <div className="painel-item">
          <h3>Números</h3>
          <NumeroInfo numero={10} />
          <NumeroInfo numero={7} />
        </div>
        <div className="painel-item">
          <h3>Usuários</h3>
          <StatusUsuario nome="Ana" ativo={true} />
          <StatusUsuario nome="Pedro" ativo={false} />
        </div>
        <div className="painel-item">
          <h3>Notas</h3>
          <ClassificacaoNota nota={9.2} />
          <ClassificacaoNota nota={5.5} />
        </div>
        <div className="painel-item">
          <h3>Produtos</h3>
          <Produto nome="Monitor" quantidade={5} />
          <Produto nome="Teclado" quantidade={0} />
        </div>
      </div>
    </div>
  )
}

export default PainelResumo