import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Minus,
} from 'lucide-react';
import { EconomicIndicators } from '../simulation/types';

interface EconomicDashboardProps {
  current: EconomicIndicators;
  previous: EconomicIndicators | null;
  activeYearLabel: string;
}

interface IndicatorCardSpec {
  key: keyof EconomicIndicators;
  label: string;
  unit: string;
  format: (v: number) => string;
  benchmark: string;
  higherIsBetter: boolean | 'band';
  evaluateStatus: (v: number) => {
    text: string;
    tone: 'positive' | 'caution' | 'negative';
  };
}

const INDICATOR_SPECS: IndicatorCardSpec[] = [
  {
    key: 'gdpGrowth',
    label: 'Real GDP Growth Rate',
    unit: '%',
    format: (v) => `${v.toFixed(1)}%`,
    benchmark: 'Target: 6.5% – 8.0%',
    higherIsBetter: true,
    evaluateStatus: (v) => {
      if (v >= 6.4) return { text: 'Strong Growth', tone: 'positive' };
      if (v >= 5.2) return { text: 'Moderate Pace', tone: 'caution' };
      return { text: 'Slowdown Risk', tone: 'negative' };
    },
  },
  {
    key: 'inflation',
    label: 'CPI Inflation Rate',
    unit: '%',
    format: (v) => `${v.toFixed(1)}%`,
    benchmark: 'RBI Band: 2.0% – 6.0%',
    higherIsBetter: 'band',
    evaluateStatus: (v) => {
      if (v >= 3.0 && v <= 6.0) return { text: 'Within RBI Band', tone: 'positive' };
      if (v > 6.0 && v <= 7.2) return { text: 'Above Target', tone: 'caution' };
      if (v < 3.0) return { text: 'Low Demand', tone: 'caution' };
      return { text: 'High Inflation', tone: 'negative' };
    },
  },
  {
    key: 'unemployment',
    label: 'Unemployment Rate',
    unit: '%',
    format: (v) => `${v.toFixed(1)}%`,
    benchmark: 'Baseline: 7.2%',
    higherIsBetter: false,
    evaluateStatus: (v) => {
      if (v <= 6.8) return { text: 'Improving Jobs', tone: 'positive' };
      if (v <= 7.8) return { text: 'Contained', tone: 'caution' };
      return { text: 'Labour Strain', tone: 'negative' };
    },
  },
  {
    key: 'fiscalDeficit',
    label: 'Fiscal Deficit (% of GDP)',
    unit: '%',
    format: (v) => `${v.toFixed(1)}%`,
    benchmark: 'FRBM Path: ≤ 4.5%–5.5%',
    higherIsBetter: false,
    evaluateStatus: (v) => {
      if (v <= 5.5) return { text: 'Disciplined', tone: 'positive' };
      if (v <= 6.8) return { text: 'Elevated Gap', tone: 'caution' };
      return { text: 'Deficit Strain', tone: 'negative' };
    },
  },
  {
    key: 'forexReserves',
    label: 'Foreign Exchange Reserves',
    unit: '$B',
    format: (v) => `$${Math.round(v)}B`,
    benchmark: 'Adequacy Buffer: ≥ $550B',
    higherIsBetter: true,
    evaluateStatus: (v) => {
      if (v >= 560) return { text: 'Strong Buffer', tone: 'positive' };
      if (v >= 490) return { text: 'Watchful', tone: 'caution' };
      return { text: 'External Pressure', tone: 'negative' };
    },
  },
  {
    key: 'govDebt',
    label: 'Government Debt (% of GDP)',
    unit: '%',
    format: (v) => `${v.toFixed(1)}%`,
    benchmark: 'Baseline: 81.5% of GDP',
    higherIsBetter: false,
    evaluateStatus: (v) => {
      if (v <= 82.0) return { text: 'Sustainable', tone: 'positive' };
      if (v <= 86.0) return { text: 'Rising Burden', tone: 'caution' };
      return { text: 'High Debt Load', tone: 'negative' };
    },
  },
];

export function EconomicDashboard({
  current,
  previous,
  activeYearLabel,
}: EconomicDashboardProps) {
  return (
    <section aria-labelledby="dashboard-heading">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="dashboard-heading"
            className="font-display text-lg font-semibold text-slate-100 sm:text-xl"
          >
            Macroeconomic Indicators
          </h2>
          <p className="text-xs text-slate-400">
            Showing {activeYearLabel} outcomes · Illustrative Indian economy model
          </p>
        </div>
        <span className="text-xs text-slate-400">
          All figures tabular &amp; rounded to 1 decimal place
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INDICATOR_SPECS.map((spec) => {
          const val = current[spec.key];
          const prevVal = previous ? previous[spec.key] : null;
          const delta = prevVal !== null ? val - prevVal : null;
          const status = spec.evaluateStatus(val);

          const toneClass =
            status.tone === 'positive'
              ? 'text-emerald-400'
              : status.tone === 'caution'
              ? 'text-amber-400'
              : 'text-rose-400';

          const StatusIcon =
            status.tone === 'positive'
              ? CheckCircle2
              : AlertTriangle;

          const formattedDelta =
            delta === null
              ? null
              : spec.key === 'forexReserves'
              ? `${delta >= 0 ? '+' : ''}${Math.round(delta)}B`
              : `${delta >= 0 ? '+' : ''}${delta.toFixed(1)} pp`;

          let deltaColor = 'text-slate-400';
          if (delta !== null && Math.abs(delta) >= 0.05) {
            if (spec.higherIsBetter === true) {
              deltaColor = delta > 0 ? 'text-emerald-400' : 'text-rose-400';
            } else if (spec.higherIsBetter === false) {
              deltaColor = delta < 0 ? 'text-emerald-400' : 'text-rose-400';
            } else {
              // Band for inflation: moving toward 4.5% is positive
              const distNow = Math.abs(val - 4.5);
              const distPrev = prevVal !== null ? Math.abs(prevVal - 4.5) : distNow;
              deltaColor = distNow <= distPrev ? 'text-emerald-400' : 'text-rose-400';
            }
          }

          return (
            <div
              key={spec.key}
              className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 transition-colors hover:border-slate-700/90"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-medium text-slate-300">{spec.label}</p>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${toneClass}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{status.text}</span>
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-3">
                <p className="font-mono-tabular text-3xl font-semibold tracking-tight text-slate-50">
                  {spec.format(val)}
                </p>

                {formattedDelta !== null ? (
                  <span
                    className={`font-mono-tabular inline-flex items-center gap-1 text-xs font-medium ${deltaColor}`}
                  >
                    {delta! > 0.05 ? (
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : delta! < -0.05 ? (
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{formattedDelta} vs prior</span>
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">Year 0 baseline</span>
                )}
              </div>

              <p className="mt-2.5 border-t border-slate-800/70 pt-2.5 text-xs text-slate-400">
                {spec.benchmark}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
