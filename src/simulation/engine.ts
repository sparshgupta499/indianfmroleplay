import { BASELINE_INDICATORS, BASELINE_POLICIES, CRISIS_SCENARIOS } from './scenarios';
import {
  EconomicIndicators,
  PerformanceReport,
  PolicyChoices,
  YearRecord,
} from './types';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function previewBudgetMetrics(policies: PolicyChoices) {
  const totalSpending =
    policies.govExpenditure +
    policies.infrastructureInvestment +
    policies.welfareExpenditure;
  const rawBalanceGap = totalSpending - policies.taxationRate;

  const dGov = policies.govExpenditure - BASELINE_POLICIES.govExpenditure;
  const dInfra =
    policies.infrastructureInvestment - BASELINE_POLICIES.infrastructureInvestment;
  const dWelfare = policies.welfareExpenditure - BASELINE_POLICIES.welfareExpenditure;
  const dTax = policies.taxationRate - BASELINE_POLICIES.taxationRate;

  const adImpulse = 0.95 * dGov + 1.6 * dInfra + 1.1 * dWelfare - 0.85 * dTax;

  let stance: 'Expansionary' | 'Neutral' | 'Contractionary' = 'Neutral';
  if (adImpulse >= 0.45) {
    stance = 'Expansionary';
  } else if (adImpulse <= -0.45) {
    stance = 'Contractionary';
  }

  return {
    totalSpending: round1(totalSpending),
    taxRevenue: round1(policies.taxationRate),
    estimatedPrimaryGap: round1(rawBalanceGap),
    adImpulse: round1(adImpulse),
    stance,
  };
}

export function simulateYearOutcome(
  year: 1 | 2 | 3,
  prevIndicators: EconomicIndicators,
  prevPolicies: PolicyChoices | null,
  policies: PolicyChoices
): YearRecord {
  const scenario = CRISIS_SCENARIOS[year];
  const { shocks } = scenario;

  const dGov = policies.govExpenditure - BASELINE_POLICIES.govExpenditure;
  const dInfra =
    policies.infrastructureInvestment - BASELINE_POLICIES.infrastructureInvestment;
  const dWelfare = policies.welfareExpenditure - BASELINE_POLICIES.welfareExpenditure;
  const dTax = policies.taxationRate - BASELINE_POLICIES.taxationRate;

  // Carry-over supply-side productivity bonus from prior year's infrastructure outlay
  const prevInfraDelta = prevPolicies
    ? prevPolicies.infrastructureInvestment - BASELINE_POLICIES.infrastructureInvestment
    : 0;
  const cumulativeInfraBonus = 0.28 * prevInfraDelta;

  // Aggregate demand impulse using illustrative NCERT/RBI fiscal multipliers
  const adImpulse = 0.95 * dGov + 1.6 * dInfra + 1.1 * dWelfare - 0.85 * dTax;

  // Supply-side capacity expansion from capital expenditure
  const supplyBoost = 0.35 * dInfra + cumulativeInfraBonus;

  // Counter-cyclical crowding-in bonus during Year 3 private capex slump
  const recessionInfraBonus = year === 3 && dInfra > 0 ? 0.35 * dInfra : 0;

  // Preliminary fiscal gap to determine crowding-out pressure
  const totalSpending =
    policies.govExpenditure +
    policies.infrastructureInvestment +
    policies.welfareExpenditure;
  const rawDeficit = totalSpending - policies.taxationRate + shocks.fiscal;
  const debtServiceDrag = Math.max(0, (prevIndicators.govDebt - 81.5) * 0.08);
  const preliminaryDeficit = rawDeficit + debtServiceDrag;

  // Crowding-out penalty if deficit becomes unsustainable (> 7.0% of GDP)
  const excessDeficit = Math.max(0, preliminaryDeficit - 7.0);
  const crowdingOutPenalty =
    0.7 * excessDeficit + 0.22 * excessDeficit * excessDeficit;

  // 1. Real GDP Growth (%)
  const gdpGrowth = round1(
    clamp(
      prevIndicators.gdpGrowth * 0.35 +
        BASELINE_INDICATORS.gdpGrowth * 0.65 +
        shocks.growth +
        0.55 * adImpulse +
        supplyBoost +
        recessionInfraBonus -
        crowdingOutPenalty,
      1.2,
      10.5
    )
  );

  // 2. Final Fiscal Deficit (% of GDP) including growth denominator effect
  const growthDenominatorEffect = -0.18 * (gdpGrowth - BASELINE_INDICATORS.gdpGrowth);
  const fiscalDeficit = round1(
    clamp(preliminaryDeficit + growthDenominatorEffect, 2.0, 11.5)
  );

  // 3. CPI Inflation Rate (%)
  const demandPullPressure =
    adImpulse > 0 ? 0.48 * adImpulse : 0.34 * adImpulse;
  const inflation = round1(
    clamp(
      prevIndicators.inflation * 0.4 +
        5.0 * 0.6 +
        shocks.inflation +
        demandPullPressure -
        0.25 * dInfra -
        0.15 * dTax,
      1.8,
      14.0
    )
  );

  // 4. Unemployment Rate (%) via Okun-style growth link + labour-intensive spending
  const unemployment = round1(
    clamp(
      prevIndicators.unemployment * 0.55 +
        BASELINE_INDICATORS.unemployment * 0.45 +
        shocks.unemployment -
        0.55 * (gdpGrowth - 6.5) -
        0.35 * dInfra -
        0.25 * dWelfare,
      2.8,
      14.5
    )
  );

  // 5. Government Debt (% of GDP) via debt-to-GDP dynamics
  const govDebt = round1(
    clamp(prevIndicators.govDebt + fiscalDeficit - 0.72 * gdpGrowth, 55.0, 115.0)
  );

  // 6. Foreign Exchange Reserves ($ Billion)
  const inflationCompetitivenessDrag = 6.5 * Math.max(0, inflation - 6.0);
  const twinDeficitDrag = 5.0 * Math.max(0, fiscalDeficit - 5.8);
  const growthCapitalInflow = 4.5 * (gdpGrowth - 6.0);
  const forexReserves = Math.round(
    clamp(
      prevIndicators.forexReserves +
        shocks.forex +
        growthCapitalInflow -
        inflationCompetitivenessDrag -
        twinDeficitDrag +
        3.0 * dInfra,
      320,
      820
    )
  );

  const indicators: EconomicIndicators = {
    gdpGrowth,
    inflation,
    unemployment,
    fiscalDeficit,
    forexReserves,
    govDebt,
  };

  const { narrativeOutcome, tradeOffHighlight } = buildYearNarrative(
    year,
    prevIndicators,
    indicators,
    policies,
    adImpulse,
    crowdingOutPenalty
  );

  return {
    year,
    label: `Year ${year}`,
    scenarioTitle: scenario.title,
    policies: { ...policies },
    indicators,
    netFiscalImpulse: round1(adImpulse),
    narrativeOutcome,
    tradeOffHighlight,
  };
}

