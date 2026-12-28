import { useEffect, useState } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface SlotWordmarkProps {
  primaryWord: string;
  secondaryWord: string;
  toggleAriaLabel: string;
}

export function SlotWordmark({
  primaryWord,
  secondaryWord,
  toggleAriaLabel,
}: SlotWordmarkProps) {
  const reduced = useReducedMotionPref();
  const words = [primaryWord, secondaryWord] as const;
  const [mode, setMode] = useState<0 | 1>(0);
  const [leavingMode, setLeavingMode] = useState<0 | 1 | null>(null);
  const [entered, setEntered] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setEntered(true);
      return;
    }
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setEntered(true));
    });
    return () => window.cancelAnimationFrame(id);
  }, [reduced]);

  const handleToggle = () => {
    const next: 0 | 1 = mode === 0 ? 1 : 0;
    if (reduced) {
      setMode(next);
      return;
    }
    setLeavingMode(mode);
    setMode(next);
    window.setTimeout(() => {
      setLeavingMode((curr) => (curr !== next ? null : curr));
    }, 850);
  };

  const renderWordRow = (word: string, state: 'active' | 'leaving', keyPrefix: string) => {
    const chars = Array.from(word);
    const splitIndex = 4;

    return (
      <span
        key={keyPrefix}
        aria-hidden="true"
        className={`flex justify-center whitespace-nowrap select-none ${
          state === 'leaving' ? 'pointer-events-none absolute inset-x-0 top-0' : 'relative'
        }`}
      >
        {chars.map((char, idx) => {
          const isAccentHalf = idx < splitIndex;
          const translateClass =
            state === 'leaving'
              ? '-translate-y-[108%]'
              : entered
                ? 'translate-y-0'
                : 'translate-y-[108%]';
          const delayMs = state === 'leaving' ? idx * 30 : (leavingMode !== null ? 70 : 20) + idx * 38;

          return (
            <span
              key={`${keyPrefix}-${idx}`}
              data-hero-port={isAccentHalf ? '' : undefined}
              data-hero-folio={!isAccentHalf ? '' : undefined}
              className="inline-block h-[0.9em] overflow-hidden px-[0.008em]"
            >
              <i
                style={reduced ? undefined : { transitionDelay: `${delayMs}ms` }}
                className={`block not-italic transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] hover:-translate-y-[3.5%] ${translateClass} ${
                  isAccentHalf
                    ? 'bg-gradient-to-b from-[var(--accent)] via-[var(--accent)]/72 to-[var(--accent)]/12 bg-clip-text text-transparent'
                    : 'bg-gradient-to-b from-[var(--folio)] via-[var(--folio)]/88 to-[var(--folio)]/16 bg-clip-text text-transparent'
                }`}
              >
                {char}
              </i>
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`${toggleAriaLabel}: ${words[mode]}`}
      data-cursor-big
      className="pointer-events-auto relative block appearance-none border-0 bg-transparent p-0 font-display text-[clamp(2.75rem,18.2vw,17rem)] leading-[0.86] uppercase focus-visible:rounded-2xl"
    >
      {leavingMode !== null &&
        leavingMode !== mode &&
        renderWordRow(words[leavingMode], 'leaving', `leave-${leavingMode}`)}
      {renderWordRow(words[mode], 'active', `active-${mode}`)}
    </button>
  );
}
