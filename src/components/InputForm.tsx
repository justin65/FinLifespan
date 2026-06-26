import type { Inputs } from '../lib/calc'

interface InputFormProps {
  inputs: Inputs
  onChange: (inputs: Inputs) => void
}

interface FieldConfig {
  key: keyof Inputs
  label: string
  unit?: string
  step?: number
  min?: number
  isPercent?: boolean
}

const fields: FieldConfig[] = [
  { key: 'currentSavings', label: '現有存款', unit: '萬元', step: 10, min: 0 },
  { key: 'annualExpense', label: '目前年花費', unit: '萬元', step: 1, min: 0 },
  { key: 'returnRate', label: '投資報酬率', unit: '%', step: 0.1, min: 0, isPercent: true },
  { key: 'inflationRate', label: '通膨', unit: '%', step: 0.1, min: 0, isPercent: true },
  { key: 'annualIncome', label: '年收入', unit: '萬元', step: 1, min: 0 },
  { key: 'incomeGrowthRate', label: '收入每年漲幅', unit: '%', step: 0.1, min: 0, isPercent: true },
  { key: 'workYears', label: '再工作幾年', unit: '年', step: 1, min: 0 },
]

export default function InputForm({ inputs, onChange }: InputFormProps) {
  const handleChange = (key: keyof Inputs, rawValue: string) => {
    const parsed = Number(rawValue)
    if (Number.isNaN(parsed)) return

    const value = fields.find((field) => field.key === key)?.isPercent
      ? parsed / 100
      : parsed

    onChange({ ...inputs, [key]: value })
  }

  const displayValue = (key: keyof Inputs, isPercent?: boolean) => {
    const value = inputs[key]
    return isPercent ? value * 100 : value
  }

  return (
    <section className="card input-form">
      <h2>輸入參數</h2>
      <div className="form-grid">
        {fields.map((field) => (
          <label key={field.key} className="form-field">
            <span className="form-label">
              {field.label}
              {field.unit ? `（${field.unit}）` : ''}
            </span>
            <input
              type="number"
              value={displayValue(field.key, field.isPercent)}
              step={field.step}
              min={field.min}
              onChange={(event) => handleChange(field.key, event.target.value)}
            />
          </label>
        ))}
      </div>
    </section>
  )
}
