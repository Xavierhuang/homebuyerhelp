export function toNumber(n: unknown) {
  const x = typeof n === "string" ? n.replace(/[, ]/g, "") : n;
  const v = Number(x);
  return Number.isFinite(v) ? v : 0;
}

// Very conservative, non-binding: approx housing budget @31% gross; interest-only proxy for payment
export function indicativeLoanAmount(annualIncome: number, monthlyDebt: number, rate = 0.065) {
  const grossMonthly = annualIncome / 12;
  const targetPITI = Math.max(grossMonthly * 0.31 - monthlyDebt, 0);
  // proxy: payment ≈ loan * rate / 12  ⇒ loan ≈ targetPITI * 12 / rate
  const loan = targetPITI <= 0 ? 0 : (targetPITI * 12) / rate;
  return Math.max(Math.floor(loan / 1000) * 1000, 0);
}

export function dtiPct(annualIncome: number, monthlyDebt: number, housingPayment: number) {
  const grossMonthly = annualIncome / 12;
  const total = monthlyDebt + housingPayment;
  return grossMonthly > 0 ? +(((total / grossMonthly) * 100).toFixed(1)) : 0;
}
