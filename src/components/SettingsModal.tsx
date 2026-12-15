import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { progress, updateSettings, resetAllProgress } = useGameStore();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
    >
      <div className="w-full max-w-md bg-[#0e111a] border border-slate-700/80 rounded-xl p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="font-display text-2xl font-semibold text-slate-100">Settings</h2>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-slate-100">Atmospheric Audio</div>
              <div className="text-xs text-slate-400">Procedural world soundscapes &amp; chimes</div>
            </div>
            <button
              onClick={() => updateSettings({ soundEnabled: !progress.settings.soundEnabled })}
              className={`min-h-[40px] px-4 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                progress.settings.soundEnabled
                  ? 'bg-violet-600/20 border-violet-500 text-violet-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              {progress.settings.soundEnabled ? 'Enabled' : 'Muted'}
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <label htmlFor="vol-slider">Sound Volume</label>
              <span className="tabular-nums">{Math.round(progress.settings.volume * 100)}%</span>
            </div>
            <input
              id="vol-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={progress.settings.volume}
              onChange={(e) => updateSettings({ volume: parseFloat(e.target.value) })}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <div>
              <div className="text-sm font-medium text-slate-100">Reduced Motion</div>
              <div className="text-xs text-slate-400">Minimizes particle movement &amp; transitions</div>
            </div>
            <button
              onClick={() => {
                soundEngine.playCue('click');
                updateSettings({ reducedMotion: !progress.settings.reducedMotion });
              }}
              className={`min-h-[40px] px-4 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                progress.settings.reducedMotion
                  ? 'bg-violet-600/20 border-violet-500 text-violet-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              {progress.settings.reducedMotion ? 'On' : 'Off'}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="text-sm font-medium text-slate-100">Save Data</div>
            <p className="text-xs text-slate-400">
              Your Thought Archive, Belief Map, studied philosophers, and world progress save automatically in your browser.
            </p>
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="min-h-[44px] w-full rounded-lg border border-rose-500/40 text-rose-300 hover:bg-rose-500/10 text-xs font-medium transition-colors cursor-pointer"
              >
                Reset All Progress
              </button>
            ) : (
              <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-500/40 space-y-2.5">
                <p className="text-xs text-rose-200">
                  Are you sure? This permanently erases your Thought Archive, Belief Map, and completed chapters.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      resetAllProgress();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="flex-1 min-h-[40px] rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-medium cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 min-h-[40px] rounded border border-slate-700 text-slate-300 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
