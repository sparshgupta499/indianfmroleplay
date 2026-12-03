import { ArrowRight, BookOpen, Landmark } from 'lucide-react';
import { useState } from 'react';
import { BASELINE_INDICATORS, CRISIS_SCENARIOS } from '../simulation/scenarios';

interface LandingPageProps {
  onStartSimulation: () => void;
  onOpenLearningCentre: () => void;
  hasInProgress: boolean;
}

export function LandingPage({
  onStartSimulation,
  onOpenLearningCentre,
  hasInProgress,
}: LandingPageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const baselineCards = [
    {
      label: 'Real GDP Growth',
      value: `${BASELINE_INDICATORS.gdpGrowth}%`,
      context: 'Annual expansion rate',
    },
    {
      label: 'CPI Inflation Rate',
      value: `${BASELINE_INDICATORS.inflation}%`,
      context: 'RBI target band 2%–6%',
    },
    {
      label: 'Unemployment Rate',
      value: `${BASELINE_INDICATORS.unemployment}%`,
      context: 'Urban & rural labour force',
    },
    {
      label: 'Fiscal Deficit',
      value: `${BASELINE_INDICATORS.fiscalDeficit}%`,
      context: 'Share of nominal GDP',
    },
    {
      label: 'Forex Reserves',
      value: `$${BASELINE_INDICATORS.forexReserves}B`,
      context: 'External import buffer',
    },
    {
      label: 'Government Debt',
      value: `${BASELINE_INDICATORS.govDebt}%`,
      context: 'Public debt-to-GDP ratio',
    },
  ];

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Two-Column Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-sm font-medium text-amber-400">
              Class 12 Macroeconomics Simulation · Illustrative Policy Model
            </p>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              India – The Economic Crisis Room
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              An Interactive Economics Simulation for Class 12 Students. Step into
              the role of India’s Finance Minister and steer a fictional Indian
              economy through three consecutive years of supply shocks, global
              energy turbulence, and investment slowdowns.
            </p>

            {/* Role Explanation */}
            <div className="mt-7 rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6">
              <h2 className="font-display text-base font-semibold text-slate-100">
                Your Mandate as Finance Minister
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Before each Union Budget, you will adjust four core fiscal levers—Government
                Expenditure, Taxation Rate, Infrastructure Investment, and Welfare
                Expenditure. Every decision shifts aggregate demand, jobs, consumer
                prices, borrowing, and foreign exchange reserves across a deterministic
                three-year simulation.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Educational Note: Quantitative outcomes come from a simplified,
                internally consistent macroeconomic model built to illustrate Class 12
                fiscal concepts—not an official forecasting engine.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartSimulation}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <span>{hasInProgress ? 'Continue Simulation' : 'Start Simulation'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenLearningCentre}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <BookOpen className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>Open Learning Centre</span>
            </button>
          </div>
        </div>

        {/* Visual Chamber Showcase */}
        <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D182C] lg:col-span-6 lg:min-h-full">
          {!imageFailed ? (
            <>
              <img
                src="/src/assets/images/hero_economic_chamber_1796305182853.jpg"
                alt="Ministry of Finance Economic Command Room briefing chamber"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070D19]/90 via-[#070D19]/25 to-transparent"
              />
            </>
          ) : (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F1E36] via-[#0B1528] to-[#070D19] p-8 text-center">
              <Landmark className="h-12 w-12 text-amber-400" aria-hidden="true" />
              <p className="font-display mt-4 text-lg font-semibold text-slate-100">
                North Block Policy Briefing Chamber
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Three-Year Macroeconomic Command Interface
              </p>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="text-xs font-medium text-amber-300">
              Union Budget Simulation · 3 Fiscal Years
            </p>
            <p className="mt-1 text-sm text-slate-200">
              Balance real GDP growth, RBI inflation tolerance, employment, fiscal
              deficits, and external reserves under sequential shocks.
            </p>
          </div>
        </div>
      </section>

      {/* Initial Economic Situation (Year 0 Baseline) */}
      <section className="mt-12 border-t border-slate-800/80 pt-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-100 sm:text-2xl">
              Initial Economic Situation (Year 0 Baseline)
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Illustrative starting indicators as you take charge of the Ministry of Finance.
            </p>
          </div>
          <span className="text-xs text-slate-400">
            Baseline Outlay: 17.5% of GDP · Tax Receipts: 11.7% of GDP
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {baselineCards.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-4 sm:p-5"
            >
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="font-mono-tabular mt-2 text-2xl font-semibold text-slate-50">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">{item.context}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three-Year Crisis Sequence Overview */}
      <section className="mt-12 border-t border-slate-800/80 pt-10">
        <h2 className="font-display text-xl font-semibold text-slate-100 sm:text-2xl">
          Three-Year Crisis Sequence
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Each round introduces a distinct macroeconomic shock requiring calibrated fiscal trade-offs.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[1, 2, 3].map((yr) => {
            const scenario = CRISIS_SCENARIOS[yr as 1 | 2 | 3];
            return (
              <div
                key={scenario.year}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D182C] p-5 sm:p-6"
              >
                <div>
                  <p className="text-xs font-medium text-amber-400">
                    0{scenario.year}. Year {scenario.year} · {scenario.tag}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-semibold text-slate-100">
                    {scenario.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {scenario.headline}.
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-slate-400">
                  Core dilemma: {scenario.keyChallenge}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
