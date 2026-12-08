import { CurrencyCode, EXCHANGE_RATES_TO_USD } from "./reference";

export interface FinanceInputs {
  currency: CurrencyCode;
  equipmentsCost: number;
  infrastructureCost: number;
  initialStockCost: number;
  adminSetupCost: number;
  monthlyFixedCosts: number; // loyer, salaires fixes, internet, énergie
  variableCostRatePercent: number; // % du CA
  monthlyRevenueYear1: number;
  annualGrowthRatePercent: number; // croissance CA An 2 et An 3
  ownContribution: number; // apport personnel
  requestedLoan: number; // emprunt / financement demandé
  loanAnnualRatePercent: number;
  loanDurationYears: number;
  workingCapitalDays: number; // jours de BFR estimés
}

export interface YearlyIncomeStatement {
  year: number;
  revenue: number;
  variableCosts: number;
  fixedCosts: number;
  operatingProfit: number; // EBE / résultat d'exploitation
  interestExpense: number;
  netProfit: number;
  cumulativeCashFlow: number;
}

export interface FinanceOutputs {
  startupBudget: number;
  totalInvestments: number;
  workingCapitalNeed: number; // BFR
  totalFinancingNeed: number;
  totalFinancingSources: number;
  financingGap: number; // positif = excédent, négatif = manque
  breakEvenRevenueAnnual: number; // seuil de rentabilité annuel
  breakEvenMonths: number | null;
  grossMarginRatePercent: number;
  roiPercent: number;
  incomeStatements: YearlyIncomeStatement[];
}

export function computeFinance(inputs: FinanceInputs): FinanceOutputs {
  const totalInvestments =
    Math.max(0, inputs.equipmentsCost) +
    Math.max(0, inputs.infrastructureCost) +
    Math.max(0, inputs.adminSetupCost);

  const startupBudget = totalInvestments + Math.max(0, inputs.initialStockCost);

  const annualRev1 = Math.max(0, inputs.monthlyRevenueYear1) * 12;
  const workingCapitalNeed = Math.round((annualRev1 * Math.max(0, inputs.workingCapitalDays)) / 365);

  const totalFinancingNeed = startupBudget + workingCapitalNeed;
  const totalFinancingSources = Math.max(0, inputs.ownContribution) + Math.max(0, inputs.requestedLoan);
  const financingGap = totalFinancingSources - totalFinancingNeed;

  const varRate = Math.min(99, Math.max(0, inputs.variableCostRatePercent)) / 100;
  const grossMarginRate = 1 - varRate;
  const annualFixed = Math.max(0, inputs.monthlyFixedCosts) * 12;

  const breakEvenRevenueAnnual =
    grossMarginRate > 0 ? Math.round(annualFixed / grossMarginRate) : 0;

  const breakEvenMonths =
    inputs.monthlyRevenueYear1 > 0 && grossMarginRate > 0
      ? Number((breakEvenRevenueAnnual / inputs.monthlyRevenueYear1).toFixed(1))
      : null;

  const growth = Math.max(-50, inputs.annualGrowthRatePercent) / 100;
  const annualInterest =
    inputs.requestedLoan > 0 && inputs.loanAnnualRatePercent > 0
      ? Math.round((inputs.requestedLoan * inputs.loanAnnualRatePercent) / 100)
      : 0;

  const incomeStatements: YearlyIncomeStatement[] = [];
  let cumulativeCash = totalFinancingSources - startupBudget;

  for (let y = 1; y <= 3; y++) {
    const revenue = Math.round(annualRev1 * Math.pow(1 + growth, y - 1));
    const variableCosts = Math.round(revenue * varRate);
    const fixedCosts = annualFixed;
    const operatingProfit = revenue - variableCosts - fixedCosts;
    const interestExpense = y <= inputs.loanDurationYears ? annualInterest : 0;
    const netProfit = operatingProfit - interestExpense;
    cumulativeCash += netProfit;

    incomeStatements.push({
      year: y,
      revenue,
      variableCosts,
      fixedCosts,
      operatingProfit,
      interestExpense,
      netProfit,
      cumulativeCashFlow: Math.round(cumulativeCash),
    });
  }

  const totalNet3Years = incomeStatements.reduce((acc, s) => acc + s.netProfit, 0);
  const roiPercent =
    totalFinancingNeed > 0 ? Number(((totalNet3Years / totalFinancingNeed) * 100).toFixed(1)) : 0;

  return {
    startupBudget: Math.round(startupBudget),
    totalInvestments: Math.round(totalInvestments),
    workingCapitalNeed,
    totalFinancingNeed: Math.round(totalFinancingNeed),
    totalFinancingSources: Math.round(totalFinancingSources),
    financingGap: Math.round(financingGap),
    breakEvenRevenueAnnual,
    breakEvenMonths,
    grossMarginRatePercent: Number((grossMarginRate * 100).toFixed(1)),
    roiPercent,
    incomeStatements,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const { symbol } = EXCHANGE_RATES_TO_USD[currency];
  const formatted = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(amount);
  return currency === "USD" || currency === "EUR" ? `${symbol}${formatted}` : `${formatted} ${symbol}`;
}

export function convertCurrency(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  if (from === to) return amount;
  const inUsd = amount / EXCHANGE_RATES_TO_USD[from].rate;
  return Math.round(inUsd * EXCHANGE_RATES_TO_USD[to].rate);
}
