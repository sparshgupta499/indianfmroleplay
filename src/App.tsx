import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LearningCentre } from './components/LearningCentre';
import { Navbar } from './components/Navbar';
import { PerformanceReportView } from './components/PerformanceReportView';
import { SimulationRoom } from './components/SimulationRoom';
import { simulateYearOutcome } from './simulation/engine';
import { BASELINE_INDICATORS, BASELINE_POLICIES } from './simulation/scenarios';
import { AppView, PolicyChoices, YearRecord } from './simulation/types';

function createInitialHistory(): YearRecord[] {
  return [
    {
      year: 0,
      label: 'Year 0',
      scenarioTitle: 'Baseline Economy',
      policies: null,
      indicators: { ...BASELINE_INDICATORS },
      netFiscalImpulse: 0,
      narrativeOutcome: 'Initial pre-crisis macroeconomic state.',
      tradeOffHighlight: '',
    },
  ];
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('landing');
  const [history, setHistory] = useState<YearRecord[]>(createInitialHistory);
  const [activeYear, setActiveYear] = useState<1 | 2 | 3>(1);
  const [draftPolicies, setDraftPolicies] = useState<PolicyChoices>({
    ...BASELINE_POLICIES,
  });
  const [pendingOutcome, setPendingOutcome] = useState<YearRecord | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const hasStarted = history.length > 1 || activeView === 'simulation';

  const handleChangePolicy = (key: keyof PolicyChoices, value: number) => {
    setDraftPolicies((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleResetSliders = () => {
    setDraftPolicies({ ...BASELINE_POLICIES });
  };

  const handleSubmitYear = () => {
    if (pendingOutcome || isCompleted) return;

    const latest = history[history.length - 1];
    const outcome = simulateYearOutcome(
      activeYear,
      latest.indicators,
      latest.policies,
      draftPolicies
    );

    setHistory((prev) => [...prev, outcome]);
    setPendingOutcome(outcome);

    if (activeYear === 3) {
      setIsCompleted(true);
    }
  };

  const handleProceedNext = () => {
    if (!pendingOutcome) return;

    if (pendingOutcome.year === 3) {
      setPendingOutcome(null);
      setActiveView('report');
    } else {
      const nextYear = (pendingOutcome.year + 1) as 1 | 2 | 3;
      setActiveYear(nextYear);
      setPendingOutcome(null);
    }
  };

  const handleRestartSimulation = () => {
    setHistory(createInitialHistory());
    setActiveYear(1);
    setDraftPolicies({ ...BASELINE_POLICIES });
    setPendingOutcome(null);
    setIsCompleted(false);
    setActiveView('simulation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartOrRestartFromNav = () => {
    if (hasStarted) {
      handleRestartSimulation();
    } else {
      setActiveView('simulation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="navy-command-bg flex min-h-screen flex-col text-slate-100">
      <Navbar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        hasStarted={hasStarted}
        isCompleted={isCompleted}
        onStartOrRestart={handleStartOrRestartFromNav}
      />

      <div className="flex-1">
        {activeView === 'landing' && (
          <LandingPage
            onStartSimulation={() => {
              setActiveView('simulation');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLearningCentre={() => {
              setActiveView('learning');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            hasInProgress={history.length > 1}
          />
        )}

        {activeView === 'simulation' && (
          <SimulationRoom
            activeYear={activeYear}
            history={history}
            draftPolicies={draftPolicies}
            onChangePolicy={handleChangePolicy}
            onResetSliders={handleResetSliders}
            onSubmitYear={handleSubmitYear}
            pendingOutcome={pendingOutcome}
            onProceedNext={handleProceedNext}
            onRestartSimulation={handleRestartSimulation}
            onOpenLearningCentre={() => {
              setActiveView('learning');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            isCompleted={isCompleted}
            onOpenReport={() => {
              setActiveView('report');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'learning' && (
          <LearningCentre
            history={history}
            onGoToSimulation={() => {
              setActiveView('simulation');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            isCompleted={isCompleted}
          />
        )}

        {activeView === 'report' && (
          <PerformanceReportView
            history={history}
            isCompleted={isCompleted}
            onBackToSimulation={() => {
              setActiveView('simulation');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRestartSimulation={handleRestartSimulation}
            onOpenLearningCentre={() => {
              setActiveView('learning');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>

      <footer className="mt-14 border-t border-slate-800/80 bg-[#060B15]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            India – The Economic Crisis Room · Illustrative Class 12 Macroeconomics Simulation
          </p>
          <p>
            Simulated educational figures only · Not a real-world econometric forecast
          </p>
        </div>
      </footer>
    </div>
  );
}
