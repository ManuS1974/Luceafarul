import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Moon, Sun } from 'lucide-react';
import { EminescuSignatureSvg, MoonAndStarSvg } from './RomanticMotifs';

const ACCESS_CODE = 'Luceafăr00';
const STORAGE_KEY = 'luceafarul_class_unlocked';

export function readInitialUnlockState(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function saveUnlockState(): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignore storage restrictions inside sandboxed iframes
  }
}

interface AccessGateProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onUnlock: () => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({ isDark, onToggleTheme, onUnlock }) => {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim() === ACCESS_CODE) {
      saveUnlockState();
      setError('');
      onUnlock();
      return;
    }
    setError('Cod de acces incorect. Verificați diacriticele și majuscula.');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-gradient-to-b from-[#FAF7F0] to-[#EFE8DA] dark:from-[#0B111E] dark:to-[#101829] text-stone-900 dark:text-slate-100 relative transition-colors duration-200">
      <div className="fixed top-4 right-4 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Mod luminos' : 'Mod nocturn'}
          aria-label={isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
          className="p-2.5 border border-stone-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-stone-800 dark:text-amber-300 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-7 sm:p-9 shadow-lg text-center">
        <div className="flex items-center justify-center gap-3 text-amber-800 dark:text-amber-400 mb-3">
          <span className="h-px w-10 bg-amber-800/40 dark:bg-amber-400/40" />
          <MoonAndStarSvg className="w-7 h-7" />
          <span className="h-px w-10 bg-amber-800/40 dark:bg-amber-400/40" />
        </div>

        <h1
          className="font-display italic font-bold text-stone-950 dark:text-amber-50 leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.6rem, 5vw, 3.6rem)' }}
        >
          Luceafărul
        </h1>
        <p className="mt-1.5 text-sm font-semibold text-stone-700 dark:text-amber-200/90 text-right pr-4">
          M. Eminescu
        </p>

        <div className="mt-3 flex justify-center">
          <EminescuSignatureSvg className="h-11 w-auto opacity-90" />
        </div>

        <div className="mt-6 pt-5 border-t border-stone-200 dark:border-slate-800">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-stone-800 dark:text-amber-100 mb-3">
            <Lock className="w-4 h-4 text-amber-800 dark:text-amber-400" />
            <span>Acces pentru lecția clasei</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
            <div className="relative">
              <input
                type={showCode ? 'text' : 'password'}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Introduceți codul de acces"
                aria-label="Cod de acces pentru lecția clasei"
                autoComplete="off"
                autoFocus
                className="w-full px-3.5 py-2.5 pr-11 text-[15px] bg-[#FAF7F0] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 text-stone-950 dark:text-slate-100 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-700 dark:focus:ring-amber-400"
              />
              <button
                type="button"
                onClick={() => setShowCode((prev) => !prev)}
                aria-label={showCode ? 'Ascunde codul' : 'Arată codul'}
                title={showCode ? 'Ascunde codul' : 'Arată codul'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-amber-200 cursor-pointer"
              >
                {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-700 dark:text-rose-300 font-medium text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-[15px] font-semibold bg-stone-900 dark:bg-amber-500 text-stone-50 dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer"
            >
              Deschide lecția
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
