import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy } from 'lucide-react';

const QUESTIONS = [
  { img: '🌳', correct: 'Tree', options: ['Tree', 'Cloud', 'River', 'Stone'] },
  { img: '🦋', correct: 'Butterfly', options: ['Bird', 'Butterfly', 'Flower', 'Bee'] },
  { img: '🌙', correct: 'Moon', options: ['Sun', 'Star', 'Moon', 'Cloud'] },
  { img: '🐄', correct: 'Cow', options: ['Goat', 'Cow', 'Horse', 'Deer'] },
  { img: '🏔️', correct: 'Mountain', options: ['Mountain', 'Valley', 'River', 'Forest'] },
  { img: '🌺', correct: 'Flower', options: ['Leaf', 'Fruit', 'Flower', 'Tree'] },
  { img: '🎵', correct: 'Music', options: ['Dance', 'Music', 'Song', 'Festival'] },
  { img: '⭐', correct: 'Star', options: ['Star', 'Moon', 'Sun', 'Light'] },
  { img: '🌊', correct: 'Wave', options: ['Lake', 'Wave', 'River', 'Rain'] },
  { img: '🕯️', correct: 'Candle', options: ['Lamp', 'Fire', 'Light', 'Candle'] },
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function PictureAssociation({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [questions] = useState(() => shuffle(QUESTIONS).slice(0, 7));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  const answer = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.correct) {
      speak(t.correct);
      setScore(s => s + 15);
    } else {
      speak(t.wrong);
    }
    setTimeout(() => {
      if (current + 1 >= questions.length) {
        setFinished(true);
        updateScore('pictureAssoc', score + (opt === q.correct ? 15 : 0));
        speak(t.congratulations);
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
      }
    }, 1000);
  };

  const reset = () => { setCurrent(0); setSelected(null); setScore(0); setFinished(false); };

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <Trophy className="text-yellow-500" size={72} />
        <h2 className="text-3xl font-bold text-gray-800">{t.congratulations}</h2>
        <div className="bg-yellow-50 rounded-2xl p-5 text-center w-full border border-yellow-200">
          <p className="text-sm text-gray-500">{t.score}</p>
          <p className="text-5xl font-bold text-yellow-600">{score}</p>
          <p className="text-gray-500 text-sm">out of {questions.length * 15}</p>
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={reset} className="flex-1 bg-indigo-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
            <RotateCcw size={20} /> {t.playAgain}
          </button>
          <button onClick={onBack} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">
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
        <h2 className="text-xl font-bold text-gray-800">{t.pictureAssociation}</h2>
        <span className="text-sm text-gray-500 font-medium">{current + 1}/{questions.length}</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-indigo-500 h-2 rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
      </div>

      {/* Image */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-10 flex items-center justify-center border-2 border-indigo-100">
        <span className="text-[100px] leading-none">{q.img}</span>
      </div>

      <p className="text-center text-gray-600 font-medium">{t.chooseCorrect}</p>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {q.options.map(opt => {
          let cls = 'bg-white border-2 border-gray-200 text-gray-800';
          if (selected) {
            if (opt === q.correct) cls = 'bg-green-100 border-green-500 text-green-800';
            else if (opt === selected) cls = 'bg-red-100 border-red-400 text-red-700';
            else cls = 'bg-gray-50 border-gray-200 text-gray-400';
          }
          return (
            <button key={opt} onClick={() => answer(opt)}
              className={`${cls} p-5 rounded-2xl font-bold text-xl active:scale-95 transition-all shadow-sm text-center`}>
              {opt}
            </button>
          );
        })}
      </div>

      <div className="text-center text-sm text-gray-400">{t.score}: <strong className="text-indigo-600">{score}</strong></div>
    </div>
  );
}
