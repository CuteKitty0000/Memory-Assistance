import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Wind } from 'lucide-react';

const PHASES = [
  { name: 'inhale', duration: 4, color: '#6366f1', scale: 1.4 },
  { name: 'hold',   duration: 7, color: '#8b5cf6', scale: 1.4 },
  { name: 'exhale', duration: 8, color: '#06b6d4', scale: 1.0 },
  { name: 'rest',   duration: 2, color: '#10b981', scale: 1.0 },
];

const TOTAL_CYCLE = PHASES.reduce((s, p) => s + p.duration, 0);

export default function BreathingExercise({ onBack }) {
  const { t, speak } = useApp();
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const intervalRef = useRef(null);

  const phase = PHASES[phaseIdx];

  const getPhaseLabel = (name) => {
    const map = { inhale: t.inhale, hold: t.hold, exhale: t.exhale, rest: t.rest };
    return map[name] || name;
  };

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        const next = s + 1;
        setTotalSeconds(ts => ts + 1);
        if (next >= PHASES[phaseIdx].duration) {
          const nextIdx = (phaseIdx + 1) % PHASES.length;
          setPhaseIdx(nextIdx);
          if (nextIdx === 0) setCycles(c => c + 1);
          speak(getPhaseLabel(PHASES[nextIdx].name));
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, phaseIdx]);

  const start = () => {
    setRunning(true);
    setPhaseIdx(0);
    setSeconds(0);
    setCycles(0);
    speak(t.inhale);
  };

  const stop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setPhaseIdx(0);
    setSeconds(0);
  };

  const progress = seconds / phase.duration;
  const circumference = 2 * Math.PI * 80;
  const dash = circumference * (1 - progress);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.breathing}</h2>
      </div>

      <p className="text-center text-gray-500 text-base">{t.breathingDesc}</p>

      {/* Circle Animation */}
      <div className="flex flex-col items-center gap-4 py-4">
        <div className="relative w-52 h-52 flex items-center justify-center">
          {/* Background circle */}
          <svg className="absolute inset-0 -rotate-90" width="208" height="208" viewBox="0 0 208 208">
            <circle cx="104" cy="104" r="80" fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle
              cx="104" cy="104" r="80"
              fill="none"
              stroke={running ? phase.color : '#d1d5db'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={running ? dash : circumference}
              style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.5s' }}
            />
          </svg>
          {/* Inner content */}
          <div
            className="w-36 h-36 rounded-full flex flex-col items-center justify-center transition-all duration-1000"
            style={{
              background: running ? `${phase.color}22` : '#f3f4f6',
              border: `4px solid ${running ? phase.color : '#d1d5db'}`,
              transform: `scale(${running ? phase.scale : 1})`,
            }}
          >
            <Wind size={32} style={{ color: running ? phase.color : '#9ca3af' }} />
            <p className="font-bold text-base mt-1" style={{ color: running ? phase.color : '#9ca3af' }}>
              {running ? getPhaseLabel(phase.name) : 'Ready'}
            </p>
            {running && <p className="text-2xl font-bold text-gray-700">{phase.duration - seconds}</p>}
          </div>
        </div>

        <div className="flex gap-6 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-800">{cycles}</p>
            <p className="text-xs text-gray-400">{t.breathingCycles || 'Cycles'}</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{Math.floor(totalSeconds / 60)}:{String(totalSeconds % 60).padStart(2, '0')}</p>
            <p className="text-xs text-gray-400">{t.time}</p>
          </div>
        </div>

        {!running ? (
          <button onClick={start} className="bg-indigo-500 text-white px-10 py-4 rounded-2xl font-bold text-xl active:scale-95 shadow-lg">
            🌬️ {t.startBreathing}
          </button>
        ) : (
          <button onClick={stop} className="bg-gray-200 text-gray-700 px-10 py-4 rounded-2xl font-bold text-xl active:scale-95">
            ⏸ Stop
          </button>
        )}
      </div>

      {/* Phase guide */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <p className="text-sm font-semibold text-gray-500 px-4 pt-4 pb-2">4-7-8 Breathing Technique</p>
        {PHASES.map((p, i) => (
          <div key={p.name} className={`flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0 transition-colors ${running && phaseIdx === i ? 'bg-indigo-50' : ''}`}>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ background: p.color }} />
              <span className="capitalize font-medium text-gray-700">{getPhaseLabel(p.name)}</span>
            </div>
            <span className="font-bold text-gray-500">{p.duration}s</span>
          </div>
        ))}
      </div>
    </div>
  );
}
