import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy, X } from 'lucide-react';

const WORD_SETS = {
  easy: ['Flower', 'Bird', 'River', 'Tree', 'Moon'],
  medium: ['Mountain', 'Village', 'Sunrise', 'Festival', 'Temple', 'Garden'],
  hard: ['Elephant', 'Rainbow', 'Butterfly', 'Tradition', 'Wisdom', 'Heritage', 'Melody'],
};

export default function WordRecall({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [difficulty, setDifficulty] = useState(null);
  const [phase, setPhase] = useState('show'); // show | recall | result
  const [words, setWords] = useState([]);
  const [typed, setTyped] = useState([]);
  const [input, setInput] = useState('');
  const [countdown, setCountdown] = useState(10);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef(null);

  const startGame = (diff) => {
    setDifficulty(diff);
    const list = WORD_SETS[diff];
    setWords(list);
    setTyped([]);
    setInput('');
    setScore(0);
    setFinished(false);
    setPhase('show');
    setCountdown(diff === 'easy' ? 10 : diff === 'medium' ? 12 : 15);
    speak(t.rememberWords);
  };

  useEffect(() => {
    if (phase !== 'show' || !difficulty) return;
    if (countdown <= 0) {
      setPhase('recall');
      speak(t.recallWords);
      setTimeout(() => inputRef.current?.focus(), 200);
      return;
    }
    const t2 = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t2);
  }, [phase, countdown, difficulty]);

  const addWord = () => {
    const word = input.trim();
    if (!word || typed.includes(word.toLowerCase())) { setInput(''); return; }
    setTyped(prev => [...prev, word.toLowerCase()]);
    setInput('');
  };

  const checkAnswers = () => {
    const correct = typed.filter(w => words.map(x => x.toLowerCase()).includes(w)).length;
    setScore(correct);
    setFinished(true);
    updateScore('wordRecall', correct * 10);
    speak(`${correct} ${t.wordsFound}`);
  };

  const removeTyped = (word) => setTyped(prev => prev.filter(w => w !== word));

  if (!difficulty) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-2xl font-bold text-gray-800">{t.wordRecall}</h2>
        </div>
        <p className="text-gray-600 text-lg">{t.selectDifficulty}</p>
        <div className="space-y-3">
          {['easy', 'medium', 'hard'].map((d) => (
            <button key={d} onClick={() => startGame(d)}
              className={`w-full p-5 rounded-2xl border-2 text-left font-bold text-xl active:scale-95 transition-transform ${d === 'easy' ? 'bg-green-50 border-green-200 text-green-700' : d === 'medium' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
              {d === 'easy' ? t.easy : d === 'medium' ? t.medium2 : t.hard}
              <span className="block text-sm font-normal text-gray-500 mt-1">
                {WORD_SETS[d].length} words, {d === 'easy' ? 10 : d === 'medium' ? 12 : 15}s to memorize
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    const wordList = words;
    return (
      <div className="flex flex-col gap-5 py-4">
        <div className="flex items-center gap-3">
          <Trophy className="text-yellow-500" size={48} />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{t.congratulations}</h2>
            <p className="text-gray-600">{score} / {words.length} {t.wordsFound}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-2">
          {wordList.map(w => {
            const recalled = typed.includes(w.toLowerCase());
            return (
              <div key={w} className={`flex items-center gap-2 p-2 rounded-xl ${recalled ? 'bg-green-50' : 'bg-red-50'}`}>
                <span className="text-xl">{recalled ? '✅' : '❌'}</span>
                <span className={`font-semibold text-lg ${recalled ? 'text-green-700' : 'text-red-600'}`}>{w}</span>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3">
          <button onClick={() => startGame(difficulty)} className="flex-1 bg-amber-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
            <RotateCcw size={20} /> {t.playAgain}
          </button>
          <button onClick={onBack} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">
            {t.backToGames}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'show') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-xl font-bold text-gray-800">{t.wordRecall}</h2>
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700 font-bold text-xl">{countdown}</div>
        </div>
        <p className="text-center text-gray-600 font-medium text-lg">{t.rememberWords}</p>
        <div className="grid grid-cols-2 gap-3">
          {words.map((w, i) => (
            <div key={i} className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-5 text-center font-bold text-2xl text-blue-700 shadow-sm">
              {w}
            </div>
          ))}
        </div>
        <div className="bg-amber-50 rounded-xl p-3 text-center text-amber-700 font-medium">
          ⏱ Memorize them! Time left: {countdown}s
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.recallWords}</h2>
      </div>
      <p className="text-gray-500">{t.recallWords} ({typed.length}/{words.length})</p>

      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addWord()}
          placeholder={t.typeHere}
          className="flex-1 border-2 border-gray-200 rounded-2xl px-4 py-3 text-lg focus:outline-none focus:border-amber-400"
        />
        <button onClick={addWord} className="bg-amber-500 text-white px-5 rounded-2xl font-bold active:scale-95">+</button>
      </div>

      <div className="flex flex-wrap gap-2 min-h-[60px] bg-gray-50 rounded-2xl p-3">
        {typed.map(w => (
          <span key={w} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-xl flex items-center gap-1 font-medium text-base">
            {w}
            <button onClick={() => removeTyped(w)} className="text-blue-400 hover:text-red-500"><X size={14} /></button>
          </span>
        ))}
      </div>

      <button onClick={checkAnswers} className="w-full bg-amber-500 text-white py-4 rounded-2xl font-bold text-xl active:scale-95">
        {t.submit}
      </button>
    </div>
  );
}
