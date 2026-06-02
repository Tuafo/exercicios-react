import './Produto.css'

const Produto = ({ nome, quantidade }) => {
  return (
    <div className={`produto ${quantidade > 0 ? 'em-estoque' : 'esgotado'}`}>
      <strong>{nome}</strong>
      {quantidade > 0 && <span className="qtd">({quantidade} un.)</span>}
      <span className="status">
        {quantidade > 0 ? 'Em estoque' : 'Produto esgotado'}
      </span>
    </div>
  )
}

export default Produto