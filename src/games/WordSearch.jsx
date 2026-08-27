import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy } from 'lucide-react';

// 8x8 grid word search
const PUZZLES = [
  {
    words: ['RIVER', 'TREE', 'BIRD', 'MOON'],
    grid: [
      ['R','I','V','E','R','K','L','M'],
      ['A','B','T','R','E','E','N','O'],
      ['X','I','Y','Z','B','I','R','D'],
      ['M','O','O','N','P','Q','S','T'],
      ['U','V','W','A','B','C','D','E'],
      ['F','G','H','I','J','K','L','M'],
      ['N','O','P','Q','R','S','T','U'],
      ['V','W','X','Y','Z','A','B','C'],
    ],
    positions: {
      RIVER: [[0,0],[0,1],[0,2],[0,3],[0,4]],
      TREE:  [[1,2],[1,3],[1,4],[1,5]],
      BIRD:  [[2,4],[2,5],[2,6],[2,7]],
      MOON:  [[3,0],[3,1],[3,2],[3,3]],
    },
  },
  {
    words: ['LOVE', 'HOME', 'RAIN', 'STAR'],
    grid: [
      ['L','O','V','E','K','L','M','N'],
      ['H','O','M','E','P','Q','R','S'],
      ['R','A','I','N','T','U','V','W'],
      ['S','T','A','R','X','Y','Z','A'],
      ['B','C','D','E','F','G','H','I'],
      ['J','K','L','M','N','O','P','Q'],
      ['R','S','T','U','V','W','X','Y'],
      ['Z','A','B','C','D','E','F','G'],
    ],
    positions: {
      LOVE: [[0,0],[0,1],[0,2],[0,3]],
      HOME: [[1,0],[1,1],[1,2],[1,3]],
      RAIN: [[2,0],[2,1],[2,2],[2,3]],
      STAR: [[3,0],[3,1],[3,2],[3,3]],
    },
  },
];

export default function WordSearch({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [puzzle] = useState(() => PUZZLES[Math.floor(Math.random() * PUZZLES.length)]);
  const [found, setFound] = useState([]);
  const [selecting, setSelecting] = useState([]);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const isFound = (r, c) => found.some(w => puzzle.positions[w]?.some(([pr, pc]) => pr === r && pc === c));
  const isSelecting = (r, c) => selecting.some(([sr, sc]) => sr === r && sc === c);

  const handleCellPress = (r, c) => {
    if (finished) return;
    const newSel = [...selecting, [r, c]];
    setSelecting(newSel);
    // Check if it spells any word
    for (const word of puzzle.words) {
      if (found.includes(word)) continue;
      const positions = puzzle.positions[word];
      if (positions && positions.length === newSel.length) {
        const match = positions.every(([pr, pc], i) => newSel[i] && newSel[i][0] === pr && newSel[i][1] === pc);
        if (match) {
          const updatedFound = [...found, word];
          setFound(updatedFound);
          setScore(s => s + 25);
          setSelecting([]);
          speak(t.correct);
          if (updatedFound.length === puzzle.words.length) {
            setFinished(true);
            updateScore('wordSearch', score + 25);
            speak(t.congratulations);
          }
          return;
        }
      }
    }
    // Reset if selection is too long or wrong
    if (newSel.length >= 6) setSelecting([]);
  };

  const reset = () => { setFound([]); setSelecting([]); setFinished(false); setScore(0); };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.wordSearch}</h2>
        <button onClick={reset} className="p-2 bg-gray-100 rounded-xl active:scale-95"><RotateCcw size={20} /></button>
      </div>

      {/* Words to find */}
      <div className="flex flex-wrap gap-2">
        {puzzle.words.map(w => (
          <span key={w} className={`px-3 py-1 rounded-xl font-bold text-sm border-2 transition-all ${found.includes(w) ? 'bg-green-100 border-green-400 text-green-700 line-through opacity-60' : 'bg-indigo-50 border-indigo-300 text-indigo-700'}`}>
            {w}
          </span>
        ))}
      </div>

      {/* Grid */}
      <div className="bg-white rounded-2xl border border-gray-200 p-3 shadow-sm overflow-x-auto">
        <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${puzzle.grid[0].length}, 1fr)` }}>
          {puzzle.grid.map((row, r) =>
            row.map((cell, c) => {
              const foundCell = isFound(r, c);
              const selectCell = isSelecting(r, c);
              return (
                <button
                  key={`${r}-${c}`}
                  onPointerDown={() => handleCellPress(r, c)}
                  className={`w-9 h-9 rounded-lg font-bold text-sm flex items-center justify-center transition-all select-none
                    ${foundCell ? 'bg-green-400 text-white' : selectCell ? 'bg-indigo-400 text-white' : 'bg-gray-50 text-gray-700 active:bg-indigo-100'}`}
                >
                  {cell}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-gray-500 text-sm">Found: {found.length}/{puzzle.words.length}</p>
        <p className="font-bold text-indigo-600">{t.score}: {score}</p>
      </div>

      {finished && (
        <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-5 text-center">
          <Trophy className="text-yellow-500 mx-auto mb-2" size={48} />
          <h3 className="text-2xl font-bold text-green-700">{t.foundAll}</h3>
          <div className="flex gap-3 mt-4">
            <button onClick={reset} className="flex-1 bg-green-500 text-white py-3 rounded-2xl font-bold active:scale-95 flex items-center justify-center gap-2">
              <RotateCcw size={18} /> {t.playAgain}
            </button>
            <button onClick={onBack} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-2xl font-bold active:scale-95">{t.backToGames}</button>
          </div>
        </div>
      )}
    </div>
  );
}
