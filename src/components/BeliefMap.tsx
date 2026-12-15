import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { soundEngine } from '../audio/soundEngine';

export const BeliefMap: React.FC = () => {
  const { progress, resolveContradiction } = useGameStore();
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const nodes = progress.beliefNodes;
  const contradictions = progress.contradictions;

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-slate-800 pb-4">
        <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
          Visual Belief Map
        </p>
        <h1 className="font-display text-3xl font-semibold text-slate-100">
          How Your Decisions &amp; Ideas Connect Across Worlds
        </h1>
        <p className="text-sm text-slate-400">
          Changing your mind or discovering tension between priorities is natural—never shameful. Explain your reasoning whenever two choices collide.
        </p>
      </div>

      {/* Visual SVG Node Graph */}
      <div className="bg-[#0d1018] border border-slate-800 rounded-xl p-4 sm:p-6">
        {nodes.length === 0 ? (
          <div className="py-14 text-center space-y-2">
            <p className="text-sm text-slate-300">Your Belief Map is waiting for its first choices.</p>
            <p className="text-xs text-slate-500">
              Converse with Crossroads characters, answer Question Engine dilemmas, or shape policies in The Society to watch your map weave together.
            </p>
          </div>
        ) : (
          <svg
            viewBox="0 0 640 280"
            className="w-full h-auto max-h-[300px]"
            role="img"
            aria-label="Visual map of your recorded beliefs and tensions"
          >
            {/* Central Self-Inquiry Anchor */}
            <circle cx="320" cy="140" r="24" fill="#121623" stroke="#C084FC" strokeWidth="1.5" />
            <text x="320" y="143" textAnchor="middle" fill="#F1F5F9" fontSize="9.5" fontWeight="600">
              YOUR INQUIRY
            </text>

            {nodes.slice(0, 8).map((n, idx) => {
              const total = Math.min(nodes.length, 8);
              const angle = (idx * Math.PI * 2) / total - Math.PI / 2;
              const rx = 215;
              const ry = 98;
              const x = 320 + Math.cos(angle) * rx;
              const y = 140 + Math.sin(angle) * ry;
              const hasConflict = contradictions.some(
                (c) => !c.resolved && (c.nodeAId === n.id || c.nodeBId === n.id)
              );

              return (
                <g key={n.id}>
                  <line
                    x1="320"
                    y1="140"
                    x2={x}
                    y2={y}
                    stroke={hasConflict ? '#F59E0B' : '#475569'}
                    strokeWidth={hasConflict ? 1.8 : 1}
                    strokeDasharray={hasConflict ? '4 3' : undefined}
                  />
                  <rect
                    x={x - 74}
                    y={y - 20}
                    width="148"
                    height="40"
                    rx="8"
                    fill="#111624"
                    stroke={hasConflict ? '#F59E0B' : '#6366F1'}
                    strokeWidth="1.2"
                  />
                  <text x={x} y={y - 3} textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="600">
                    {n.topic.slice(0, 22)}
                  </text>
                  <text x={x} y={y + 11} textAnchor="middle" fill="#94A3B8" fontSize="8">
                    {n.axis} · {n.worldId}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Detected Contradictions / Tensions */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-100">
          Discovered Tensions &amp; Competing Priorities
        </h2>
        {contradictions.length === 0 ? (
          <p className="text-sm text-slate-400">
            No tensions detected yet. Explore both philosophical ideals and tough real-world trade-offs in The Society and The Machine to test consistency.
          </p>
        ) : (
          <div className="space-y-4">
            {contradictions.map((c) => (
              <div
                key={c.id}
                className={`p-5 rounded-xl border space-y-3 ${
                  c.resolved
                    ? 'bg-[#0d1018] border-emerald-500/35'
                    : 'bg-[#121420] border-amber-500/40'
                }`}
              >
                <div className="text-xs font-medium text-amber-300">
                  {c.resolved ? 'Reconciled Tension' : 'Open Reflection Prompt'}
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">{c.prompt}</p>

                {c.resolved ? (
                  <div className="p-3 rounded-lg bg-[#090b11] border border-slate-800 text-sm text-emerald-200">
                    <strong>Your Explanation:</strong> {c.playerExplanation}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      rows={2}
                      value={drafts[c.id] || ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [c.id]: e.target.value }))}
                      placeholder="Explain how your view evolved, or why these priorities balance differently in context..."
                      className="w-full p-3 rounded-lg bg-[#090b11] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                    />
                    <button
                      onClick={() => {
                        const txt = (drafts[c.id] || '').trim();
                        if (!txt) return;
                        soundEngine.playCue('insight');
                        resolveContradiction(c.id, txt);
                      }}
                      disabled={!(drafts[c.id] || '').trim()}
                      className="min-h-[40px] px-4 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
                    >
                      Save Reconciliation
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recorded Belief List */}
      {nodes.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-slate-100">Recorded Positions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {nodes.map((n) => (
              <div key={n.id} className="p-4 rounded-xl bg-[#0d1018] border border-slate-800 space-y-1">
                <div className="text-[11px] text-violet-300 uppercase tracking-wider">
                  {n.worldId} · {n.axis}
                </div>
                <div className="text-sm font-semibold text-slate-100">{n.topic}</div>
                <p className="text-xs sm:text-sm text-slate-300">{n.stance}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
