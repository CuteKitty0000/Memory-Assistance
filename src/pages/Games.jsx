import React, { useState } from 'react';
import { Brain, Palette, BookOpen, ListOrdered, Hash, Image, Calculator, BookMarked, Grid, Users, Zap, Wind, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MemoryMatch       from '../games/MemoryMatch';
import ColorPattern      from '../games/ColorPattern';
import WordRecall        from '../games/WordRecall';
import DailyRoutine      from '../games/DailyRoutine';
import NumberSequence    from '../games/NumberSequence';
import PictureAssociation from '../games/PictureAssociation';
import MathQuiz          from '../games/MathQuiz';
import StoryRecall       from '../games/StoryRecall';
import WordSearch        from '../games/WordSearch';
import FaceMemory        from '../games/FaceMemory';
import ReactionGame      from '../games/ReactionGame';
import BreathingExercise from '../games/BreathingExercise';

const GAMES = {
  memoryMatch:       { icon:'🃏', lucide:<Brain size={22}/>,       bg:'bg-purple-500', light:'bg-purple-50 border-purple-100',  tag:'memory',   scoreKey:'memoryMatch' },
  faceMemory:        { icon:'👤', lucide:<Users size={22}/>,        bg:'bg-violet-500', light:'bg-violet-50 border-violet-100',  tag:'memory',   scoreKey:'faceMemory' },
  wordRecall:        { icon:'📝', lucide:<BookOpen size={22}/>,     bg:'bg-blue-500',   light:'bg-blue-50 border-blue-100',      tag:'memory',   scoreKey:'wordRecall' },
  colorPattern:      { icon:'🎨', lucide:<Palette size={22}/>,      bg:'bg-pink-500',   light:'bg-pink-50 border-pink-100',      tag:'pattern',  scoreKey:'colorPattern' },
  numberSequence:    { icon:'🔢', lucide:<Hash size={22}/>,         bg:'bg-teal-500',   light:'bg-teal-50 border-teal-100',      tag:'pattern',  scoreKey:'numberSeq' },
  pictureAssociation:{ icon:'🖼️', lucide:<Image size={22}/>,        bg:'bg-indigo-500', light:'bg-indigo-50 border-indigo-100',  tag:'pattern',  scoreKey:'pictureAssoc' },
  storyRecall:       { icon:'📖', lucide:<BookMarked size={22}/>,   bg:'bg-amber-500',  light:'bg-amber-50 border-amber-100',    tag:'language', scoreKey:'storyRecall' },
  wordSearch:        { icon:'🔍', lucide:<Grid size={22}/>,         bg:'bg-cyan-500',   light:'bg-cyan-50 border-cyan-100',      tag:'language', scoreKey:'wordSearch' },
  mathQuiz:          { icon:'➗', lucide:<Calculator size={22}/>,   bg:'bg-green-500',  light:'bg-green-50 border-green-100',    tag:'language', scoreKey:'mathQuiz' },
  dailyRoutine:      { icon:'📋', lucide:<ListOrdered size={22}/>,  bg:'bg-orange-500', light:'bg-orange-50 border-orange-100',  tag:'cognitive',scoreKey:'dailyRoutine' },
  reactionGame:      { icon:'⚡', lucide:<Zap size={22}/>,          bg:'bg-yellow-500', light:'bg-yellow-50 border-yellow-100',  tag:'cognitive',scoreKey:'reaction' },
  breathing:         { icon:'🌬️', lucide:<Wind size={22}/>,         bg:'bg-sky-500',    light:'bg-sky-50 border-sky-100',        tag:'wellness', scoreKey:null },
};

const COMPONENTS = {
  memoryMatch: MemoryMatch, colorPattern: ColorPattern, wordRecall: WordRecall,
  dailyRoutine: DailyRoutine, numberSequence: NumberSequence,
  pictureAssociation: PictureAssociation, mathQuiz: MathQuiz, storyRecall: StoryRecall,
  wordSearch: WordSearch, faceMemory: FaceMemory, reactionGame: ReactionGame,
  breathing: BreathingExercise,
};

function GameCard({ id, meta, label, desc, score, onPlay, newBadge, ptsLabel }) {
  const played = score > 0;
  return (
    <button onClick={onPlay}
      className={`${meta.light} border rounded-2xl p-4 flex flex-col gap-3 active:scale-95 transition-transform text-left w-full`}>
      <div className="flex items-center justify-between">
        <div className={`${meta.bg} text-white p-2.5 rounded-xl shadow-sm`}>{meta.lucide}</div>
        {played
          ? <span className="text-xs font-bold text-slate-500">{score}{ptsLabel}</span>
          : <span className="text-[10px] bg-white border border-slate-200 text-slate-500 px-2 py-0.5 rounded-full font-semibold">{newBadge}</span>}
      </div>
      <div>
        <p className="font-bold text-slate-800 text-sm leading-tight">{label}</p>
        <p className="text-slate-400 text-xs mt-0.5 leading-tight">{desc}</p>
      </div>
    </button>
  );
}

export default function Games() {
  const { t, speak, scores, totalScore } = useApp();
  const [activeGame, setActiveGame]     = useState(null);
  const [category, setCategory]         = useState('all');

  const CATEGORIES = [
    { id:'all',       label: t.allGames,       color:'bg-slate-700 text-white' },
    { id:'memory',    label: t.memoryGames,    color:'bg-purple-500 text-white' },
    { id:'pattern',   label: t.patternGames,   color:'bg-pink-500 text-white' },
    { id:'language',  label: t.languageGames,  color:'bg-blue-500 text-white' },
    { id:'cognitive', label: t.cognitiveGames, color:'bg-orange-500 text-white' },
    { id:'wellness',  label: t.wellnessGames,  color:'bg-sky-500 text-white' },
  ];

  const labels = {
    memoryMatch:       { title: t.memoryMatch,        desc: t.memoryMatchDesc },
    colorPattern:      { title: t.colorPattern,       desc: t.colorPatternDesc },
    wordRecall:        { title: t.wordRecall,          desc: t.wordRecallDesc },
    dailyRoutine:      { title: t.dailyRoutine,        desc: t.dailyRoutineDesc },
    numberSequence:    { title: t.numberSequence,      desc: t.numberSequenceDesc },
    pictureAssociation:{ title: t.pictureAssociation,  desc: t.pictureAssociationDesc },
    mathQuiz:          { title: t.mathQuiz,            desc: t.mathQuizDesc },
    storyRecall:       { title: t.storyRecall,         desc: t.storyRecallDesc },
    wordSearch:        { title: t.wordSearch,          desc: t.wordSearchDesc },
    faceMemory:        { title: t.faceMemory,          desc: t.faceMemoryDesc },
    reactionGame:      { title: t.reactionGame,        desc: t.reactionGameDesc },
    breathing:         { title: t.breathing,           desc: t.breathingDesc },
  };

  if (activeGame) {
    const Comp = COMPONENTS[activeGame];
    return <div className="py-3"><Comp onBack={() => setActiveGame(null)} /></div>;
  }

  const visible = Object.entries(GAMES).filter(([, m]) => category === 'all' || m.tag === category);
  const gamesPlayed = Object.values(scores).filter(s => s > 0).length;

  const grouped = {};
  if (category === 'all') {
    for (const [id, meta] of Object.entries(GAMES)) {
      if (!grouped[meta.tag]) grouped[meta.tag] = [];
      grouped[meta.tag].push(id);
    }
  }

  return (
    <div className="space-y-5 py-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">{t.mindGames}</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">{gamesPlayed}/12</span>
          <div className="w-20 bg-slate-100 rounded-full h-2">
            <div className="bg-indigo-500 h-2 rounded-full transition-all" style={{ width:`${(gamesPlayed/12)*100}%` }} />
          </div>
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setCategory(c.id)}
            className={`flex-shrink-0 px-3.5 py-2 rounded-xl font-semibold text-xs transition-all ${category === c.id ? c.color + ' shadow-sm' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
            {c.label}
          </button>
        ))}
      </div>

      {/* ── "All" mode: show category sections ── */}
      {category === 'all' && (
        <div className="space-y-6">
          {[
            { id:'memory',    heading: t.memoryGames,    subtext: t.trainYourRecall },
            { id:'pattern',   heading: t.patternGames,   subtext: t.spotTheSequence },
            { id:'language',  heading: t.languageGames,  subtext: t.wordsAndStories },
            { id:'cognitive', heading: t.cognitiveGames, subtext: t.speedAndLogic },
            { id:'wellness',  heading: t.wellnessGames,  subtext: t.calmYourMind },
          ].map(section => (
            <div key={section.id}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-bold text-slate-800">{section.heading}</p>
                  <p className="text-xs text-slate-400">{section.subtext}</p>
                </div>
                <button onClick={() => setCategory(section.id)} className="text-xs text-indigo-600 font-semibold flex items-center gap-0.5">
                  {t.seeAll} <ChevronRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-3 lg:grid-cols-4 gap-2">
                {(grouped[section.id] || []).map(id => (
                  <GameCard key={id} id={id} meta={GAMES[id]}
                    label={labels[id].title} desc={labels[id].desc}
                    score={GAMES[id].scoreKey ? (scores[GAMES[id].scoreKey] || 0) : 0}
                    newBadge={t.newBadge} ptsLabel={t.pointsSuffix}
                    onPlay={() => { setActiveGame(id); speak(labels[id].title); }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Filtered category view ── */}
      {category !== 'all' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {visible.map(([id, meta]) => (
            <GameCard key={id} id={id} meta={meta}
              label={labels[id].title} desc={labels[id].desc}
              score={meta.scoreKey ? (scores[meta.scoreKey] || 0) : 0}
              newBadge={t.newBadge} ptsLabel={t.pointsSuffix}
              onPlay={() => { setActiveGame(id); speak(labels[id].title); }} />
          ))}
        </div>
      )}
    </div>
  );
}
