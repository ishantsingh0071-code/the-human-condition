import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { LessonChapter } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { getPhilosopherById } from '../data/philosophers';
import { soundEngine } from '../audio/soundEngine';

interface ChapterEngineProps {
  chapters: LessonChapter[];
  onOpenPhilosopher?: (philosopherId: string) => void;
}

const STEP_LABELS = [
  '1. Introduction',
  '2. Foundation',
  '3. Deep Learning',
  '4. Real-World Connection',
  '5. Interactive Experience',
  '6. Critical Thinking',
  '7. Knowledge Test',
  '8. Reflection',
  '9. Advanced Discovery',
];

export const ChapterEngine: React.FC<ChapterEngineProps> = ({ chapters, onOpenPhilosopher }) => {
  const { progress, completeChapter, addReflection } = useGameStore();
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [interactiveChoice, setInteractiveChoice] = useState<number | null>(null);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const chapter = chapters[selectedChapterIdx];
  if (!chapter) return null;

  const isCompleted = progress.completedChapters.includes(chapter.id);

  const handleSelectChapter = (idx: number) => {
    soundEngine.playCue('click');
    setSelectedChapterIdx(idx);
    setStepIdx(0);
    setInteractiveChoice(null);
    setQuizChoice(null);
    setReflectionText('');
    setReflectionSaved(false);
  };

  const canAdvance = () => {
    if (stepIdx === 4 && interactiveChoice === null) return false;
    if (stepIdx === 6 && quizChoice === null) return false;
    return true;
  };

  const handleNext = () => {
    if (!canAdvance()) return;
    soundEngine.playCue('step');
    if (stepIdx < 8) {
      setStepIdx((s) => s + 1);
    } else {
      completeChapter(chapter.id, [chapter.title]);
    }
  };

  return (
    <div className="bg-[#0d1018] border border-slate-800/90 rounded-xl p-5 sm:p-6 space-y-5">
      {/* Chapter Selector if world has multiple chapters */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex flex-wrap gap-2">
          {chapters.map((ch, idx) => {
            const done = progress.completedChapters.includes(ch.id);
            return (
              <button
                key={ch.id}
                onClick={() => handleSelectChapter(idx)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                  idx === selectedChapterIdx
                    ? 'bg-violet-600 text-white'
                    : 'bg-[#131826] border border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <span>Ch. {ch.chapterNumber}: {ch.title}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-slate-400">
          {chapter.epistemicTag} · Stage {chapter.difficultyStage}
        </span>
      </div>

      {/* 9-Step Progress Strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="text-violet-300 font-medium">{STEP_LABELS[stepIdx]}</span>
          <span className="tabular-nums">Step {stepIdx + 1} / 9</span>
        </div>
        <div className="grid grid-cols-9 gap-1">
          {STEP_LABELS.map((label, i) => (
            <button
              key={label}
              onClick={() => {
                // Allow revisiting any step already unlocked or if chapter completed
                if (i <= stepIdx || isCompleted) {
                  soundEngine.playCue('click');
                  setStepIdx(i);
                }
              }}
              title={label}
              className={`h-2 rounded-sm transition-colors ${
                i === stepIdx
                  ? 'bg-violet-400'
                  : i < stepIdx || isCompleted
                  ? 'bg-blue-500/60 cursor-pointer'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step Body */}
      <div className="min-h-[190px] space-y-4">
        {stepIdx === 0 && (
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-slate-100">{chapter.title}</h3>
            <p className="text-xs text-violet-300">{chapter.subtitle}</p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{chapter.steps.introduction}</p>
          </div>
        )}

        {stepIdx === 1 && (
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-100">Core Foundation</h4>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{chapter.steps.foundation}</p>
          </div>
        )}

        {stepIdx === 2 && (
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-100">Deep Learning</h4>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{chapter.steps.deepLearning}</p>
          </div>
        )}

        {stepIdx === 3 && (
          <div className="space-y-2">
            <h4 className="text-base font-semibold text-slate-100">Real-World Connection</h4>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{chapter.steps.realWorldConnection}</p>
          </div>
        )}

        {stepIdx === 4 && (
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-slate-100">Interactive Scenario</h4>
            <p className="text-sm text-slate-200 leading-relaxed">{chapter.steps.interactivePrompt.scenario}</p>
            <div className="space-y-2.5">
              {chapter.steps.interactivePrompt.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    soundEngine.playCue('step');
                    setInteractiveChoice(i);
                  }}
                  className={`w-full min-h-[46px] text-left p-3.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                    interactiveChoice === i
                      ? 'bg-violet-500/15 border-violet-400 text-slate-100'
                      : 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {interactiveChoice !== null && (
              <div className="p-4 rounded-lg bg-[#121623] border border-blue-500/40 space-y-1.5 text-sm">
                <p className="text-slate-100">{chapter.steps.interactivePrompt.options[interactiveChoice].outcome}</p>
                <p className="text-blue-300 text-xs">{chapter.steps.interactivePrompt.options[interactiveChoice].insight}</p>
              </div>
            )}
          </div>
        )}

        {stepIdx === 5 && (
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-slate-100">Critical Thinking: Competing Viewpoints</h4>
            <p className="text-sm text-slate-200">{chapter.steps.criticalThinking.dilemma}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 rounded-lg bg-[#121623] border border-slate-800 space-y-1">
                <div className="text-xs font-medium text-violet-300">Perspective A</div>
                <p className="text-sm text-slate-300 leading-relaxed">{chapter.steps.criticalThinking.perspectiveA}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#121623] border border-slate-800 space-y-1">
                <div className="text-xs font-medium text-blue-300">Perspective B</div>
                <p className="text-sm text-slate-300 leading-relaxed">{chapter.steps.criticalThinking.perspectiveB}</p>
              </div>
            </div>
          </div>
        )}

        {stepIdx === 6 && (
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-slate-100">Knowledge Check</h4>
            <p className="text-sm text-slate-200">{chapter.steps.knowledgeTest.question}</p>
            <div className="space-y-2">
              {chapter.steps.knowledgeTest.options.map((opt, i) => {
                const isSelected = quizChoice === i;
                const isRight = i === chapter.steps.knowledgeTest.correctIndex;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setQuizChoice(i);
                      soundEngine.playCue(isRight ? 'insight' : 'error');
                    }}
                    className={`w-full min-h-[46px] text-left p-3.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                      quizChoice === null
                        ? 'bg-[#121623] border-slate-800 hover:border-slate-600 text-slate-200'
                        : isRight
                        ? 'bg-emerald-950/40 border-emerald-500/70 text-emerald-100'
                        : isSelected
                        ? 'bg-rose-950/40 border-rose-500/70 text-rose-100'
                        : 'bg-[#121623] border-slate-800 text-slate-400'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizChoice !== null && (
              <p className="text-sm text-slate-200 p-3.5 rounded-lg bg-[#121623] border border-slate-700">
                {chapter.steps.knowledgeTest.explanation}
              </p>
            )}
          </div>
        )}

        {stepIdx === 7 && (
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-slate-100">Personal Reflection</h4>
            <p className="text-sm text-slate-300">{chapter.steps.reflectionPrompt}</p>
            <textarea
              rows={3}
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="Write your conclusion or open question (saved to your Thought Archive)..."
              className="w-full p-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
            />
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  addReflection(chapter.title, reflectionText, chapter.worldId, [chapter.title]);
                  setReflectionSaved(true);
                }}
                disabled={!reflectionText.trim()}
                className="min-h-[40px] px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
              >
                Save to Thought Archive
              </button>
              {reflectionSaved && (
                <span className="text-xs text-emerald-300">Saved to Thought Archive</span>
              )}
            </div>
          </div>
        )}

        {stepIdx === 8 && (
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-violet-200">
              {chapter.steps.advancedDiscovery.title}
            </h4>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {chapter.steps.advancedDiscovery.content}
            </p>
            {chapter.steps.advancedDiscovery.unlocksCrossWorldHint && (
              <div className="p-3.5 rounded-lg bg-violet-500/10 border border-violet-500/30 text-xs text-violet-200">
                <strong>Interconnection Clue:</strong> {chapter.steps.advancedDiscovery.unlocksCrossWorldHint}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-400">Related Thinkers:</span>
              {chapter.steps.advancedDiscovery.relatedPhilosopherIds.map((pid) => {
                const p = getPhilosopherById(pid);
                if (!p) return null;
                return (
                  <button
                    key={pid}
                    onClick={() => onOpenPhilosopher?.(pid)}
                    className="min-h-[34px] px-3 py-1 rounded-md border border-slate-700 hover:border-violet-400 text-xs text-slate-200 cursor-pointer"
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => {
            soundEngine.playCue('click');
            setStepIdx((s) => Math.max(0, s - 1));
          }}
          disabled={stepIdx === 0}
          className="min-h-[44px] px-4 rounded-lg border border-slate-700 disabled:opacity-35 text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNext}
          disabled={!canAdvance()}
          className="min-h-[44px] px-5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 cursor-pointer"
        >
          <span>{stepIdx === 8 ? (isCompleted ? 'Completed' : 'Complete Chapter') : 'Next Step'}</span>
          {stepIdx < 8 && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
