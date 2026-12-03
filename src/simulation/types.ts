export interface EconomicIndicators {
  gdpGrowth: number; // % annual real GDP growth
  inflation: number; // % CPI inflation rate
  unemployment: number; // % labour force unemployed
  fiscalDeficit: number; // % of GDP
  forexReserves: number; // USD Billions
  govDebt: number; // % of GDP
}

export interface PolicyChoices {
  govExpenditure: number; // % of GDP (core administrative, defence & general public spending)
  taxationRate: number; // % of GDP (effective tax & non-tax revenue)
  infrastructureInvestment: number; // % of GDP (capital expenditure)
  welfareExpenditure: number; // % of GDP (subsidies, food security & social protection)
}

export interface YearRecord {
  year: number; // 0 = baseline, 1, 2, 3
  label: string;
  scenarioTitle: string;
  policies: PolicyChoices | null;
  indicators: EconomicIndicators;
  netFiscalImpulse: number; // aggregate demand impulse score
  narrativeOutcome: string;
  tradeOffHighlight: string;
}

export interface CrisisScenario {
  year: 1 | 2 | 3;
  title: string;
  tag: string;
  headline: string;
  description: string;
  keyChallenge: string;
  policyHint: string;
  shocks: {
    growth: number;
    inflation: number;
    unemployment: number;
    forex: number;
    fiscal: number;
  };
}

export interface PerformanceReport {
  totalScore: number;
  gradeLabel: string;
  pillars: {
    name: string;
    score: number;
    maxScore: number;
    summary: string;
  }[];
  strengths: string[];
  weaknesses: string[];
  tradeOffAnalysis: string[];
}

export type AppView = 'landing' | 'simulation' | 'learning' | 'report';
