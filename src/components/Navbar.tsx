import { Menu, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { AppView } from '../simulation/types';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  hasStarted: boolean;
  isCompleted: boolean;
  onStartOrRestart: () => void;
}

export function Navbar({
  activeView,
  onNavigate,
  hasStarted,
  isCompleted,
  onStartOrRestart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'landing', label: 'Overview' },
    { id: 'simulation', label: 'Crisis Room' },
    { id: 'learning', label: 'Learning Centre' },
    { id: 'report', label: isCompleted ? 'Final Report' : 'Report' },
  ];

  const handleNavClick = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070D19]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('landing')}
          className="font-display text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 sm:text-lg"
        >
          India · Economic Crisis Room
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 ${
                  isActive
                    ? 'text-amber-400'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-amber-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onStartOrRestart();
              setMobileMenuOpen(false);
            }}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            {hasStarted ? (
              <>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Restart Simulation</span>
              </>
            ) : (
              <span>Start Simulation</span>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 hover:bg-slate-800/70 md:hidden focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800/80 bg-[#0A1324] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-800/80 text-amber-400'
                      : 'text-slate-300 hover:bg-slate-800/40 hover:text-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'report' && !isCompleted && (
                    <span className="text-xs text-slate-500">After Year 3</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onStartOrRestart();
                setMobileMenuOpen(false);
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              {hasStarted ? (
                <>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Restart Simulation</span>
                </>
              ) : (
                <span>Start Simulation</span>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
