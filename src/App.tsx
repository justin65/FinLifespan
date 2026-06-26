import { useMemo, useState } from 'react'
import InputForm from './components/InputForm'
import ResultTable from './components/ResultTable'
import { calculateProjection } from './lib/calc'
import type { Inputs } from './lib/calc'

const defaultInputs: Inputs = {
  currentSavings: 4000,
  annualExpense: 100,
  returnRate: 0.01,
  inflationRate: 0.02,
  annualIncome: 100,
  incomeGrowthRate: 0.03,
  workYears: 10,
}

export default function App() {
  const [inputs, setInputs] = useState<Inputs>(defaultInputs)

  const rows = useMemo(() => calculateProjection(inputs), [inputs])

  return (
    <div className="app">
      <header className="app-header">
        <h1>退休財務試算</h1>
        <p>輸入財務參數，逐年試算收入、花費、利息收入與剩餘存款，直到存款用完。</p>
      </header>

      <main className="app-main">
        <InputForm inputs={inputs} onChange={setInputs} />
        <ResultTable rows={rows} />
      </main>
    </div>
  )
}
