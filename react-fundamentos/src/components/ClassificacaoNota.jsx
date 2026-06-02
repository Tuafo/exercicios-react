import './ClassificacaoNota.css'

const ClassificacaoNota = ({ nota }) => {
  const classificacao =
    nota >= 9
      ? { texto: 'Excelente', classe: 'excelente' }
      : nota >= 7
      ? { texto: 'Bom', classe: 'bom' }
      : nota >= 5
      ? { texto: 'Regular', classe: 'regular' }
      : { texto: 'Insuficiente', classe: 'insuficiente' }

  return (
    <div className={`classificacao-nota ${classificacao.classe}`}>
      <span className="nota">{nota}</span>
      <span className="rotulo">{classificacao.texto}</span>
    </div>
  )
}

export default ClassificacaoNota