function buildYearNarrative(
  year: 1 | 2 | 3,
  prev: EconomicIndicators,
  curr: EconomicIndicators,
  policies: PolicyChoices,
  adImpulse: number,
  crowdingOutPenalty: number
): { narrativeOutcome: string; tradeOffHighlight: string } {
  const growthDelta = round1(curr.gdpGrowth - prev.gdpGrowth);
  const infDelta = round1(curr.inflation - prev.inflation);
  const unempDelta = round1(curr.unemployment - prev.unemployment);

  const growthPhrase =
    curr.gdpGrowth >= 6.8
      ? `Real GDP held resilient at ${curr.gdpGrowth}%`
      : curr.gdpGrowth >= 5.5
      ? `Real GDP moderated to ${curr.gdpGrowth}%`
      : `Real GDP slowed sharply to ${curr.gdpGrowth}%`;

  const infPhrase =
    curr.inflation <= 5.8
      ? `CPI inflation stayed contained at ${curr.inflation}%`
      : curr.inflation <= 7.2
      ? `CPI inflation rose to ${curr.inflation}%, above the RBI 6% comfort ceiling`
      : `CPI inflation surged to ${curr.inflation}%, eroding purchasing power`;

  const narrativeOutcome = `${growthPhrase} (${growthDelta >= 0 ? '+' : ''}${growthDelta} pp vs prior year), while ${infPhrase}. Unemployment moved to ${curr.unemployment}% (${unempDelta >= 0 ? '+' : ''}${unempDelta} pp) and Fiscal Deficit settled at ${curr.fiscalDeficit}% of GDP.`;

  let tradeOffHighlight = '';
  if (crowdingOutPenalty > 0.25) {
    tradeOffHighlight =
      'Heavy borrowing pushed Fiscal Deficit above 7.5%, triggering private-sector crowding-out and raising debt-servicing pressure.';
  } else if (year === 1 && policies.welfareExpenditure >= 3.3 && curr.inflation > 6.5) {
    tradeOffHighlight =
      'Expanded welfare cushioned households against job distress, though higher consumption demand added upward pressure to food inflation.';
  } else if (year === 2 && curr.forexReserves < prev.forexReserves - 55) {
    tradeOffHighlight =
      'The crude oil import shock combined with elevated demand/deficit pressure caused a steep drawdown in Foreign Exchange Reserves.';
  } else if (year === 3 && policies.infrastructureInvestment >= 4.0 && curr.gdpGrowth >= 5.8) {
    tradeOffHighlight =
      'Higher capital expenditure delivered a strong multiplier effect, helping offset the private investment slump without excessive inflation.';
  } else if (adImpulse <= -0.8 && curr.unemployment > prev.unemployment + 0.6) {
    tradeOffHighlight =
      'Tight fiscal consolidation stabilized inflation and deficits, at the cost of softer aggregate demand and higher unemployment.';
  } else if (infDelta > 0.8 && growthDelta >= 0) {
    tradeOffHighlight =
      'Expansionary demand supported growth and jobs, illustrating the short-run Phillips-curve trade-off with higher inflation.';
  } else {
    tradeOffHighlight =
      'Balanced fiscal levers moderated external shock volatility while keeping debt accumulation and reserve depletion manageable.';
  }

  return { narrativeOutcome, tradeOffHighlight };
}

