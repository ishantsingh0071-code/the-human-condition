import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { CharacterProfile } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

interface DialogueModalProps {
  character: CharacterProfile;
  onClose: () => void;
}

export const DialogueModal: React.FC<DialogueModalProps> = ({ character, onClose }) => {
  const { progress, addBeliefNode, unlockClue, updateCharacterInteraction, addReflection } = useGameStore();
  const [nodeId, setNodeId] = useState<string>('start');
  const [showProfile, setShowProfile] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const node = character.dialogues[nodeId];

  const handleChoice = (choiceIdx: number) => {
    if (!node) return;
    const ch = node.choices[choiceIdx];
    soundEngine.playCue('step');

    if (ch.beliefStance) {
      addBeliefNode({
        ...ch.beliefStance,
        worldId: character.homeWorld,
      });
    }
    if (ch.unlocksClueId) {
      unlockClue(ch.unlocksClueId);
    }
    updateCharacterInteraction(character.id, ch.affinityDelta || 1, ch.nextId === null);

    if (ch.nextId && character.dialogues[ch.nextId]) {
      setNodeId(ch.nextId);
    } else {
      onClose();
    }
  };

  const handleAskCharacterAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || aiLoading) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/socratic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'character',
          characterName: `${character.name} (${character.title})`,
          characterPersona: `${character.personality} Beliefs: ${character.beliefs.join(' ')}`,
          userMessage: aiQuestion.trim(),
          stage: progress.stage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Socratic dialogue service unavailable right now.');
      } else {
        setAiReply(data.reply);
        addReflection(`Conversation with ${character.name}`, `Q: ${aiQuestion.trim()}\nResponse insight: ${data.reply}`, character.homeWorld, [character.title]);
        setAiQuestion('');
      }
    } catch {
      setAiError('Unable to reach server for live Socratic dialogue.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Dialogue with ${character.name}`}
    >
      <div className="w-full max-w-2xl bg-[#0e111a] border border-slate-700/80 rounded-xl p-5 sm:p-6 space-y-5 my-auto">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3">
          <div>
            <div className="text-xs font-medium" style={{ color: character.accentColor }}>
              {character.title} · {character.epithet}
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-100 mt-0.5">
              {character.name}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowProfile((v) => !v)}
              className="min-h-[38px] px-3 py-1.5 rounded-md border border-slate-700 hover:border-slate-500 text-xs text-slate-300 cursor-pointer"
            >
              {showProfile ? 'Back to Dialogue' : 'Character Dossier'}
            </button>
            <button
              onClick={onClose}
              aria-label="Close dialogue"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showProfile ? (
          <div className="space-y-3 text-sm text-slate-300">
            <p><strong className="text-slate-100">Backstory:</strong> {character.backstory}</p>
            <p><strong className="text-slate-100">Motivation:</strong> {character.motivation}</p>
            <div>
              <strong className="text-slate-100">Core Beliefs:</strong>
              <ul className="list-disc list-inside mt-1 space-y-1 text-slate-300">
                {character.beliefs.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <strong className="text-slate-100">Strengths:</strong>
                <p className="text-slate-400 mt-0.5">{character.strengths.join(' · ')}</p>
              </div>
              <div>
                <strong className="text-slate-100">Blind Spots:</strong>
                <p className="text-slate-400 mt-0.5">{character.weaknesses.join(' · ')}</p>
              </div>
            </div>
            {progress.completedCharacters.includes(character.id) && (
              <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/30 text-violet-200 text-xs">
                <strong>Mystery Note:</strong> {character.secret}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            {node ? (
              <>
                <p className="text-xs text-slate-400">
                  {node.epistemicTag || 'Fictional Storytelling'} · Trust Level {progress.characterAffinity[character.id] || 0}
                </p>
                <p className="text-base text-slate-100 leading-relaxed bg-[#131826] border border-slate-800 rounded-lg p-4">
                  “{node.speakerText}”
                </p>

                <div className="space-y-2.5">
                  {node.choices.map((ch, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChoice(idx)}
                      className="w-full min-h-[46px] text-left px-4 py-3 rounded-lg bg-[#121623] border border-slate-700/80 hover:border-violet-400/70 hover:bg-violet-500/10 text-sm text-slate-200 transition-colors cursor-pointer"
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-300">Dialogue concluded.</p>
            )}

            {/* Optional Socratic AI Conversation */}
            <div className="pt-4 border-t border-slate-800 space-y-2.5">
              <div className="text-xs text-slate-400">
                Optional: Ask {character.name} a direct follow-up question
              </div>
              <form onSubmit={handleAskCharacterAI} className="flex gap-2">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder={`Challenge or ask ${character.title} anything...`}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  disabled={aiLoading || !aiQuestion.trim()}
                  className="min-h-[44px] px-4 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{aiLoading ? 'Thinking' : 'Ask'}</span>
                </button>
              </form>
              {aiError && <p className="text-xs text-amber-300">{aiError}</p>}
              {aiReply && (
                <div className="p-3.5 rounded-lg bg-[#121623] border border-violet-500/30 text-sm text-slate-200 leading-relaxed">
                  {aiReply}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
