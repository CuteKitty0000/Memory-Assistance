import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy } from 'lucide-react';

function generatePuzzle(difficulty) {
  const patterns = {
    easy: [
      { seq: [2, 4, 6, 8, '?'], answer: 10, hint: '+2' },
      { seq: [5, 10, 15, 20, '?'], answer: 25, hint: '+5' },
      { seq: [1, 3, 5, 7, '?'], answer: 9, hint: '+2' },
      { seq: [10, 20, 30, 40, '?'], answer: 50, hint: '+10' },
      { seq: [3, 6, 9, 12, '?'], answer: 15, hint: '+3' },
    ],
    medium: [
      { seq: [2, 4, 8, 16, '?'], answer: 32, hint: '×2' },
      { seq: [100, 90, 80, 70, '?'], answer: 60, hint: '-10' },
      { seq: [1, 4, 9, 16, '?'], answer: 25, hint: 'n²' },
      { seq: [3, 6, 12, 24, '?'], answer: 48, hint: '×2' },
      { seq: [81, 27, 9, 3, '?'], answer: 1, hint: '÷3' },
    ],
    hard: [
      { seq: [1, 1, 2, 3, 5, '?'], answer: 8, hint: 'Fibonacci' },
      { seq: [2, 6, 12, 20, 30, '?'], answer: 42, hint: 'n×(n+1)' },
      { seq: [256, 64, 16, 4, '?'], answer: 1, hint: '÷4' },
      { seq: [1, 8, 27, 64, '?'], answer: 125, hint: 'n³' },
      { seq: [31, 29, 24, 16, '?'], answer: 5, hint: '-2,-5,-8,-11' },
    ],
  };
  const set = patterns[difficulty];
  return set[Math.floor(Math.random() * set.length)];
}

export default function NumberSequence({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [difficulty, setDifficulty] = useState(null);
  const [puzzle, setPuzzle] = useState(null);
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null); // null | 'correct' | 'wrong'
  const [score, setScore] = useState(0);
  const [questionNum, setQuestionNum] = useState(1);
  const [showHint, setShowHint] = useState(false);
  const MAX_Q = 5;

  const startGame = (diff) => {
    setDifficulty(diff);
    setPuzzle(generatePuzzle(diff));
    setInput('');
    setResult(null);
    setScore(0);
    setQuestionNum(1);
    setShowHint(false);
    speak(t.findNext);
  };

  const nextQuestion = () => {
    if (questionNum >= MAX_Q) {
      speak(t.congratulations);
      return;
    }
    setPuzzle(generatePuzzle(difficulty));
    setInput('');
    setResult(null);
    setShowHint(false);
    setQuestionNum(q => q + 1);
  };

  const checkAnswer = () => {
    if (!input.trim()) return;
    const userAnswer = parseInt(input.trim());
    if (userAnswer === puzzle.answer) {
      setResult('correct');
      const pts = showHint ? 5 : 20;
      setScore(s => s + pts);
      updateScore('numberSeq', score + pts);
      speak(t.correct);
    } else {
      setResult('wrong');
      speak(t.wrong);
    }
  };

  if (!difficulty) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-2xl font-bold text-gray-800">{t.numberSequence}</h2>
        </div>
        <p className="text-gray-600 text-lg">{t.selectDifficulty}</p>
        <div className="space-y-3">
          {['easy', 'medium', 'hard'].map(d => (
            <button key={d} onClick={() => startGame(d)}
              className={`w-full p-5 rounded-2xl border-2 text-left font-bold text-xl active:scale-95 transition-transform ${d === 'easy' ? 'bg-green-50 border-green-200 text-green-700' : d === 'medium' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
              {d === 'easy' ? t.easy : d === 'medium' ? t.medium2 : t.hard}
              <span className="block text-sm font-normal text-gray-500 mt-1">
                {d === 'easy' ? 'Simple arithmetic' : d === 'medium' ? 'Multiplication & patterns' : 'Complex patterns'}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (questionNum > MAX_Q) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <Trophy className="text-yellow-500" size={72} />
        <h2 className="text-3xl font-bold text-gray-800">{t.congratulations}</h2>
        <div className="bg-yellow-50 rounded-2xl p-5 text-center w-full">
          <p className="text-gray-500 text-sm">{t.score}</p>
          <p className="text-4xl font-bold text-yellow-600">{score}</p>
          <p className="text-gray-500 text-sm mt-1">out of {MAX_Q * 20} pts</p>
        </div>
        <div className="flex gap-3 w-full">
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

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.numberSequence}</h2>
        <button onClick={() => startGame(difficulty)} className="p-2 bg-gray-100 rounded-xl active:scale-95"><RotateCcw size={20} /></button>
      </div>

      <div className="flex justify-between items-center bg-white rounded-2xl p-4 border border-gray-100">
        <span className="font-medium text-gray-600">{t.level} {questionNum}/{MAX_Q}</span>
        <span className="font-bold text-amber-600">{t.score}: {score}</span>
      </div>

      <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm">
        <p className="text-center text-gray-500 mb-4">{t.findNext}</p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {puzzle.seq.map((n, i) => (
            <div key={i} className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl shadow-sm border-2
              ${n === '?' ? 'bg-amber-400 border-amber-500 text-white text-3xl' : 'bg-blue-50 border-blue-200 text-blue-700'}`}>
              {n}
            </div>
          ))}
        </div>
        {showHint && (
          <p className="text-center mt-4 text-purple-600 font-medium bg-purple-50 rounded-xl p-2">
            💡 Hint: Pattern is <strong>{puzzle.hint}</strong>
          </p>
        )}
      </div>

      <div className="flex gap-3">
        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !result && checkAnswer()}
          placeholder="?"
          className="flex-1 border-2 border-gray-200 rounded-2xl px-5 py-4 text-2xl font-bold text-center focus:outline-none focus:border-amber-400"
          disabled={!!result}
        />
        {!result && (
          <button onClick={() => setShowHint(true)} className="px-4 bg-purple-100 text-purple-600 rounded-2xl font-bold active:scale-95">
            💡
          </button>
        )}
      </div>

      {result ? (
        <div className={`p-4 rounded-2xl text-center font-bold text-lg ${result === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {result === 'correct' ? `✅ ${t.correct} Answer: ${puzzle.answer}` : `❌ ${t.wrong} Answer was: ${puzzle.answer}`}
        </div>
      ) : (
        <button onClick={checkAnswer} className="w-full bg-amber-500 text-white py-4 rounded-2xl font-bold text-xl active:scale-95">
          {t.checkAnswer}
        </button>
      )}

      {result && (
        <button onClick={nextQuestion} className="w-full bg-blue-500 text-white py-4 rounded-2xl font-bold text-xl active:scale-95">
          {questionNum >= MAX_Q ? t.congratulations : '➡️ Next Question'}
        </button>
      )}
    </div>
  );
}
