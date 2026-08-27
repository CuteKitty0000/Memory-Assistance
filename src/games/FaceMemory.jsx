import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy, Zap } from 'lucide-react';

const FACES = [
  { id: 1, emoji: '👴', name: 'Ratan Das' },
  { id: 2, emoji: '👵', name: 'Meena Devi' },
  { id: 3, emoji: '🧔', name: 'Biren Singh' },
  { id: 4, emoji: '👩', name: 'Priya Gogoi' },
  { id: 5, emoji: '🧓', name: 'Gopal Nath' },
  { id: 6, emoji: '👱‍♀️', name: 'Sunita Boro' },
];

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export default function FaceMemory({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [phase, setPhase] = useState('memorize'); // memorize | quiz | result
  const [faces] = useState(() => shuffle(FACES).slice(0, 4));
  const [countdown, setCountdown] = useState(12);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (phase !== 'memorize') return;
    if (countdown <= 0) { setPhase('quiz'); speak(t.yourTurn); return; }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, countdown]);

  const quiz = faces[qIdx];
  const nameOptions = shuffle([quiz.name, ...shuffle(faces.filter(f => f.id !== quiz.id)).slice(0, 2).map(f => f.name), shuffle(FACES.filter(f => !faces.find(ff => ff.id === f.id)))[0]?.name || 'Unknown']).slice(0, 4);

  const pickAnswer = (name) => {
    if (selected) return;
    setSelected(name);
    const correct = name === quiz.name;
    if (correct) { speak(t.correct); setScore(s => s + 25); }
    else speak(t.wrong);
    setAnswers(prev => [...prev, { face: quiz.emoji, correct: quiz.name, selected: name, isCorrect: correct }]);
    setTimeout(() => {
      if (qIdx + 1 >= faces.length) {
        setPhase('result');
        updateScore('faceMemory', score + (correct ? 25 : 0));
        speak(t.congratulations);
      } else {
        setQIdx(q => q + 1);
        setSelected(null);
      }
    }, 900);
  };

  const reset = () => { setPhase('memorize'); setQIdx(0); setAnswers([]); setScore(0); setSelected(null); setCountdown(12); };

  if (phase === 'memorize') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-xl font-bold text-gray-800">{t.faceMemory}</h2>
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700 font-bold text-2xl">{countdown}</div>
        </div>
        <p className="text-center text-gray-600 font-medium text-lg">{t.rememberWords} — faces & names!</p>
        <div className="grid grid-cols-2 gap-4">
          {faces.map(f => (
            <div key={f.id} className="bg-white border-2 border-indigo-100 rounded-2xl p-5 flex flex-col items-center gap-2 shadow-sm">
              <span className="text-6xl">{f.emoji}</span>
              <p className="font-bold text-gray-800 text-center">{f.name}</p>
            </div>
          ))}
        </div>
        <div className="bg-amber-50 rounded-xl p-3 text-center text-amber-700 font-medium">
          ⏱ Memorize in {countdown}s
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const correctCount = answers.filter(a => a.isCorrect).length;
    return (
      <div className="flex flex-col gap-5 py-4">
        <div className="flex items-center gap-4">
          <Trophy className="text-yellow-500 flex-shrink-0" size={56} />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{t.congratulations}</h2>
            <p className="text-gray-500">{correctCount}/{faces.length} faces matched!</p>
          </div>
        </div>
        <div className="space-y-3">
          {answers.map((a, i) => (
            <div key={i} className={`flex items-center gap-3 p-4 rounded-2xl border-2 ${a.isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
              <span className="text-4xl">{a.face}</span>
              <div>
                <p className="font-bold">{a.correct} {a.isCorrect ? '✅' : '❌'}</p>
                {!a.isCorrect && <p className="text-sm text-gray-500">You said: {a.selected}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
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
        <h2 className="text-xl font-bold text-gray-800">{t.faceMemory}</h2>
        <span className="text-sm text-gray-500">{qIdx + 1}/{faces.length}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${((qIdx + 1) / faces.length) * 100}%` }} />
      </div>
      <div className="bg-indigo-50 border-2 border-indigo-200 rounded-3xl p-10 flex items-center justify-center">
        <span className="text-[100px] leading-none">{quiz.emoji}</span>
      </div>
      <p className="text-center text-gray-600 font-medium">What is this person's name?</p>
      <div className="grid grid-cols-2 gap-3">
        {nameOptions.map(name => {
          let cls = 'bg-white border-2 border-gray-200 text-gray-800';
          if (selected) {
            if (name === quiz.name) cls = 'bg-green-100 border-green-500 text-green-800';
            else if (name === selected) cls = 'bg-red-100 border-red-400 text-red-700';
            else cls = 'bg-gray-50 border-gray-200 text-gray-300';
          }
          return (
            <button key={name} onClick={() => pickAnswer(name)}
              className={`${cls} p-4 rounded-2xl font-semibold text-base active:scale-95 transition-all shadow-sm text-center`}>
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
