import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy } from 'lucide-react';

function genQuestion(difficulty) {
  const range = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 20 : 50;
  const ops = difficulty === 'easy' ? ['+'] : difficulty === 'medium' ? ['+', '-'] : ['+', '-', '×'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  let a, b, answer;
  if (op === '+') {
    a = Math.floor(Math.random() * range) + 1;
    b = Math.floor(Math.random() * range) + 1;
    answer = a + b;
  } else if (op === '-') {
    a = Math.floor(Math.random() * range) + range;
    b = Math.floor(Math.random() * a) + 1;
    answer = a - b;
  } else {
    a = Math.floor(Math.random() * 9) + 2;
    b = Math.floor(Math.random() * 9) + 2;
    answer = a * b;
  }
  // Generate wrong options
  const wrongs = new Set();
  while (wrongs.size < 3) {
    const w = answer + (Math.floor(Math.random() * 9) - 4);
    if (w !== answer && w >= 0) wrongs.add(w);
  }
  const options = [...wrongs, answer].sort(() => Math.random() - 0.5);
  return { a, b, op, answer, options };
}

export default function MathQuiz({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [difficulty, setDifficulty] = useState(null);
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [qNum, setQNum] = useState(1);
  const [finished, setFinished] = useState(false);
  const TOTAL = 8;

  const start = (diff) => {
    setDifficulty(diff);
    setQuestion(genQuestion(diff));
    setSelected(null);
    setScore(0);
    setQNum(1);
    setFinished(false);
  };

  const answer = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    const correct = opt === question.answer;
    if (correct) { speak(t.correct); setScore(s => s + 20); }
    else speak(t.wrong);
    setTimeout(() => {
      if (qNum >= TOTAL) {
        setFinished(true);
        updateScore('mathQuiz', score + (correct ? 20 : 0));
        speak(t.congratulations);
      } else {
        setQNum(q => q + 1);
        setQuestion(genQuestion(difficulty));
        setSelected(null);
      }
    }, 900);
  };

  if (!difficulty) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-2xl font-bold text-gray-800">{t.mathQuiz}</h2>
        </div>
        <p className="text-gray-500 text-lg">{t.selectDifficulty}</p>
        {['easy', 'medium', 'hard'].map(d => (
          <button key={d} onClick={() => start(d)}
            className={`w-full p-5 rounded-2xl border-2 text-left font-bold text-xl active:scale-95 ${d === 'easy' ? 'bg-green-50 border-green-200 text-green-700' : d === 'medium' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
            {d === 'easy' ? t.easy : d === 'medium' ? t.medium2 : t.hard}
            <span className="block text-sm font-normal text-gray-500 mt-1">
              {d === 'easy' ? 'Addition up to 10' : d === 'medium' ? 'Add & Subtract up to 20' : 'All operations'}
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <Trophy className="text-yellow-500" size={72} />
        <h2 className="text-3xl font-bold text-gray-800">{t.congratulations}</h2>
        <div className="bg-yellow-50 rounded-2xl p-5 text-center w-full border border-yellow-200">
          <p className="text-gray-500 text-sm">{t.score}</p>
          <p className="text-5xl font-bold text-yellow-600">{score}</p>
          <p className="text-gray-400 text-sm">out of {TOTAL * 20}</p>
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={() => start(difficulty)} className="flex-1 bg-indigo-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
            <RotateCcw size={20} /> {t.playAgain}
          </button>
          <button onClick={onBack} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">
            {t.backToGames}
          </button>
        </div>
      </div>
    );
  }

  const opSymbol = { '+': '+', '-': '−', '×': '×' };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.mathQuiz}</h2>
        <span className="text-sm text-gray-500 font-medium">{qNum}/{TOTAL}</span>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${(qNum / TOTAL) * 100}%` }} />
      </div>

      {/* Question display */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-3xl p-8 text-center">
        <p className="text-5xl font-bold text-gray-800 tracking-wide">
          {question.a} {opSymbol[question.op]} {question.b} = ?
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {question.options.map(opt => {
          let cls = 'bg-white border-2 border-gray-200 text-gray-800 hover:border-green-300';
          if (selected !== null) {
            if (opt === question.answer) cls = 'bg-green-100 border-green-500 text-green-800';
            else if (opt === selected) cls = 'bg-red-100 border-red-400 text-red-700';
            else cls = 'bg-gray-50 border-gray-200 text-gray-300';
          }
          return (
            <button key={opt} onClick={() => answer(opt)}
              className={`${cls} p-6 rounded-2xl font-bold text-3xl active:scale-95 transition-all shadow-sm`}>
              {opt}
            </button>
          );
        })}
      </div>

      <div className="text-center text-sm text-gray-400">{t.score}: <strong className="text-green-600">{score}</strong></div>
    </div>
  );
}
