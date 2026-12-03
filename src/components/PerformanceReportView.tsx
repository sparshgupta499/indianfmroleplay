import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { generatePerformanceReport } from '../simulation/engine';
import { BASELINE_INDICATORS } from '../simulation/scenarios';
import { YearRecord } from '../simulation/types';
import { MacroCharts } from './MacroCharts';

interface PerformanceReportViewProps {
  history: YearRecord[];
  isCompleted: boolean;
  onBackToSimulation: () => void;
  onRestartSimulation: () => void;
  onOpenLearningCentre: () => void;
}

export function PerformanceReportView({
  history,
  isCompleted,
  onBackToSimulation,
  onRestartSimulation,
  onOpenLearningCentre,
}: PerformanceReportViewProps) {
  const completedCount = history.filter((h) => h.year > 0).length;

  if (!isCompleted) {
    return (
      <main className="mx-auto max-w-[920px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-8 text-center">
          <Award className="mx-auto h-10 w-10 text-amber-400" aria-hidden="true" />
          <h1 className="font-display mt-4 text-2xl font-bold text-slate-50">
            Final Performance Report Unlocks After Year 3
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
            You have completed {completedCount} of 3 simulated fiscal years. Finish all
            three crisis budgets in the Crisis Room to generate your final score,
            strengths &amp; weaknesses, and macroeconomic trade-off evaluation.
          </p>
          <button
            type="button"
            onClick={onBackToSimulation}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Crisis Room</span>
          </button>
        </div>
      </main>
    );
  }

  const report = generatePerformanceReport(history);
  const finalIndicators = history[history.length - 1].indicators;

  const comparisonRows = [
    {
      label: 'Real GDP Growth',
      start: `${BASELINE_INDICATORS.gdpGrowth.toFixed(1)}%`,
      end: `${finalIndicators.gdpGrowth.toFixed(1)}%`,
      delta: `${finalIndicators.gdpGrowth - BASELINE_INDICATORS.gdpGrowth >= 0 ? '+' : ''}${(
        finalIndicators.gdpGrowth - BASELINE_INDICATORS.gdpGrowth
      ).toFixed(1)} pp`,
      favorable: finalIndicators.gdpGrowth >= 6.2,
    },
    {
      label: 'CPI Inflation Rate',
      start: `${BASELINE_INDICATORS.inflation.toFixed(1)}%`,
      end: `${finalIndicators.inflation.toFixed(1)}%`,
      delta: `${finalIndicators.inflation - BASELINE_INDICATORS.inflation >= 0 ? '+' : ''}${(
        finalIndicators.inflation - BASELINE_INDICATORS.inflation
      ).toFixed(1)} pp`,
      favorable: finalIndicators.inflation >= 3.0 && finalIndicators.inflation <= 6.0,
    },
    {
      label: 'Unemployment Rate',
      start: `${BASELINE_INDICATORS.unemployment.toFixed(1)}%`,
      end: `${finalIndicators.unemployment.toFixed(1)}%`,
      delta: `${finalIndicators.unemployment - BASELINE_INDICATORS.unemployment >= 0 ? '+' : ''}${(
        finalIndicators.unemployment - BASELINE_INDICATORS.unemployment
      ).toFixed(1)} pp`,
      favorable: finalIndicators.unemployment <= BASELINE_INDICATORS.unemployment,
    },
    {
      label: 'Fiscal Deficit (% of GDP)',
      start: `${BASELINE_INDICATORS.fiscalDeficit.toFixed(1)}%`,
      end: `${finalIndicators.fiscalDeficit.toFixed(1)}%`,
      delta: `${finalIndicators.fiscalDeficit - BASELINE_INDICATORS.fiscalDeficit >= 0 ? '+' : ''}${(
        finalIndicators.fiscalDeficit - BASELINE_INDICATORS.fiscalDeficit
      ).toFixed(1)} pp`,
      favorable: finalIndicators.fiscalDeficit <= 5.8,
    },
    {
      label: 'Foreign Exchange Reserves',
      start: `$${BASELINE_INDICATORS.forexReserves}B`,
      end: `$${finalIndicators.forexReserves}B`,
      delta: `${finalIndicators.forexReserves - BASELINE_INDICATORS.forexReserves >= 0 ? '+' : ''}$${
        finalIndicators.forexReserves - BASELINE_INDICATORS.forexReserves
      }B`,
      favorable: finalIndicators.forexReserves >= 540,
    },
    {
      label: 'Government Debt (% of GDP)',
      start: `${BASELINE_INDICATORS.govDebt.toFixed(1)}%`,
      end: `${finalIndicators.govDebt.toFixed(1)}%`,
      delta: `${finalIndicators.govDebt - BASELINE_INDICATORS.govDebt >= 0 ? '+' : ''}${(
        finalIndicators.govDebt - BASELINE_INDICATORS.govDebt
      ).toFixed(1)} pp`,
      favorable: finalIndicators.govDebt <= 84.5,
    },
  ];

  return (
    <main className="mx-auto max-w-[1360px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Score Summary */}
      <section className="flex flex-col gap-6 rounded-xl border border-slate-800/90 bg-[#0D182C] p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-amber-400">
            Three-Year Macroeconomic Performance Report · Illustrative Evaluation
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-bold text-slate-50 sm:text-3xl">
            {report.gradeLabel}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            This assessment summarizes your policy stewardship across food inflation,
            the global crude oil shock, and the private investment slowdown.
          </p>
        </div>

        <div className="flex items-center gap-6 border-t border-slate-800/80 pt-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <div>
            <p className="text-xs text-slate-400">Overall Policy Score</p>
            <p className="font-mono-tabular mt-1 text-4xl font-bold text-amber-400">
              {report.totalScore}
              <span className="text-lg font-medium text-slate-400"> / 100</span>
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onRestartSimulation}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Run Again</span>
            </button>
            <button
              type="button"
              onClick={onOpenLearningCentre}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>Review Concepts</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Evaluation Pillars */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {report.pillars.map((pillar) => {
          const pct = Math.round((pillar.score / pillar.maxScore) * 100);
          return (
            <div
              key={pillar.name}
              className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-sm font-semibold text-slate-100">
                  {pillar.name}
                </h2>
                <span className="font-mono-tabular text-sm font-semibold text-amber-400">
                  {pillar.score}/{pillar.maxScore}
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${
                    pct >= 72
                      ? 'bg-emerald-400'
                      : pct >= 52
                      ? 'bg-amber-400'
                      : 'bg-rose-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs text-slate-400">{pillar.summary}</p>
            </div>
          );
        })}
      </section>

      {/* Final Economic Indicators Comparison & Strengths/Weaknesses */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Final Economic Indicators (Year 0 vs. Year 3)
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400">
                  <th className="py-2.5 pr-3 font-medium">Indicator</th>
                  <th className="py-2.5 px-3 text-right font-medium">Year 0</th>
                  <th className="py-2.5 px-3 text-right font-medium">Year 3</th>
                  <th className="py-2.5 pl-3 text-right font-medium">Net Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-3 pr-3 font-medium text-slate-200">
                      {row.label}
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right text-slate-400">
                      {row.start}
                    </td>
                    <td className="font-mono-tabular py-3 px-3 text-right font-semibold text-slate-50">
                      {row.end}
                    </td>
                    <td
                      className={`font-mono-tabular py-3 pl-3 text-right font-medium ${
                        row.favorable ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {row.delta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-5 rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6 lg:col-span-6">
          <div>
            <h2 className="font-display inline-flex items-center gap-2 text-base font-semibold text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Policy Strengths</span>
            </h2>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-200">
              {report.strengths.map((item) => (
                <li key={item} className="border-b border-slate-800/60 pb-2 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-800/80 pt-4">
            <h2 className="font-display inline-flex items-center gap-2 text-base font-semibold text-rose-400">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Areas of Strain &amp; Vulnerability</span>
            </h2>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-200">
              {report.weaknesses.map((item) => (
                <li key={item} className="border-b border-slate-800/60 pb-2 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Economic Trade-offs Explanation */}
      <section className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Understanding Your Macroeconomic Trade-offs
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          How Class 12 fiscal principles shaped your three-year outcomes
        </p>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          {report.tradeOffAnalysis.map((paragraph, index) => (
            <div
              key={index}
              className="border-t border-slate-800/80 pt-3 text-sm leading-relaxed text-slate-300"
            >
              {paragraph}
            </div>
          ))}
        </div>
      </section>

      {/* Final 3-Year Trajectory Graphs */}
      <MacroCharts history={history} />
    </main>
  );
}
