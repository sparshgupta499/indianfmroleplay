import { YearRecord } from './types';

export interface EconomicConcept {
  id: string;
  title: string;
  formulaOrRule: string;
  definition: string;
  mechanism: string;
  getSimulationConnection: (history: YearRecord[]) => string;
}

export const ECONOMIC_CONCEPTS: EconomicConcept[] = [
  {
    id: 'fiscal-policy',
    title: 'Fiscal Policy',
    formulaOrRule: 'Policy Tools = Government Spending (G) & Taxation (T)',
    definition:
      'Fiscal policy refers to the Union Government’s deliberate use of public expenditure and taxation to influence aggregate demand, employment, inflation, and economic growth.',
    mechanism:
      'During a slowdown (Year 3), expansionary fiscal policy (higher G or lower T) stimulates demand. During high inflation (Years 1 & 2), contractionary policy (restrained G or higher T) cools excess demand.',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Submit your Year 1 Union Budget in the Crisis Room to observe whether your initial fiscal stance is Expansionary, Neutral, or Contractionary.';
      }
      const latest = rounds[rounds.length - 1];
      const stance =
        latest.netFiscalImpulse >= 0.45
          ? 'Expansionary'
          : latest.netFiscalImpulse <= -0.45
          ? 'Contractionary'
          : 'Neutral';
      return `In ${latest.label} (${latest.scenarioTitle}), your budget delivered a ${stance} fiscal impulse (${latest.netFiscalImpulse >= 0 ? '+' : ''}${latest.netFiscalImpulse}), resulting in ${latest.indicators.gdpGrowth}% GDP growth.`;
    },
  },
  {
    id: 'aggregate-demand',
    title: 'Aggregate Demand',
    formulaOrRule: 'AD = C + I + G + (X − M)',
    definition:
      'Aggregate Demand (AD) is the total planned expenditure on final goods and services produced in the economy during an accounting year—combining private consumption (C), investment (I), government spending (G), and net exports (X − M).',
    mechanism:
      'When private investment (I) and exports (X) fall in a recession, raising Government Expenditure (G) directly supports AD. Conversely, higher taxes reduce disposable income and private consumption (C).',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Your four sliders directly alter C (via taxes & welfare) and G/I (via public expenditure and capital outlay).';
      }
      const yr3 = rounds.find((r) => r.year === 3) ?? rounds[rounds.length - 1];
      const totalG = yr3.policies
        ? (
            yr3.policies.govExpenditure +
            yr3.policies.infrastructureInvestment +
            yr3.policies.welfareExpenditure
          ).toFixed(1)
        : '17.5';
      return `In ${yr3.label}, total public spending stood at ${totalG}% of GDP against ${yr3.policies?.taxationRate.toFixed(1)}% taxes, shifting AD by ${yr3.netFiscalImpulse >= 0 ? '+' : ''}${yr3.netFiscalImpulse} impulse units.`;
    },
  },
  {
    id: 'inflation',
    title: 'Inflation',
    formulaOrRule: 'CPI Inflation = % Annual Rise in Consumer Price Basket',
    definition:
      'Inflation is a sustained rise in the general price level. In India, the Reserve Bank of India (RBI) monitors Consumer Price Index (CPI) inflation with a 4% target and a 2%–6% tolerance band.',
    mechanism:
      'Year 1 (food supply disruption) and Year 2 (crude oil spike) demonstrate cost-push inflation. Adding heavy deficit spending on top of supply shocks creates additional demand-pull inflation.',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Baseline CPI inflation begins at 5.4%. Watch how Year 1 food shocks and Year 2 oil shocks test the 6.0% RBI upper tolerance ceiling.';
      }
      const maxInf = Math.max(...rounds.map((r) => r.indicators.inflation));
      const latest = rounds[rounds.length - 1];
      return `Across your completed rounds, CPI inflation peaked at ${maxInf}% and currently stands at ${latest.indicators.inflation}% (${latest.indicators.inflation <= 6.0 ? 'within RBI 6% tolerance' : 'above RBI 6% upper limit'}).`;
    },
  },
  {
    id: 'unemployment',
    title: 'Unemployment',
    formulaOrRule: 'Okun’s Relationship: Stronger GDP Growth Lowers Joblessness',
    definition:
      'Unemployment occurs when individuals who are willing and able to work at prevailing wage rates cannot find productive employment.',
    mechanism:
      'In this model, rapid real GDP growth, labour-intensive infrastructure construction, and rural welfare employment schemes help absorb workers—while austerity during downturns pushes joblessness higher.',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Unemployment starts at 7.2%. Raising Infrastructure and Welfare outlays helps cushion labour market shocks.';
      }
      const latest = rounds[rounds.length - 1];
      const delta = (latest.indicators.unemployment - 7.2).toFixed(1);
      return `From the 7.2% Year 0 baseline, unemployment moved to ${latest.indicators.unemployment}% (${Number(delta) > 0 ? '+' : ''}${delta} percentage points) by ${latest.label}.`;
    },
  },
  {
    id: 'fiscal-deficit',
    title: 'Fiscal Deficit',
    formulaOrRule: 'Fiscal Deficit = Total Expenditure − Total Non-Debt Receipts',
    definition:
      'Fiscal deficit measures the shortfall when the government’s total budgeted expenditure exceeds its tax and non-tax revenues (excluding borrowings) in a fiscal year.',
    mechanism:
      'Under India’s Fiscal Responsibility and Budget Management (FRBM) framework, keeping the fiscal deficit moderate prevents excessive public borrowing, contains twin-deficit forex pressure, and preserves investor confidence.',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Baseline Fiscal Deficit is 5.8% of GDP (17.5% total spending minus 11.7% tax revenue). Every slider change updates this gap in real time.';
      }
      const latest = rounds[rounds.length - 1];
      return `By ${latest.label}, your Fiscal Deficit stood at ${latest.indicators.fiscalDeficit}% of GDP (versus 5.8% at Year 0), influencing both Forex Reserves ($${latest.indicators.forexReserves}B) and Public Debt.`;
    },
  },
  {
    id: 'multiplier-effect',
    title: 'Multiplier Effect',
    formulaOrRule: 'k = ΔY / ΔG  (Capital Multiplier > Revenue Multiplier)',
    definition:
      'The Keynesian investment/spending multiplier shows how an initial injection of government expenditure generates a larger final increase in national income (GDP) through repeated rounds of spending.',
    mechanism:
      'Capital expenditure on roads, ports, and power (1.6x illustrative multiplier here) has a higher multiplier than general administrative spending (0.95x) because it creates construction wages, orders industrial inputs, and lowers future logistics costs.',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Shifting budget composition toward Infrastructure Investment unlocks a 1.6x demand multiplier plus a second-year supply-capacity bonus.';
      }
      const avgInfra = (
        rounds.reduce(
          (sum, r) => sum + (r.policies?.infrastructureInvestment ?? 3.2),
          0
        ) / rounds.length
      ).toFixed(1);
      return `You allocated an average of ${avgInfra}% of GDP to Infrastructure Investment (baseline 3.2%), ${Number(avgInfra) > 3.4 ? 'leveraging strong capital multipliers and productivity spillovers' : 'maintaining cautious capital outlay levels'}.`;
    },
  },
  {
    id: 'government-borrowing',
    title: 'Government Borrowing',
    formulaOrRule: 'Debt Dynamics: ΔDebt ≈ Fiscal Deficit − (Nominal Growth Effect)',
    definition:
      'When tax revenues fall short of public spending, the government finances its fiscal deficit by borrowing from domestic banks, bond markets, and households—adding to accumulated Government Debt.',
    mechanism:
      'Moderate borrowing for productive infrastructure can pay for itself if GDP grows faster than interest costs. However, persistent high deficits (>7.5% of GDP) push up borrowing rates, crowd out private corporate investment, and raise debt-to-GDP.',
    getSimulationConnection: (history) => {
      const rounds = history.filter((r) => r.year > 0);
      if (rounds.length === 0) {
        return 'Public debt begins at 81.5% of GDP. Watch how borrowing in Year 1 & 2 changes interest burdens in Year 3.';
      }
      const latest = rounds[rounds.length - 1];
      const debtChange = (latest.indicators.govDebt - 81.5).toFixed(1);
      return `Government Debt moved from 81.5% to ${latest.indicators.govDebt}% of GDP (${Number(debtChange) > 0 ? '+' : ''}${debtChange} pp) by ${latest.label}.`;
    },
  },
];
