// Core equity and valuation calculation engine

export interface Shareholder {
  id: string;
  name: string;
  shares: number;
  type: 'founder' | 'investor' | 'employee' | 'advisor';
}

export interface FundingRound {
  id: string;
  name: string;
  investmentAmount: number;
  preMoneyValuation: number;
  postMoneyValuation?: number;
  newShares?: number;
  pricePerShare?: number;
}

export interface BusinessMetrics {
  currentRevenue: number;
  projectedRevenue: number;
  growthRate: number;
  industry: string;
}

export interface CapTableEntry {
  shareholderId: string;
  name: string;
  shares: number;
  ownership: number;
  value: number;
  type: string;
}

export interface DilutionResult {
  round: FundingRound;
  capTable: CapTableEntry[];
  totalShares: number;
  companyValuation: number;
}

/**
 * Calculate post-money valuation from pre-money and investment
 */
export function calculatePostMoneyValuation(
  preMoneyValuation: number,
  investmentAmount: number
): number {
  return preMoneyValuation + investmentAmount;
}

/**
 * Calculate price per share
 */
export function calculatePricePerShare(
  valuation: number,
  totalShares: number
): number {
  return valuation / totalShares;
}

/**
 * Calculate new shares issued in a funding round
 */
export function calculateNewShares(
  investmentAmount: number,
  postMoneyValuation: number,
  existingShares: number
): number {
  const investorOwnership = investmentAmount / postMoneyValuation;
  return (existingShares * investorOwnership) / (1 - investorOwnership);
}

/**
 * Calculate ownership percentage
 */
export function calculateOwnership(
  shares: number,
  totalShares: number
): number {
  return (shares / totalShares) * 100;
}

/**
 * Generate cap table after a funding round
 */
export function generateCapTable(
  shareholders: Shareholder[],
  totalShares: number,
  companyValuation: number
): CapTableEntry[] {
  const pricePerShare = calculatePricePerShare(companyValuation, totalShares);
  
  return shareholders.map(sh => ({
    shareholderId: sh.id,
    name: sh.name,
    shares: sh.shares,
    ownership: calculateOwnership(sh.shares, totalShares),
    value: sh.shares * pricePerShare,
    type: sh.type,
  }));
}

/**
 * Calculate dilution across multiple funding rounds
 */
export function calculateDilution(
  initialShareholders: Shareholder[],
  fundingRounds: FundingRound[]
): DilutionResult[] {
  const results: DilutionResult[] = [];
  let currentShareholders = [...initialShareholders];
  let totalShares = currentShareholders.reduce((sum, sh) => sum + sh.shares, 0);

  for (const round of fundingRounds) {
    // Calculate post-money valuation
    const postMoney = calculatePostMoneyValuation(
      round.preMoneyValuation,
      round.investmentAmount
    );

    // Calculate new shares issued
    const newShares = calculateNewShares(
      round.investmentAmount,
      postMoney,
      totalShares
    );

    // Add new investor
    const newInvestor: Shareholder = {
      id: `investor-${round.id}`,
      name: round.name,
      shares: newShares,
      type: 'investor',
    };

    currentShareholders.push(newInvestor);
    totalShares += newShares;

    // Generate cap table
    const capTable = generateCapTable(
      currentShareholders,
      totalShares,
      postMoney
    );

    results.push({
      round: {
        ...round,
        postMoneyValuation: postMoney,
        newShares,
        pricePerShare: calculatePricePerShare(postMoney, totalShares),
      },
      capTable,
      totalShares,
      companyValuation: postMoney,
    });
  }

  return results;
}

/**
 * Valuation Methods
 */

// Revenue Multiple Method
export function calculateRevenueMultipleValuation(
  revenue: number,
  multiple: number
): number {
  return revenue * multiple;
}

// Discounted Cash Flow (simplified)
export function calculateDCFValuation(
  projectedCashFlows: number[],
  discountRate: number,
  terminalGrowthRate: number
): number {
  let npv = 0;
  
  // Calculate NPV of projected cash flows
  projectedCashFlows.forEach((cf, index) => {
    npv += cf / Math.pow(1 + discountRate, index + 1);
  });

  // Calculate terminal value
  const lastCashFlow = projectedCashFlows[projectedCashFlows.length - 1];
  const terminalValue = (lastCashFlow * (1 + terminalGrowthRate)) / (discountRate - terminalGrowthRate);
  const discountedTerminalValue = terminalValue / Math.pow(1 + discountRate, projectedCashFlows.length);

  return npv + discountedTerminalValue;
}

// Comparable Company Method
export function calculateComparableValuation(
  metrics: BusinessMetrics,
  comparableMultiples: { revenue: number; ebitda?: number }
): number {
  // Use revenue multiple as primary method
  return calculateRevenueMultipleValuation(
    metrics.currentRevenue,
    comparableMultiples.revenue
  );
}

/**
 * Industry-specific revenue multiples (typical ranges)
 */
export const INDUSTRY_MULTIPLES: Record<string, { min: number; max: number; avg: number }> = {
  'SaaS': { min: 5, max: 15, avg: 10 },
  'E-commerce': { min: 1, max: 3, avg: 2 },
  'Fintech': { min: 8, max: 20, avg: 12 },
  'Healthcare': { min: 3, max: 8, avg: 5 },
  'Real Estate': { min: 2, max: 5, avg: 3 },
  'Manufacturing': { min: 0.5, max: 2, avg: 1 },
  'Consulting': { min: 1, max: 3, avg: 2 },
  'Technology': { min: 4, max: 12, avg: 7 },
  'Other': { min: 1, max: 5, avg: 3 },
};

/**
 * Get suggested valuation range based on industry and revenue
 */
export function getSuggestedValuation(metrics: BusinessMetrics): {
  low: number;
  mid: number;
  high: number;
} {
  const multiples = INDUSTRY_MULTIPLES[metrics.industry] || INDUSTRY_MULTIPLES['Other'];
  
  return {
    low: calculateRevenueMultipleValuation(metrics.currentRevenue, multiples.min),
    mid: calculateRevenueMultipleValuation(metrics.currentRevenue, multiples.avg),
    high: calculateRevenueMultipleValuation(metrics.currentRevenue, multiples.max),
  };
}
