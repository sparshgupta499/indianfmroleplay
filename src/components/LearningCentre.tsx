import { ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { ECONOMIC_CONCEPTS } from '../simulation/concepts';
import { YearRecord } from '../simulation/types';

interface LearningCentreProps {
  history: YearRecord[];
  onGoToSimulation: () => void;
  isCompleted: boolean;
}

export function LearningCentre({
  history,
  onGoToSimulation,
  isCompleted,
}: LearningCentreProps) {
  const [selectedId, setSelectedId] = useState<string>(ECONOMIC_CONCEPTS[0].id);
  const selectedConcept =
    ECONOMIC_CONCEPTS.find((c) => c.id === selectedId) ?? ECONOMIC_CONCEPTS[0];

  const completedRounds = history.filter((r) => r.year > 0).length;

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-medium text-amber-400">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Class 12 Macroeconomics Reference · Connected to Your Simulation</span>
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Economic Policy Learning Centre
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
            Explore seven foundational concepts from Class 12 Indian Economic
            Development and Macroeconomics, paired directly with your enacted
            Union Budget decisions ({completedRounds} of 3 years simulated).
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToSimulation}
          className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 sm:self-auto"
        >
          <span>{isCompleted ? 'Back to Crisis Room' : 'Apply in Crisis Room'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Two-Zone Concept Explorer */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Concept Selector List */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-2">
            {ECONOMIC_CONCEPTS.map((concept, idx) => {
              const active = concept.id === selectedConcept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => setSelectedId(concept.id)}
                  className={`flex min-h-[46px] w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    active
                      ? 'bg-slate-800/90 text-amber-400'
                      : 'text-slate-300 hover:bg-slate-800/40 hover:text-slate-100'
                  }`}
                >
                  <span>
                    0{idx + 1}. {concept.title}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Selected Concept Detailed Explanation + Live Simulation Link */}
        <section
          aria-live="polite"
          className="rounded-xl border border-slate-800/90 bg-[#0D182C] p-6 sm:p-8 lg:col-span-8"
        >
          <p className="text-xs font-medium text-amber-400">
            Core Concept · Class 12 Macroeconomics
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-50">
            {selectedConcept.title}
          </h2>

          <div className="mt-4 rounded-lg border border-slate-800 bg-[#08101F] px-4 py-3">
            <p className="font-mono-tabular text-xs font-medium text-amber-300 sm:text-sm">
              {selectedConcept.formulaOrRule}
            </p>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                Definition
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {selectedConcept.definition}
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                How It Operates in the Economy
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedConcept.mechanism}
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <h3 className="text-xs font-semibold tracking-wide text-emerald-400">
                Link to Your Simulation Decisions
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-100 sm:text-base">
                {selectedConcept.getSimulationConnection(history)}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Quick All-Concepts Overview Grid below for fast scanning/printing */}
      <section className="mt-10 border-t border-slate-800/80 pt-8">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          All Seven Concepts at a Glance
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ECONOMIC_CONCEPTS.map((concept) => (
            <button
              key={concept.id}
              type="button"
              onClick={() => {
                setSelectedId(concept.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                concept.id === selectedConcept.id
                  ? 'border-amber-500/60 bg-[#11203A]'
                  : 'border-slate-800/90 bg-[#0D182C] hover:border-slate-700'
              }`}
            >
              <h3 className="font-display text-base font-semibold text-slate-100">
                {concept.title}
              </h3>
              <p className="font-mono-tabular mt-1 text-xs text-amber-400">
                {concept.formulaOrRule}
              </p>
              <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-300">
                {concept.getSimulationConnection(history)}
              </p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
