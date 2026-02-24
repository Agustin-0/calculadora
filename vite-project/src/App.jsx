import { useState } from 'react'
import './App.css'
import InputNumber from './components/inputNumber'
import { calculator } from './utils/mathOperation'
import OperationButton from './components/OperationButton'



function App() {
   const [num1, setNum1] = useState(0)
   const [num2, setNum2] = useState(0)
   const [resultado, setResultado] = useState(0)

   //funcion para...
   const handleOperation = (operation) => {
    switch(operation){
      case "sumar":
        setResultado(calculator.sum(num1, num2))
        break;
      case "restar":
        setResultado(calculator.subtract(num1, num2))
        break;
      case "multiplicar":
        setResultado(calculator.multiply(num1, num2))
        break;
      case "dividir":
        setResultado(calculator.divide(num1, num2))
        break;
      default:
        setResultado;
      break;
    }
    setNum1(0)
    setNum2(0)
   }

  return (
    <div className='pone algo despues'>
      <div>
        <InputNumber
        label="Numero 1"
        value={num1}
        onChange={(evento) => setNum1(Number(evento.target.value))}
        />
        <InputNumber
        label="Numero 2"
        value={num2}
        onChange={(evento) => setNum2(Number(evento.target.value))}
        />
      </div>

      <div>
        <OperationButton operation="sumar" onClick={handleOperation} />

        <OperationButton operation="restar" onClick={handleOperation}/>

        <OperationButton operation="multiplicar" onClick={handleOperation}/>

        <OperationButton operation="dividir" onClick={handleOperation}/>

      </div>

      <div>
        <h2>Resultados</h2>
        <span>{resultado}</span>
      </div>
    </div>
  )
}

export default App
