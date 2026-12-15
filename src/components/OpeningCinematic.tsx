import React, { useEffect, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';

interface OpeningCinematicProps {
  hasProgress: boolean;
  onStart: () => void;
  onQuickSkipToHub: () => void;
}

const PROLOGUE_FRAMES = [
  {
    kicker: 'Prologue · I',
    headline: 'You arrive without a map.',
    body: 'Before formulas, headlines, or inherited certainties, a single silence waits underneath everyday noise.',
  },
  {
    kicker: 'Prologue · II',
    headline: 'What does it mean to be human?',
    body: 'Seven interconnected worlds surround a central Crossroads—mirroring psychology, philosophy, society, neuroscience, cosmos, code, and meaning.',
  },
  {
    kicker: 'Prologue · III',
    headline: 'No single answer is forced upon you.',
    body: 'Test arguments, uncover contradictions on your Belief Map, and sharpen the one tool nobody can steal: the ability to ask better questions.',
  },
];

export const OpeningCinematic: React.FC<OpeningCinematicProps> = ({
  hasProgress,
  onStart,
  onQuickSkipToHub,
}) => {
  const [step, setStep] = useState<'prologue' | 'title'>(hasProgress ? 'title' : 'prologue');
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (step === 'prologue') {
          soundEngine.playCue('click');
          if (frameIdx < PROLOGUE_FRAMES.length - 1) {
            setFrameIdx((f) => f + 1);
          } else {
            setStep('title');
          }
        } else {
          soundEngine.playCue('unlock');
          onStart();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [step, frameIdx, onStart]);

  if (step === 'prologue') {
    const current = PROLOGUE_FRAMES[frameIdx];
    return (
      <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="max-w-xl w-full space-y-6">
          <p className="text-xs tracking-[0.22em] uppercase text-violet-300/80 font-medium">
            {current.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-slate-100 leading-tight [text-wrap:balance]">
            {current.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg mx-auto">
            {current.body}
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                soundEngine.playCue('step');
                if (frameIdx < PROLOGUE_FRAMES.length - 1) {
                  setFrameIdx((f) => f + 1);
                } else {
                  setStep('title');
                }
              }}
              className="min-h-[44px] px-7 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {frameIdx < PROLOGUE_FRAMES.length - 1 ? 'Continue' : 'Enter Title'}
            </button>
            <button
              onClick={() => {
                soundEngine.playCue('click');
                setStep('title');
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-700/80 hover:border-slate-500 text-slate-300 text-sm transition-colors cursor-pointer"
            >
              Skip Prologue
            </button>
          </div>
          <p className="text-xs text-slate-500 pt-2">
            Press Enter or Space to advance
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="max-w-2xl w-full flex flex-col items-center space-y-7">
        {/* Bespoke inline SVG Emblem & Title Lockup */}
        <svg
          viewBox="0 0 180 120"
          className="w-40 h-28 text-slate-200"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hcArc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>
          <circle cx="90" cy="60" r="46" fill="none" stroke="url(#hcArc)" strokeWidth="1.4" strokeOpacity="0.6" />
          <circle cx="90" cy="60" r="30" fill="none" stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 4" />
          {/* 7 world nodes arranged symmetrically around the central Crossroads */}
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const angle = (idx * (Math.PI * 2)) / 7 - Math.PI / 2;
            const x = 90 + Math.cos(angle) * 46;
            const y = 60 + Math.sin(angle) * 46;
            return (
              <g key={idx}>
                <line x1="90" y1="60" x2={x} y2={y} stroke="#64748B" strokeWidth="0.7" strokeOpacity="0.55" />
                <circle cx={x} cy={y} r="3.8" fill={idx === 6 ? '#C084FC' : '#60A5FA'} />
              </g>
            );
          })}
          <circle cx="90" cy="60" r="6" fill="#08090D" stroke="#E2E8F0" strokeWidth="1.6" />
          <circle cx="90" cy="60" r="2" fill="#E2E8F0" />
        </svg>

        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-wide text-slate-100 [text-wrap:balance]">
            THE HUMAN CONDITION
          </h1>
          <p className="text-sm sm:text-base text-violet-200/90 tracking-wide">
            Question everything. Understand something. Discover yourself.
          </p>
        </div>

        <p className="text-sm text-slate-400 max-w-md leading-relaxed">
          Explore seven interconnected worlds of psychology, philosophy, civilization, neuroscience, cosmos, code, and existence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto pt-2">
          <button
            onClick={() => {
              soundEngine.playCue('unlock');
              onStart();
            }}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-medium text-sm tracking-wide transition-colors cursor-pointer whitespace-nowrap"
          >
            {hasProgress ? 'Continue Journey' : 'Begin Exploration'}
          </button>
          {hasProgress && (
            <button
              onClick={() => {
                soundEngine.playCue('click');
                onQuickSkipToHub();
              }}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              Open Crossroads
            </button>
          )}
        </div>

        <p className="text-xs text-slate-500 pt-2">
          Click or tap to explore · Enter / Space to begin · Sound &amp; Motion adjustable anytime
        </p>
      </div>
    </div>
  );
};
