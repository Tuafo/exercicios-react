import './StatusUsuario.css'

const StatusUsuario = ({ nome, ativo }) => {
  return (
    <div className={`status-usuario ${ativo ? 'ativo' : 'inativo'}`}>
      {ativo ? `Usuário ativo: ${nome}` : 'Usuário inativo'}
    </div>
  )
}

export default StatusUsuario