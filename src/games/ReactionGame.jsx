import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy, Zap } from 'lucide-react';

const ROUNDS = 6;

export default function ReactionGame({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [phase, setPhase] = useState('idle'); // idle | waiting | active | too_early | result
  const [round, setRound] = useState(0);
  const [times, setTimes] = useState([]); // reaction times in ms
  const [startTime, setStartTime] = useState(null);
  const [lastTime, setLastTime] = useState(null);
  const timerRef = useRef(null);

  const startRound = () => {
    setPhase('waiting');
    const delay = 1500 + Math.random() * 3000;
    timerRef.current = setTimeout(() => {
      setStartTime(Date.now());
      setPhase('active');
      speak(t.tapWhenGlow || 'Tap now!');
    }, delay);
  };

  const handleTap = () => {
    if (phase === 'idle') return;
    if (phase === 'waiting') {
      clearTimeout(timerRef.current);
      setPhase('too_early');
      speak(t.tooEarly || 'Too early!');
      setTimeout(() => startRound(), 1500);
      return;
    }
    if (phase === 'active') {
      const rt = Date.now() - startTime;
      setLastTime(rt);
      const newTimes = [...times, rt];
      setTimes(newTimes);
      setRound(r => r + 1);
      speak(t.correct);
      if (round + 1 >= ROUNDS) {
        setPhase('result');
        const avgTime = Math.round(newTimes.reduce((a, b) => a + b, 0) / newTimes.length);
        const pts = Math.max(10, Math.round(300 - avgTime / 10));
        updateScore('reaction', pts);
        speak(t.congratulations);
      } else {
        setPhase('waiting');
        const delay = 1500 + Math.random() * 2000;
        timerRef.current = setTimeout(() => {
          setStartTime(Date.now());
          setPhase('active');
        }, delay);
      }
    }
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const avgTime = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
  const fastestTime = times.length ? Math.min(...times) : 0;

  const reset = () => { setPhase('idle'); setRound(0); setTimes([]); setStartTime(null); setLastTime(null); clearTimeout(timerRef.current); };

  if (phase === 'result') {
    return (
      <div className="flex flex-col items-center gap-5 py-8">
        <Trophy className="text-yellow-500" size={72} />
        <h2 className="text-3xl font-bold text-gray-800">{t.congratulations}</h2>
        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="bg-blue-50 rounded-2xl p-5 text-center border border-blue-200">
            <Zap className="text-blue-500 mx-auto mb-1" size={24} />
            <p className="text-3xl font-bold text-blue-600">{fastestTime}ms</p>
            <p className="text-sm text-gray-500">{t.fastest || 'Fastest'}</p>
          </div>
          <div className="bg-purple-50 rounded-2xl p-5 text-center border border-purple-200">
            <Zap className="text-purple-500 mx-auto mb-1" size={24} />
            <p className="text-3xl font-bold text-purple-600">{avgTime}ms</p>
            <p className="text-sm text-gray-500">{t.average || 'Average'}</p>
          </div>
        </div>
        <div className="w-full space-y-2">
          {times.map((time, i) => (
            <div key={i} className="flex justify-between items-center bg-white rounded-xl p-3 border border-gray-100">
              <span className="text-gray-600 font-medium">Tap {i + 1}</span>
              <div className="flex items-center gap-2">
                <div className="bg-gray-100 rounded-lg h-3 w-32 overflow-hidden">
                  <div className="bg-indigo-400 h-3 rounded-lg" style={{ width: `${Math.min(100, (time / 1200) * 100)}%` }} />
                </div>
                <span className="font-bold text-gray-700 w-16 text-right">{time}ms</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={reset} className="flex-1 bg-indigo-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
            <RotateCcw size={20} /> {t.playAgain}
          </button>
          <button onClick={onBack} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">{t.backToGames}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.reactionGame}</h2>
        <span className="text-sm text-gray-500">{round}/{ROUNDS}</span>
      </div>

      <p className="text-center text-gray-500">{t.tapWhenGlow || 'Tap the circle when it glows green!'}</p>

      {/* Main tap area */}
      <div className="flex flex-col items-center gap-6 py-4">
        <button
          onClick={handleTap}
          disabled={phase === 'idle'}
          className={`w-52 h-52 rounded-full flex flex-col items-center justify-center font-bold text-2xl transition-all duration-200 shadow-xl active:scale-95
            ${phase === 'active' ? 'bg-green-400 border-4 border-green-600 text-white scale-105 shadow-green-300' :
              phase === 'waiting' ? 'bg-red-400 border-4 border-red-600 text-white' :
              phase === 'too_early' ? 'bg-orange-400 border-4 border-orange-600 text-white' :
              'bg-gray-200 border-4 border-gray-300 text-gray-400'}`}
        >
          {phase === 'active' ? <><Zap size={48} /><span>TAP!</span></> :
           phase === 'waiting' ? <><span className="text-4xl">⏳</span><span className="text-base mt-1">Wait...</span></> :
           phase === 'too_early' ? <><span className="text-4xl">⚠️</span><span className="text-base mt-1">Too early!</span></> :
           <><span className="text-4xl">👆</span><span className="text-base mt-2">Start</span></>}
        </button>

        {lastTime && phase !== 'idle' && (
          <div className="bg-white rounded-2xl px-6 py-3 border border-gray-200 shadow-sm">
            <p className="text-center text-gray-500 text-sm">Last reaction</p>
            <p className="text-3xl font-bold text-indigo-600 text-center">{lastTime}ms</p>
          </div>
        )}

        {phase === 'idle' && (
          <button onClick={startRound} className="bg-indigo-500 text-white px-10 py-4 rounded-2xl font-bold text-xl active:scale-95 shadow-lg">
            🎮 Start Game
          </button>
        )}
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-indigo-500 h-2 rounded-full transition-all" style={{ width: `${(round / ROUNDS) * 100}%` }} />
      </div>
    </div>
  );
}