export function generatePerformanceReport(history: YearRecord[]): PerformanceReport {
  const yearRecords = history.filter((r) => r.year > 0);
  const finalIndicators = history[history.length - 1].indicators;

  const avgGrowth =
    yearRecords.reduce((acc, r) => acc + r.indicators.gdpGrowth, 0) /
    Math.max(1, yearRecords.length);
  const avgInflation =
    yearRecords.reduce((acc, r) => acc + r.indicators.inflation, 0) /
    Math.max(1, yearRecords.length);
  const avgUnemployment =
    yearRecords.reduce((acc, r) => acc + r.indicators.unemployment, 0) /
    Math.max(1, yearRecords.length);
  const avgDeficit =
    yearRecords.reduce((acc, r) => acc + r.indicators.fiscalDeficit, 0) /
    Math.max(1, yearRecords.length);

  // Pillar 1: Growth & Employment (30 pts)
  const growthScore = clamp(((avgGrowth - 3.5) / (7.5 - 3.5)) * 18, 2, 18);
  const unempScore = clamp(((10.5 - finalIndicators.unemployment) / (10.5 - 5.5)) * 12, 2, 12);
  const growthPillar = Math.round(growthScore + unempScore);

  // Pillar 2: Price Stability / Inflation Control (25 pts)
  // Ideal RBI target midpoint ~4.5%, tolerance band 2-6%
  const infDeviation = Math.abs(avgInflation - 4.8);
  const inflationPillar = Math.round(clamp(25 - infDeviation * 4.8, 3, 25));

  // Pillar 3: Fiscal & Debt Sustainability (25 pts)
  const deficitPenalty = Math.max(0, avgDeficit - 4.8) * 3.6;
  const debtPenalty = Math.max(0, finalIndicators.govDebt - 82.0) * 0.85;
  const fiscalPillar = Math.round(clamp(25 - deficitPenalty - debtPenalty, 3, 25));

  // Pillar 4: External Sector & Forex Resilience (20 pts)
  const forexPillar = Math.round(
    clamp(((finalIndicators.forexReserves - 430) / (600 - 430)) * 20, 3, 20)
  );

  const totalScore = clamp(
    growthPillar + inflationPillar + fiscalPillar + forexPillar,
    15,
    98
  );

  let gradeLabel = 'Developing Policy Stewardship';
  if (totalScore >= 85) gradeLabel = 'Distinguished Macroeconomic Stewardship';
  else if (totalScore >= 72) gradeLabel = 'Prudent & Resilient Fiscal Leadership';
  else if (totalScore >= 58) gradeLabel = 'Balanced with Structural Trade-offs';
  else gradeLabel = 'High Macroeconomic Strain';

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (avgGrowth >= 6.4) {
    strengths.push(
      `Sustained strong economic momentum with a 3-year average GDP growth of ${round1(avgGrowth)}% despite global shocks.`
    );
  } else {
    weaknesses.push(
      `Average GDP growth slowed to ${round1(avgGrowth)}%, indicating insufficient demand or capital support during downturns.`
    );
  }

  if (avgInflation <= 6.1) {
    strengths.push(
      `Kept average CPI inflation anchored at ${round1(avgInflation)}%, near the Reserve Bank of India’s 2%–6% tolerance band.`
    );
  } else {
    weaknesses.push(
      `Average inflation elevated to ${round1(avgInflation)}%, eroding household real incomes and export competitiveness.`
    );
  }

  if (finalIndicators.unemployment <= 7.2) {
    strengths.push(
      `Protected livelihoods and lowered Year 3 unemployment to ${finalIndicators.unemployment}% through growth and targeted outlays.`
    );
  } else {
    weaknesses.push(
      `Unemployment ended at ${finalIndicators.unemployment}%, above the Year 0 baseline of 7.2%.`
    );
  }

  if (finalIndicators.fiscalDeficit <= 5.8 && finalIndicators.govDebt <= 84.5) {
    strengths.push(
      `Maintained credible fiscal consolidation, ending with a ${finalIndicators.fiscalDeficit}% fiscal deficit and ${finalIndicators.govDebt}% debt-to-GDP.`
    );
  } else {
    weaknesses.push(
      `Fiscal deficit (${finalIndicators.fiscalDeficit}%) and public debt (${finalIndicators.govDebt}% of GDP) widened, increasing future interest burdens.`
    );
  }

  if (finalIndicators.forexReserves >= 540) {
    strengths.push(
      `Defended external stability through the oil price shock, preserving $${finalIndicators.forexReserves}B in foreign exchange reserves.`
    );
  } else {
    weaknesses.push(
      `Foreign exchange reserves dropped to $${finalIndicators.forexReserves}B due to twin-deficit and inflation spillover during external shocks.`
    );
  }

  const avgInfra =
    yearRecords.reduce(
      (acc, r) => acc + (r.policies?.infrastructureInvestment ?? 3.2),
      0
    ) / Math.max(1, yearRecords.length);
  const avgWelfare =
    yearRecords.reduce((acc, r) => acc + (r.policies?.welfareExpenditure ?? 2.8), 0) /
    Math.max(1, yearRecords.length);
  const avgTax =
    yearRecords.reduce((acc, r) => acc + (r.policies?.taxationRate ?? 11.7), 0) /
    Math.max(1, yearRecords.length);

  const tradeOffAnalysis: string[] = [
    `Growth vs. Inflation Trade-off: Your policy mix produced ${round1(avgGrowth)}% average growth alongside ${round1(avgInflation)}% average inflation. In Class 12 macroeconomics, expansionary budgets shift Aggregate Demand rightward—creating jobs when slack exists, but amplifying prices during supply shocks (Years 1 & 2).`,
    `Capital vs. Revenue Allocation: You averaged ${round1(avgInfra)}% of GDP on Infrastructure and ${round1(avgWelfare)}% on Welfare. Infrastructure carries a higher multi-year multiplier and expands productive capacity, whereas welfare provides immediate social relief but less long-run supply expansion.`,
    `Fiscal Discipline vs. Borrowing: With average tax mobilization at ${round1(avgTax)}% of GDP, your ending debt-to-GDP stands at ${finalIndicators.govDebt}% (vs 81.5% initial). Borrowing funds counter-cyclical recovery, yet persistent deficits raise debt servicing and can crowd out private investment.`,
  ];

  return {
    totalScore,
    gradeLabel,
    pillars: [
      {
        name: 'Growth & Employment',
        score: growthPillar,
        maxScore: 30,
        summary: `Avg GDP ${round1(avgGrowth)}% · Final Unemployment ${finalIndicators.unemployment}%`,
      },
      {
        name: 'Price Stability',
        score: inflationPillar,
        maxScore: 25,
        summary: `Avg CPI Inflation ${round1(avgInflation)}% (Target 4%–6%)`,
      },
      {
        name: 'Fiscal & Debt Health',
        score: fiscalPillar,
        maxScore: 25,
        summary: `Final Deficit ${finalIndicators.fiscalDeficit}% · Debt ${finalIndicators.govDebt}%`,
      },
      {
        name: 'External Sector',
        score: forexPillar,
        maxScore: 20,
        summary: `Final Forex Reserves $${finalIndicators.forexReserves}B`,
      },
    ],
    strengths:
      strengths.length > 0
        ? strengths
        : ['Completed all three crisis budgets under challenging macroeconomic conditions.'],
    weaknesses:
      weaknesses.length > 0
        ? weaknesses
        : ['No major macroeconomic imbalances emerged across your three-year tenure.'],
    tradeOffAnalysis,
  };
}
