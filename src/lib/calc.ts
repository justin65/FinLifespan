export interface Inputs {
  currentSavings: number
  annualExpense: number
  returnRate: number
  inflationRate: number
  annualIncome: number
  incomeGrowthRate: number
  workYears: number
}

export interface YearRow {
  year: number
  income: number
  annualExpense: number
  interestIncome: number
  remainingSavings: number
}

// 當收入與利息長期高於花費、存款不會見底時，用此上限避免無限迴圈
const MAX_YEARS = 200

export function calculateProjection(inputs: Inputs): YearRow[] {
  const {
    currentSavings,
    annualExpense,
    returnRate,
    inflationRate,
    annualIncome,
    incomeGrowthRate,
    workYears,
  } = inputs

  if (
    currentSavings < 0 ||
    annualExpense < 0 ||
    returnRate < 0 ||
    inflationRate < 0 ||
    annualIncome < 0 ||
    incomeGrowthRate < 0 ||
    workYears < 0
  ) {
    return []
  }

  const rows: YearRow[] = []
  let beginningBalance = currentSavings

  for (let year = 1; year <= MAX_YEARS; year++) {
    const income =
      year <= workYears
        ? annualIncome * Math.pow(1 + incomeGrowthRate, year - 1)
        : 0
    const yearlyExpense = annualExpense * Math.pow(1 + inflationRate, year - 1)
    const investableAmount = beginningBalance + income - yearlyExpense
    const interestIncome = investableAmount * returnRate
    const remainingSavings = investableAmount * (1 + returnRate)

    rows.push({
      year,
      income,
      annualExpense: yearlyExpense,
      interestIncome,
      remainingSavings,
    })

    if (remainingSavings <= 0) {
      break
    }

    beginningBalance = remainingSavings
  }

  return rows
}
