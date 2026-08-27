import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy } from 'lucide-react';

const COLORS = [
  { id: 'red', bg: 'bg-red-400', active: 'bg-red-600', label: '🔴' },
  { id: 'blue', bg: 'bg-blue-400', active: 'bg-blue-600', label: '🔵' },
  { id: 'green', bg: 'bg-green-400', active: 'bg-green-600', label: '🟢' },
  { id: 'yellow', bg: 'bg-yellow-300', active: 'bg-yellow-500', label: '🟡' },
];

function genSequence(len) {
  return Array.from({ length: len }, () => COLORS[Math.floor(Math.random() * COLORS.length)].id);
}

export default function ColorPattern({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [round, setRound] = useState(1);
  const [sequence, setSequence] = useState([]);
  const [playerSeq, setPlayerSeq] = useState([]);
  const [phase, setPhase] = useState('watch'); // watch | input | result | win
  const [activeColor, setActiveColor] = useState(null);
  const [message, setMessage] = useState('');
  const [finished, setFinished] = useState(false);
  const MAX_ROUNDS = 7;

  const flashSequence = async (seq) => {
    setPhase('watch');
    speak(t.remember);
    for (const colorId of seq) {
      await new Promise(r => setTimeout(r, 600));
      setActiveColor(colorId);
      await new Promise(r => setTimeout(r, 600));
      setActiveColor(null);
    }
    await new Promise(r => setTimeout(r, 300));
    setPhase('input');
    speak(t.yourTurn);
    setPlayerSeq([]);
  };

  const startRound = (r) => {
    const seq = genSequence(r + 1);
    setSequence(seq);
    setRound(r);
    setPlayerSeq([]);
    setMessage('');
    flashSequence(seq);
  };

  useEffect(() => {
    startRound(1);
  }, []);

  const handlePress = (colorId) => {
    if (phase !== 'input') return;
    const newPlayer = [...playerSeq, colorId];
    setPlayerSeq(newPlayer);
    setActiveColor(colorId);
    setTimeout(() => setActiveColor(null), 300);

    const idx = newPlayer.length - 1;
    if (newPlayer[idx] !== sequence[idx]) {
      setMessage(t.wrong);
      speak(t.wrong);
      setTimeout(() => startRound(round), 1500);
      return;
    }

    if (newPlayer.length === sequence.length) {
      if (round >= MAX_ROUNDS) {
        setFinished(true);
        updateScore('colorPattern', round * 15);
        speak(t.congratulations);
        return;
      }
      setMessage(t.correct);
      speak(t.correct);
      setTimeout(() => startRound(round + 1), 1000);
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <Trophy className="text-yellow-500" size={72} />
        <h2 className="text-3xl font-bold text-gray-800">{t.congratulations}</h2>
        <div className="bg-yellow-50 rounded-2xl p-4 text-center w-full">
          <p className="text-sm text-gray-500">{t.score}</p>
          <p className="text-4xl font-bold text-yellow-600">{round * 15}</p>
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={() => { setFinished(false); startRound(1); }}
            className="flex-1 bg-amber-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
            <RotateCcw size={20} /> {t.playAgain}
          </button>
          <button onClick={onBack} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">
            {t.backToGames}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.colorPattern}</h2>
        <button onClick={() => startRound(1)} className="p-2 bg-gray-100 rounded-xl active:scale-95"><RotateCcw size={20} /></button>
      </div>

      <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-gray-100">
        <span className="font-bold text-gray-800">{t.round} {round} / {MAX_ROUNDS}</span>
        <span className="text-sm text-gray-500 font-medium">
          {phase === 'watch' ? `👀 ${t.watch}` : `👆 ${t.yourTurn}`}
        </span>
      </div>

      {/* 2x2 Color Grid */}
      <div className="grid grid-cols-2 gap-4">
        {COLORS.map(color => (
          <button
            key={color.id}
            onPointerDown={() => handlePress(color.id)}
            className={`aspect-square rounded-3xl transition-all duration-150 border-4 border-white shadow-lg text-5xl flex items-center justify-center
              ${activeColor === color.id ? `${color.active} scale-95 shadow-inner` : `${color.bg} active:scale-95`}
              ${phase !== 'input' ? 'pointer-events-none' : 'cursor-pointer'}`}
          >
            {color.label}
          </button>
        ))}
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 justify-center flex-wrap">
        {sequence.map((c, i) => {
          const col = COLORS.find(x => x.id === c);
          const isInput = i < playerSeq.length;
          return <div key={i} className={`w-4 h-4 rounded-full border-2 border-white shadow ${isInput ? col.active : col.bg} opacity-80`}></div>;
        })}
      </div>

      {message && (
        <div className={`p-4 rounded-2xl text-center text-lg font-bold ${message === t.correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
    </div>
  );
}
