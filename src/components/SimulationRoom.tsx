import { AlertCircle, BookOpen, RotateCcw } from 'lucide-react';
import { CRISIS_SCENARIOS } from '../simulation/scenarios';
import { PolicyChoices, YearRecord } from '../simulation/types';
import { EconomicDashboard } from './EconomicDashboard';
import { MacroCharts } from './MacroCharts';
import { PolicyControlCentre } from './PolicyControlCentre';

interface SimulationRoomProps {
  activeYear: 1 | 2 | 3;
  history: YearRecord[];
  draftPolicies: PolicyChoices;
  onChangePolicy: (key: keyof PolicyChoices, value: number) => void;
  onResetSliders: () => void;
  onSubmitYear: () => void;
  pendingOutcome: YearRecord | null;
  onProceedNext: () => void;
  onRestartSimulation: () => void;
  onOpenLearningCentre: () => void;
  isCompleted: boolean;
  onOpenReport: () => void;
}

export function SimulationRoom({
  activeYear,
  history,
  draftPolicies,
  onChangePolicy,
  onResetSliders,
  onSubmitYear,
  pendingOutcome,
  onProceedNext,
  onRestartSimulation,
  onOpenLearningCentre,
  isCompleted,
  onOpenReport,
}: SimulationRoomProps) {
  const scenario = CRISIS_SCENARIOS[activeYear];
  const latestRecord = history[history.length - 1];
  const previousRecord =
    history.length >= 2 ? history[history.length - 2] : null;
  const completedRounds = history.filter((r) => r.year > 0);

  const stageSteps = [
    { year: 1, title: 'Year 1 · Food Inflation' },
    { year: 2, title: 'Year 2 · Crude Oil Shock' },
    { year: 3, title: 'Year 3 · Investment Slump' },
  ];

  return (
    <main className="mx-auto max-w-[1360px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Round Progress Bar & Quick Utility Actions */}
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-amber-400">
            Ministry of Finance Command Room · Illustrative Simulation
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            {isCompleted && !pendingOutcome
              ? 'Three-Year Tenure Complete'
              : `Year ${activeYear} Crisis Briefing`}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0A1324] p-1">
            {stageSteps.map((step) => {
              const done = history.some((h) => h.year === step.year);
              const isCurrent = !isCompleted && activeYear === step.year;
              return (
                <span
                  key={step.year}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    isCurrent
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : done
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenLearningCentre}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>Concepts</span>
          </button>

          <button
            type="button"
            onClick={onRestartSimulation}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset All</span>
          </button>
        </div>
      </div>

      {/* Crisis Scenario Briefing (shown during active round before/while adjusting sliders) */}
      {!isCompleted || pendingOutcome ? (
        <section
          aria-labelledby="scenario-heading"
          className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-400">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Year {scenario.year} Macroeconomic Challenge · {scenario.tag}
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Round {scenario.year} of 3
            </span>
          </div>

          <h2
            id="scenario-heading"
            className="font-display mt-2 text-lg font-semibold text-slate-50 sm:text-xl"
          >
            {scenario.title}: {scenario.headline}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {scenario.description}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-rose-400">Policy Dilemma</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {scenario.keyChallenge}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-emerald-400">
                Macroeconomic Consideration
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {scenario.policyHint}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-4 rounded-xl border border-slate-800/90 bg-[#0D182C] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-50">
              All Three Union Budgets Completed
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Inspect your final indicators below or open your full Performance Report for scoring and trade-off feedback.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Open Final Performance Report
          </button>
        </section>
      )}

      {/* 6-Metric Economic Dashboard */}
      <EconomicDashboard
        current={latestRecord.indicators}
        previous={previousRecord ? previousRecord.indicators : null}
        activeYearLabel={latestRecord.label}
      />

      {/* Policy Control Centre (active round or outcome review) */}
      {(!isCompleted || pendingOutcome !== null) && (
        <PolicyControlCentre
          activeYear={activeYear}
          policies={draftPolicies}
          onChangePolicy={onChangePolicy}
          onResetSliders={onResetSliders}
          onSubmitYear={onSubmitYear}
          pendingOutcome={pendingOutcome}
          onProceedNext={onProceedNext}
          isFinalYearCompleted={isCompleted}
        />
      )}

      {/* Dynamic Recharts Trajectory Graphs */}
      <MacroCharts history={history} />

      {/* Completed Years Ledger */}
      {completedRounds.length > 0 && (
        <section
          aria-labelledby="ledger-heading"
          className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6"
        >
          <h2
            id="ledger-heading"
            className="font-display text-lg font-semibold text-slate-100"
          >
            Budget &amp; Outcome Ledger
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Record of enacted fiscal choices and resulting macroeconomic indicators.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 pr-4 font-medium">Year</th>
                  <th className="py-2.5 px-3 font-medium text-right">Gov. Exp</th>
                  <th className="py-2.5 px-3 font-medium text-right">Tax Rate</th>
                  <th className="py-2.5 px-3 font-medium text-right">Infra</th>
                  <th className="py-2.5 px-3 font-medium text-right">Welfare</th>
                  <th className="py-2.5 px-3 font-medium text-right">GDP</th>
                  <th className="py-2.5 px-3 font-medium text-right">Inflation</th>
                  <th className="py-2.5 px-3 font-medium text-right">Unemp.</th>
                  <th className="py-2.5 pl-3 font-medium text-right">Deficit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {completedRounds.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-800/30">
                    <td className="py-3 pr-4 font-medium text-slate-100">
                      {row.label} · {row.scenarioTitle}
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right text-slate-300">
                      {row.policies?.govExpenditure.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right text-slate-300">
                      {row.policies?.taxationRate.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right text-slate-300">
                      {row.policies?.infrastructureInvestment.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right text-slate-300">
                      {row.policies?.welfareExpenditure.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right font-semibold text-emerald-400">
                      {row.indicators.gdpGrowth.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right font-semibold text-amber-400">
                      {row.indicators.inflation.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right text-sky-400">
                      {row.indicators.unemployment.toFixed(1)}%
                    </td>
                    <td className="font-mono-tabular py-3 pl-3 text-right text-rose-400">
                      {row.indicators.fiscalDeficit.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}
