import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy, GripVertical } from 'lucide-react';

const TASK_SETS = [
  { emoji: '🌅', key: 'morningWalk', time: '6:00 AM' },
  { emoji: '🪥', key: 'Brush Teeth', time: '6:30 AM' },
  { emoji: '🍳', key: 'breakfast', time: '8:00 AM' },
  { emoji: '💊', key: 'morningMedicine', time: '9:00 AM' },
  { emoji: '💧', key: 'drinkWater', time: '11:00 AM' },
  { emoji: '🍱', key: 'lunch', time: '1:00 PM' },
  { emoji: '🌇', key: 'Evening Walk', time: '5:00 PM' },
  { emoji: '🍽️', key: 'dinner', time: '8:00 PM' },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function DailyRoutine({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [tasks, setTasks] = useState(() => shuffle(TASK_SETS.map((t, i) => ({ ...t, id: i }))));
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [dragging, setDragging] = useState(null);
  const [over, setOver] = useState(null);

  const checkOrder = () => {
    const correct = tasks.every((task, idx) => task.id === idx);
    setChecked(true);
    setCorrect(correct);
    if (correct) {
      speak(t.correctOrder);
      updateScore('dailyRoutine', 50);
    } else {
      speak(t.wrongOrder);
    }
  };

  const reset = () => {
    setTasks(shuffle(TASK_SETS.map((t, i) => ({ ...t, id: i }))));
    setChecked(false);
    setCorrect(false);
  };

  const moveUp = (idx) => {
    if (idx === 0) return;
    const newTasks = [...tasks];
    [newTasks[idx - 1], newTasks[idx]] = [newTasks[idx], newTasks[idx - 1]];
    setTasks(newTasks);
  };

  const moveDown = (idx) => {
    if (idx === tasks.length - 1) return;
    const newTasks = [...tasks];
    [newTasks[idx + 1], newTasks[idx]] = [newTasks[idx], newTasks[idx + 1]];
    setTasks(newTasks);
  };

  const getLabel = (key) => t[key] || key;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.dailyRoutine}</h2>
        <button onClick={reset} className="p-2 bg-gray-100 rounded-xl active:scale-95"><RotateCcw size={20} /></button>
      </div>

      {correct && checked ? (
        <div className="flex flex-col items-center gap-5 py-8">
          <Trophy className="text-yellow-500" size={72} />
          <h3 className="text-2xl font-bold text-green-700">{t.correctOrder}</h3>
          <div className="flex gap-3 w-full">
            <button onClick={reset} className="flex-1 bg-amber-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
              <RotateCcw size={20} /> {t.playAgain}
            </button>
            <button onClick={onBack} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">
              {t.backToGames}
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-gray-600">{t.orderTasks}</p>

          <div className="space-y-2">
            {tasks.map((task, idx) => {
              const isCorrect = checked && task.id === idx;
              const isWrong = checked && task.id !== idx;
              return (
                <div key={task.id} className={`flex items-center gap-3 p-4 rounded-2xl border-2 bg-white transition-colors
                  ${isCorrect ? 'border-green-400 bg-green-50' : isWrong ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
                  <span className="text-3xl">{task.emoji}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 text-lg">{getLabel(task.key)}</p>
                    <p className="text-xs text-gray-400">{task.time}</p>
                  </div>
                  {!checked && (
                    <div className="flex flex-col gap-1">
                      <button onClick={() => moveUp(idx)} className="p-1 bg-gray-100 rounded-lg text-gray-600 active:scale-95 hover:bg-gray-200 text-lg leading-none">▲</button>
                      <button onClick={() => moveDown(idx)} className="p-1 bg-gray-100 rounded-lg text-gray-600 active:scale-95 hover:bg-gray-200 text-lg leading-none">▼</button>
                    </div>
                  )}
                  {checked && (
                    <span className="text-2xl">{isCorrect ? '✅' : '❌'}</span>
                  )}
                </div>
              );
            })}
          </div>

          {checked && !correct && (
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 text-center">
              <p className="text-orange-700 font-semibold text-lg">{t.wrongOrder}</p>
            </div>
          )}

          <button
            onClick={checked ? reset : checkOrder}
            className="w-full bg-amber-500 text-white py-4 rounded-2xl font-bold text-xl active:scale-95"
          >
            {checked ? t.playAgain : t.checkOrder}
          </button>
        </>
      )}
    </div>
  );
}
