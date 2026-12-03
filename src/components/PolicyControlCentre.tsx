import { ArrowRight, CheckCircle, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { previewBudgetMetrics } from '../simulation/engine';
import { POLICY_SLIDER_CONFIG } from '../simulation/scenarios';
import { PolicyChoices, YearRecord } from '../simulation/types';

interface PolicyControlCentreProps {
  activeYear: 1 | 2 | 3;
  policies: PolicyChoices;
  onChangePolicy: (key: keyof PolicyChoices, value: number) => void;
  onResetSliders: () => void;
  onSubmitYear: () => void;
  pendingOutcome: YearRecord | null;
  onProceedNext: () => void;
  isFinalYearCompleted: boolean;
}

export function PolicyControlCentre({
  activeYear,
  policies,
  onChangePolicy,
  onResetSliders,
  onSubmitYear,
  pendingOutcome,
  onProceedNext,
  isFinalYearCompleted,
}: PolicyControlCentreProps) {
  const preview = previewBudgetMetrics(policies);

  const stanceTone =
    preview.stance === 'Expansionary'
      ? 'text-amber-400'
      : preview.stance === 'Contractionary'
      ? 'text-sky-400'
      : 'text-emerald-400';

  if (pendingOutcome) {
    return (
      <section
        aria-labelledby="outcome-review-heading"
        className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
              <CheckCircle className="h-4 w-4" aria-hidden="true" />
              <span>{pendingOutcome.label} Union Budget Enacted</span>
            </p>
            <h2
              id="outcome-review-heading"
              className="font-display mt-2 text-xl font-semibold text-slate-50"
            >
              {pendingOutcome.label} Economic Outcome: {pendingOutcome.scenarioTitle}
            </h2>
          </div>
          <span className="font-mono-tabular text-xs text-slate-400">
            Net Demand Impulse: {pendingOutcome.netFiscalImpulse >= 0 ? '+' : ''}
            {pendingOutcome.netFiscalImpulse}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200">
          {pendingOutcome.narrativeOutcome}
        </p>

        <div className="mt-4 border-t border-slate-800/80 pt-4">
          <p className="text-xs font-medium text-amber-400">Key Policy Trade-off</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            {pendingOutcome.tradeOffHighlight}
          </p>
        </div>

        {pendingOutcome.policies && (
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-400">Gov. Expenditure</p>
              <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-slate-100">
                {pendingOutcome.policies.govExpenditure.toFixed(1)}% GDP
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Taxation Rate</p>
              <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-slate-100">
                {pendingOutcome.policies.taxationRate.toFixed(1)}% GDP
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Infrastructure</p>
              <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-slate-100">
                {pendingOutcome.policies.infrastructureInvestment.toFixed(1)}% GDP
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Welfare</p>
              <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-slate-100">
                {pendingOutcome.policies.welfareExpenditure.toFixed(1)}% GDP
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onProceedNext}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <span>
              {isFinalYearCompleted
                ? 'View Final Performance Report'
                : `Proceed to Year ${pendingOutcome.year + 1}`}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="policy-control-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="policy-control-heading"
            className="font-display inline-flex items-center gap-2 text-lg font-semibold text-slate-100 sm:text-xl"
          >
            <SlidersHorizontal className="h-5 w-5 text-amber-400" aria-hidden="true" />
            <span>Policy Control Centre · Year {activeYear} Union Budget</span>
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Adjust all four fiscal instruments and review projected budget arithmetic before submitting.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetSliders}
          className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset to Baseline</span>
        </button>
      </div>

      {/* 4 Policy Sliders */}
      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
        {POLICY_SLIDER_CONFIG.map((slider) => {
          const val = policies[slider.key];
          const diffFromBase = val - slider.baseline;
          const sliderId = `slider-${slider.key}`;
          const pct = ((val - slider.min) / (slider.max - slider.min)) * 100;

          return (
            <div key={slider.key} className="flex flex-col justify-between space-y-2.5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <label
                    htmlFor={sliderId}
                    className="block text-sm font-semibold text-slate-100"
                  >
                    {slider.label}
                  </label>
                  <p className="text-xs text-slate-400">{slider.sublabel}</p>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono-tabular text-lg font-semibold text-amber-400">
                    {val.toFixed(1)}%
                  </span>
                  <p className="font-mono-tabular text-[11px] text-slate-400">
                    {diffFromBase >= 0.05
                      ? `+${diffFromBase.toFixed(1)} vs base`
                      : diffFromBase <= -0.05
                      ? `${diffFromBase.toFixed(1)} vs base`
                      : 'At baseline'}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <input
                  id={sliderId}
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={val}
                  onChange={(e) => onChangePolicy(slider.key, parseFloat(e.target.value))}
                  aria-valuetext={`${val.toFixed(1)} ${slider.unit}`}
                  className="policy-slider"
                  style={{
                    background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${pct}%, #1e293b ${pct}%, #1e293b 100%)`,
                  }}
                />
                <div className="font-mono-tabular mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{slider.min.toFixed(1)}%</span>
                  <span>Base {slider.baseline.toFixed(1)}%</span>
                  <span>{slider.max.toFixed(1)}%</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                {slider.effectSummary}
              </p>
            </div>
          );
        })}
      </div>

      {/* Pre-Submission Budget Arithmetic & Action */}
      <div className="mt-6 flex flex-col gap-5 border-t border-slate-800/80 pt-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          <div>
            <p className="text-xs text-slate-400">Total Outlay</p>
            <p className="font-mono-tabular mt-0.5 text-base font-semibold text-slate-100">
              {preview.totalSpending.toFixed(1)}% GDP
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Tax Revenue</p>
            <p className="font-mono-tabular mt-0.5 text-base font-semibold text-slate-100">
              {preview.taxRevenue.toFixed(1)}% GDP
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Projected Gap</p>
            <p
              className={`font-mono-tabular mt-0.5 text-base font-semibold ${
                preview.estimatedPrimaryGap > 6.8
                  ? 'text-rose-400'
                  : preview.estimatedPrimaryGap <= 5.5
                  ? 'text-emerald-400'
                  : 'text-amber-300'
              }`}
            >
              {preview.estimatedPrimaryGap.toFixed(1)}% GDP
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Fiscal Stance</p>
            <p className={`mt-0.5 text-base font-semibold ${stanceTone}`}>
              {preview.stance}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSubmitYear}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          <span>Submit Year {activeYear} Union Budget</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
