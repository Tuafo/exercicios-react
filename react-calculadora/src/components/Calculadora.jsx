import { useState, useEffect } from 'react'
import '../Calculadora.css'

const Calculadora = () => {
  const [form, setForm] = useState({ valor1: 0, valor2: 0 })
  const [resultado, setResultado] = useState(0)
  const [operacao, setOperacao] = useState('+')

  const calcular = (op) => {
    const v1 = parseFloat(form.valor1)
    const v2 = parseFloat(form.valor2)
    setOperacao(op)

    switch (op) {
      case '+': setResultado(v1 + v2); break
      case '-': setResultado(v1 - v2); break
      case '*': setResultado(v1 * v2); break
      case '/': setResultado(v2 !== 0 ? v1 / v2 : 'Erro: divisão por zero'); break
      case '%': setResultado(v1 % v2); break
      default: setResultado(0)
    }
  }

  useEffect(() => {
    calcular('+')
  }, [])

  return (
    <div className="calculadora">
      <div className="campos">
        <input
          type="number"
          value={form.valor1}
          onChange={(e) => setForm({ ...form, valor1: e.target.value })}
          placeholder="Primeiro valor"
        />
        <input
          type="number"
          value={form.valor2}
          onChange={(e) => setForm({ ...form, valor2: e.target.value })}
          placeholder="Segundo valor"
        />
      </div>

      <div className="botoes">
        <button className="btn-soma"     onClick={() => calcular('+')}>+</button>
        <button className="btn-subtracao" onClick={() => calcular('-')}>−</button>
        <button className="btn-multi"     onClick={() => calcular('*')}>×</button>
        <button className="btn-divisao"   onClick={() => calcular('/')}>÷</button>
        <button className="btn-resto"     onClick={() => calcular('%')}>%</button>
      </div>

      <div className="resultado">
        {form.valor1} {operacao} {form.valor2} = <span>{resultado}</span>
      </div>
    </div>
  )
}

export default Calculadora