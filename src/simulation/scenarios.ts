import { CrisisScenario, EconomicIndicators, PolicyChoices } from './types';

export const BASELINE_INDICATORS: EconomicIndicators = {
  gdpGrowth: 6.8,
  inflation: 5.4,
  unemployment: 7.2,
  fiscalDeficit: 5.8,
  forexReserves: 620,
  govDebt: 81.5,
};

export const BASELINE_POLICIES: PolicyChoices = {
  govExpenditure: 11.5,
  taxationRate: 11.7,
  infrastructureInvestment: 3.2,
  welfareExpenditure: 2.8,
};

export const POLICY_SLIDER_CONFIG = [
  {
    key: 'govExpenditure' as const,
    label: 'Government Expenditure',
    sublabel: 'Core administration, defence & public services',
    min: 8.5,
    max: 15.5,
    step: 0.2,
    unit: '% of GDP',
    baseline: BASELINE_POLICIES.govExpenditure,
    effectSummary: 'Boosts aggregate demand quickly; widens fiscal deficit directly.',
  },
  {
    key: 'taxationRate' as const,
    label: 'Taxation Rate',
    sublabel: 'Direct & indirect tax revenue ratio',
    min: 8.0,
    max: 16.0,
    step: 0.2,
    unit: '% of GDP',
    baseline: BASELINE_POLICIES.taxationRate,
    effectSummary: 'Narrows fiscal deficit & cools inflation; reduces disposable income.',
  },
  {
    key: 'infrastructureInvestment' as const,
    label: 'Infrastructure Investment',
    sublabel: 'Capital outlay on highways, rail, power & logistics',
    min: 1.5,
    max: 6.0,
    step: 0.1,
    unit: '% of GDP',
    baseline: BASELINE_POLICIES.infrastructureInvestment,
    effectSummary: 'Highest multiplier (1.6x); creates jobs & eases future supply bottlenecks.',
  },
  {
    key: 'welfareExpenditure' as const,
    label: 'Welfare Expenditure',
    sublabel: 'Food subsidies, rural jobs & household transfers',
    min: 1.5,
    max: 5.5,
    step: 0.1,
    unit: '% of GDP',
    baseline: BASELINE_POLICIES.welfareExpenditure,
    effectSummary: 'Protects vulnerable households & employment; adds consumption demand.',
  },
];

export const CRISIS_SCENARIOS: Record<1 | 2 | 3, CrisisScenario> = {
  1: {
    year: 1,
    title: 'Food Inflation & Employment Squeeze',
    tag: 'Supply-Side & Labour Market Shock',
    headline: 'Erratic monsoons trigger food inflation while youth unemployment rises',
    description:
      'Delayed monsoon rains across northern and central agricultural belts have reduced pulse, vegetable, and grain output, pushing Consumer Price Index (CPI) food prices sharply higher. Simultaneously, slower rural hiring and sluggish urban manufacturing absorption have elevated unemployment.',
    keyChallenge:
      'Cutting spending aggressively will cool demand-pull inflation but risks deepening job losses; heavy consumption stimulus can fuel prices even further.',
    policyHint:
      'Targeted welfare protects low-income households while capital expenditure eases supply-chain bottlenecks without excessive short-term consumption overheating.',
    shocks: {
      growth: -0.5,
      inflation: 1.8,
      unemployment: 0.7,
      forex: -8,
      fiscal: 0.15,
    },
  },
  2: {
    year: 2,
    title: 'International Crude Oil Price Shock',
    tag: 'External Sector & Cost-Push Shock',
    headline: 'Global crude oil surges past $105/barrel, straining import bills and prices',
    description:
      'Geopolitical disruptions in major oil-producing corridors have triggered a sharp spike in global crude prices. Because India imports over 85% of its crude oil requirements, the import bill surges—draining foreign exchange reserves while raising freight, fuel, and industrial input costs across the economy.',
    keyChallenge:
      'Cost-push inflation threatens RBI’s 6% upper tolerance limit while high fiscal deficits risk widening the Current Account Deficit and depleting forex reserves.',
    policyHint:
      'Disciplined fiscal balance and tax revenue mobilization help contain import demand and defend foreign exchange reserves while protecting productive capital projects.',
    shocks: {
      growth: -1.1,
      inflation: 2.3,
      unemployment: 0.5,
      forex: -42,
      fiscal: 0.25,
    },
  },
  3: {
    year: 3,
    title: 'Recession & Private Investment Slowdown',
    tag: 'Aggregate Demand & Capex Slump',
    headline: 'Global slowdown dampens exports and private corporate investment',
    description:
      'Tighter global financial conditions and weakened external export demand have caused domestic private firms to defer new factory expansions. Aggregate demand is softening, threatening a sharper downturn in GDP growth and rising structural unemployment unless counter-cyclical policy steps in.',
    keyChallenge:
      'Excessive austerity during an investment slump risks a deeper recession, while reckless deficits when public debt is elevated can trigger crowding-out of private credit.',
    policyHint:
      'Counter-cyclical infrastructure investment carries the highest fiscal multiplier and crowds in private sector confidence during a downturn.',
    shocks: {
      growth: -2.0,
      inflation: -0.9,
      unemployment: 1.2,
      forex: -10,
      fiscal: 0.3,
    },
  },
};
