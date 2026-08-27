import React, { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { RotateCcw, ChevronLeft, Star, Trophy } from 'lucide-react';

const CARD_SETS = {
  easy: ['🍎', '🍌', '🪔', '☕', '🌸', '🐘'],
  medium: ['🍎', '🍌', '🪔', '☕', '🌸', '🐘', '🎵', '🌺'],
  hard: ['🍎', '🍌', '🪔', '☕', '🌸', '🐘', '🎵', '🌺', '🏔️', '🌾'],
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck(difficulty) {
  const icons = CARD_SETS[difficulty];
  const pairs = [...icons, ...icons];
  return shuffle(pairs).map((icon, i) => ({ id: i, icon, flipped: false, matched: false }));
}

export default function MemoryMatch({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [difficulty, setDifficulty] = useState(null);
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [finished, setFinished] = useState(false);
  const [locked, setLocked] = useState(false);

  // Derive matched count directly from cards — no separate state needed
  const matchedCount = cards.filter(c => c.matched).length / 2;

  useEffect(() => {
    if (!difficulty || finished) return;
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, [difficulty, finished]);

  const startGame = (diff) => {
    setDifficulty(diff);
    setCards(buildDeck(diff));
    setSelected([]);
    setMoves(0);
    setSeconds(0);
    setFinished(false);
    speak(t.matchItems);
  };

  const flip = (idx) => {
    if (locked || cards[idx].flipped || cards[idx].matched) return;

    const newCards = cards.map((c, i) => i === idx ? { ...c, flipped: true } : c);
    setCards(newCards);

    const newSelected = [...selected, idx];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setLocked(true);
      setMoves(m => m + 1);
      const [a, b] = newSelected;

      if (newCards[a].icon === newCards[b].icon) {
        // Correct match — mark both cards as matched
        const updated = newCards.map((c, i) =>
          i === a || i === b ? { ...c, matched: true } : c
        );
        // Check if all pairs found
        const allMatched = updated.every(c => c.matched);
        setCards(updated);
        setSelected([]);
        setLocked(false);
        speak(t.correct);
        if (allMatched) {
          setFinished(true);
          const pts = Math.max(10, 100 - moves * 2 - Math.floor(seconds / 10));
          updateScore('memoryMatch', pts);
          speak(t.congratulations);
        }
      } else {
        // Wrong — flip them back after a short delay
        speak(t.wrong);
        setTimeout(() => {
          setCards(prev =>
            prev.map((c, i) => i === a || i === b ? { ...c, flipped: false } : c)
          );
          setSelected([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  const cols = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 4 : 5;

  if (!difficulty) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-2xl font-bold text-gray-800">{t.memoryMatch}</h2>
        </div>
        <p className="text-gray-600 text-lg">{t.selectDifficulty}</p>
        <div className="space-y-3">
          {['easy', 'medium', 'hard'].map((d) => (
            <button key={d} onClick={() => startGame(d)}
              className={`w-full p-5 rounded-2xl border-2 text-left font-bold text-xl active:scale-95 transition-transform ${d === 'easy' ? 'bg-green-50 border-green-200 text-green-700' : d === 'medium' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
              {d === 'easy' ? t.easy : d === 'medium' ? t.medium2 : t.hard}
              <span className="block text-sm font-normal text-gray-500 mt-1">
                {d === 'easy' ? '6 pairs' : d === 'medium' ? '8 pairs' : '10 pairs'}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <Trophy className="text-yellow-500" size={72} />
        <h2 className="text-3xl font-bold text-gray-800">{t.congratulations}</h2>
        <p className="text-xl text-gray-600">{t.gameComplete}</p>
        <div className="grid grid-cols-3 gap-4 w-full">
          <div className="bg-blue-50 rounded-2xl p-4 text-center">
            <p className="text-sm text-gray-500">{t.moves}</p>
            <p className="text-3xl font-bold text-blue-600">{moves}</p>
          </div>
          <div className="bg-green-50 rounded-2xl p-4 text-center">
            <p className="text-sm text-gray-500">{t.time}</p>
            <p className="text-3xl font-bold text-green-600">{seconds}{t.seconds}</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl p-4 text-center">
            <p className="text-sm text-gray-500">{t.score}</p>
            <p className="text-3xl font-bold text-yellow-600">{Math.max(10, 100 - moves * 2 - Math.floor(seconds / 10))}</p>
          </div>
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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.matchItems}</h2>
        <button onClick={() => startGame(difficulty)} className="p-2 bg-gray-100 rounded-xl active:scale-95"><RotateCcw size={20} /></button>
      </div>

      <div className="flex justify-center gap-6 text-sm text-gray-600 font-medium">
        <span>{t.moves}: <strong className="text-gray-800">{moves}</strong></span>
        <span>{t.time}: <strong className="text-gray-800">{seconds}{t.seconds}</strong></span>
        <span>{t.score}: <strong className="text-yellow-600">{matchedCount}/{cards.length / 2}</strong></span>
      </div>

      <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cards.map((card, i) => (
          <button
            key={card.id}
            onClick={() => flip(i)}
            className={`aspect-square rounded-2xl flex items-center justify-center text-4xl border-2 transition-all active:scale-95 shadow-sm
              ${card.matched ? 'bg-green-100 border-green-300 opacity-60' : card.flipped ? 'bg-white border-amber-400 shadow-md' : 'bg-amber-100 border-amber-200 hover:bg-amber-200'}`}
          >
            {card.flipped || card.matched ? card.icon : '❓'}
          </button>
        ))}
      </div>
      <p className="text-center text-gray-500 text-sm">{t.tapToMatch}</p>
    </div>
  );
}
