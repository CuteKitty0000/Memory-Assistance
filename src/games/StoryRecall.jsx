import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, RotateCcw, Trophy, BookOpen } from 'lucide-react';

const STORIES = [
  {
    title: 'The River and the Village',
    text: `Long ago, there was a small village near the Brahmaputra river in Assam. Every morning, an old woman named Meena would walk to the riverside to collect water. One day, she found a baby elephant stuck in the mud. With help from her neighbors, they freed the elephant. The grateful elephant stayed near the village for many years, helping farmers with their work.`,
    questions: [
      { q: 'Where was the village located?', opts: ['Near a mountain', 'Near the Brahmaputra river', 'In a forest', 'On a hill'], ans: 'Near the Brahmaputra river' },
      { q: "What did Meena find one morning?", opts: ['A golden fish', 'A baby elephant', 'A lost child', 'A rare flower'], ans: 'A baby elephant' },
      { q: 'How did they help the elephant?', opts: ['Called the forest department', 'Gave it food', 'Freed it from the mud', 'Took it to a zoo'], ans: 'Freed it from the mud' },
    ],
  },
  {
    title: 'The Wise Old Banyan Tree',
    text: `In a small town in Manipur, there stood a very old banyan tree in the center of the market. People would sit under its shade to rest and talk. An old man named Ratan sat there every day, telling stories to children. He remembered festivals, songs, and traditions of the region. The children loved listening to him and learned about their culture.`,
    questions: [
      { q: 'Where was the banyan tree located?', opts: ['In a garden', 'On a riverbank', 'In the center of the market', 'Near a temple'], ans: 'In the center of the market' },
      { q: "What was Ratan's role?", opts: ['A farmer', 'A storyteller', 'A doctor', 'A teacher in school'], ans: 'A storyteller' },
      { q: 'What did children learn from Ratan?', opts: ['Mathematics', 'Farming skills', 'Their culture and traditions', 'How to cook'], ans: 'Their culture and traditions' },
    ],
  },
  {
    title: 'Morning in Kaziranga',
    text: `The Kaziranga National Park in Assam is home to the one-horned rhinoceros. Early morning mist covers the park as the animals wake up. A young ranger named Biren would walk the trails at dawn to count the animals. One morning, he spotted a mother rhino and her calf near the grass. He quietly took notes and returned to camp, happy that the rhino family was safe.`,
    questions: [
      { q: 'What animal is Kaziranga famous for?', opts: ['Tiger', 'Elephant', 'One-horned rhinoceros', 'Leopard'], ans: 'One-horned rhinoceros' },
      { q: "What was Biren's job?", opts: ['Photographer', 'Park ranger', 'Tourist guide', 'Veterinarian'], ans: 'Park ranger' },
      { q: 'What did Biren see that morning?', opts: ['A tiger hunting', 'An elephant herd', 'A mother rhino and her calf', 'A rare bird'], ans: 'A mother rhino and her calf' },
    ],
  },
];

export default function StoryRecall({ onBack }) {
  const { t, speak, updateScore } = useApp();
  const [storyIdx] = useState(() => Math.floor(Math.random() * STORIES.length));
  const [phase, setPhase] = useState('read'); // read | quiz | result
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const story = STORIES[storyIdx];

  const pickAnswer = (opt) => {
    if (selected) return;
    setSelected(opt);
    const correct = opt === story.questions[qIdx].ans;
    if (correct) { speak(t.correct); }
    else speak(t.wrong);
    setAnswers(prev => [...prev, { q: story.questions[qIdx].q, selected: opt, correct: story.questions[qIdx].ans, isCorrect: correct }]);

    setTimeout(() => {
      if (qIdx + 1 >= story.questions.length) {
        const finalScore = (score + (correct ? 30 : 0));
        setScore(finalScore);
        updateScore('storyRecall', finalScore);
        setPhase('result');
        speak(t.congratulations);
      } else {
        setQIdx(q => q + 1);
        setSelected(null);
        if (correct) setScore(s => s + 30);
      }
    }, 1000);
  };

  if (phase === 'read') {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
          <h2 className="text-xl font-bold text-gray-800">{t.storyRecall}</h2>
        </div>
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3 flex items-center gap-2">
          <BookOpen className="text-amber-600 flex-shrink-0" size={20} />
          <p className="text-amber-800 font-medium text-sm">{t.readStory}</p>
        </div>
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📖 {story.title}</h3>
          <p className="text-gray-700 text-base leading-relaxed">{story.text}</p>
        </div>
        <button onClick={() => { setPhase('quiz'); speak(t.answerQuestions); }}
          className="w-full bg-amber-500 text-white py-4 rounded-2xl font-bold text-xl active:scale-95">
          ➡️ {t.answerQuestions}
        </button>
      </div>
    );
  }

  if (phase === 'result') {
    const correct = answers.filter(a => a.isCorrect).length;
    return (
      <div className="flex flex-col gap-5 py-4">
        <div className="flex items-center gap-4">
          <Trophy className="text-yellow-500 flex-shrink-0" size={56} />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{t.congratulations}</h2>
            <p className="text-gray-500">{correct} / {story.questions.length} correct</p>
          </div>
        </div>
        {answers.map((a, i) => (
          <div key={i} className={`rounded-2xl p-4 border-2 ${a.isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
            <p className="font-semibold text-gray-700 text-sm mb-2">{a.q}</p>
            <p className="text-sm">Your answer: <strong className={a.isCorrect ? 'text-green-700' : 'text-red-600'}>{a.selected} {a.isCorrect ? '✅' : '❌'}</strong></p>
            {!a.isCorrect && <p className="text-sm text-green-700 mt-1">Correct: {a.correct}</p>}
          </div>
        ))}
        <div className="flex gap-3">
          <button onClick={() => { setPhase('read'); setQIdx(0); setSelected(null); setScore(0); setAnswers([]); }}
            className="flex-1 bg-amber-500 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 active:scale-95">
            <RotateCcw size={20} /> {t.playAgain}
          </button>
          <button onClick={onBack} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold text-lg active:scale-95">
            {t.backToGames}
          </button>
        </div>
      </div>
    );
  }

  const q = story.questions[qIdx];
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-xl active:scale-95"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">{t.storyRecall}</h2>
        <span className="text-sm text-gray-500">{qIdx + 1}/{story.questions.length}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-amber-500 h-2 rounded-full transition-all" style={{ width: `${((qIdx + 1) / story.questions.length) * 100}%` }} />
      </div>
      <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
        <p className="text-gray-800 font-semibold text-lg">{q.q}</p>
      </div>
      <div className="space-y-3">
        {q.opts.map(opt => {
          let cls = 'bg-white border-2 border-gray-200 text-gray-800';
          if (selected) {
            if (opt === q.ans) cls = 'bg-green-100 border-green-500 text-green-800';
            else if (opt === selected) cls = 'bg-red-100 border-red-400 text-red-700';
            else cls = 'bg-gray-50 border-gray-200 text-gray-400';
          }
          return (
            <button key={opt} onClick={() => pickAnswer(opt)}
              className={`w-full ${cls} p-4 rounded-2xl font-semibold text-lg active:scale-95 transition-all text-left shadow-sm`}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
