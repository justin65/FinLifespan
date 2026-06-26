import type { YearRow } from '../lib/calc'
import { formatCurrency } from '../lib/format'

interface ResultTableProps {
  rows: YearRow[]
}

export default function ResultTable({ rows }: ResultTableProps) {
  return (
    <section className="card result-table">
      <h2>逐年試算結果</h2>
      {rows.length === 0 ? (
        <p className="empty-state">請輸入有效的參數以顯示試算結果。</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>年度</th>
                <th>收入（萬元）</th>
                <th>今年花費（考慮通膨，萬元）</th>
                <th>利息收入（萬元）</th>
                <th>剩餘存款（萬元）</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.year}
                  className={row.remainingSavings <= 0 ? 'row-warning' : undefined}
                >
                  <td>第 {row.year} 年</td>
                  <td>{formatCurrency(row.income)}</td>
                  <td>{formatCurrency(row.annualExpense)}</td>
                  <td>{formatCurrency(row.interestIncome)}</td>
                  <td>{formatCurrency(row.remainingSavings)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
