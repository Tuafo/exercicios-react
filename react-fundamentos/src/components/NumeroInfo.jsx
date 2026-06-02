import './NumeroInfo.css'

const NumeroInfo = ({ numero }) => {
  const classificacao =
    numero === 0
      ? { texto: 'Zero', classe: 'zero' }
      : numero % 2 === 0
      ? { texto: 'Par', classe: 'par' }
      : { texto: 'Ímpar', classe: 'impar' }

  return (
    <div className={`numero-info ${classificacao.classe}`}>
      <strong>{numero}</strong> → {classificacao.texto}
    </div>
  )
}

export default NumeroInfo