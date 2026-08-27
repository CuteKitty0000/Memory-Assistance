import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line } from 'recharts';
import { BarChart2, List, Star, Flame, Brain, Trophy, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DAYS  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

/* ─── Shared sub-components ──────────────────────────────────── */
function StatCard({ icon, value, label, color }) {
  return (
    <div className={`${color} rounded-2xl p-4 text-center border`}>
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-[10px] font-semibold text-slate-500 mt-0.5 uppercase tracking-wide">{label}</p>
    </div>
  );
}

function ProgressBar({ label, value, max = 100, color = 'bg-indigo-400', right, ptsLabel }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-slate-600 font-medium">{label}</span>
        <span className="font-bold text-slate-700">{right ?? (value > 0 ? `${value} ${ptsLabel}` : '—')}</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2.5">
        <div className={`${color} h-2.5 rounded-full transition-all duration-700`}
          style={{ width:`${Math.min(100, (value/max)*100)}%` }} />
      </div>
    </div>
  );
}

/* ─── Standard (simple) view ────────────────────────────────── */
function StandardView() {
  const { t, scores, totalScore, streak, gamesTriedCount, sessionHistory, achievements, reminders, waterCount } = useApp();

  const weekData   = sessionHistory.map((d, i) => ({ day: DAYS[i], score: d.score }));
  const doneR      = reminders.filter(r => r.done).length;
  const cogPct     = Math.min(100, Math.round(totalScore / 10));

  const BADGE_META = {
    badge_firstGame: { icon:'🏅', label: t.badge_firstGame },
    badge_streak3:   { icon:'🔥', label: t.badge_streak3 },
    badge_score100:  { icon:'⭐', label: t.badge_score100 },
    badge_allGames:  { icon:'🎮', label: t.badge_allGames },
    badge_perfect:   { icon:'💯', label: t.badge_perfect },
    badge_memory:    { icon:'🧠', label: t.badge_memory },
  };

  return (
    <div className="space-y-5">
      {/* Big score ring */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex items-center gap-5">
        <div className="relative w-24 h-24 flex-shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="10" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#4f46e5" strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2*Math.PI*38*cogPct/100} ${2*Math.PI*38*(1-cogPct/100)}`}
              style={{ transition:'stroke-dasharray 1s ease' }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xl font-bold text-indigo-600">{cogPct}%</p>
          </div>
        </div>
        <div className="flex-1">
          <p className="font-bold text-slate-800 text-base mb-3">{t.cognitiveScore}</p>
          <div className="space-y-2">
            <ProgressBar label={t.myReminders}    value={doneR}          max={reminders.length} color="bg-emerald-400" right={`${doneR}/${reminders.length}`} />
            <ProgressBar label={t.gamesPlayed}  value={gamesTriedCount} max={12}               color="bg-purple-400"  right={`${gamesTriedCount}/12`} />
            <ProgressBar label={t.drinkWater}        value={waterCount}      max={8}                color="bg-blue-400"    right={`${waterCount}/8 🥛`} />
          </div>
        </div>
      </div>

      {/* 4 stat chips */}
      <div className="grid grid-cols-4 gap-2">
        <StatCard icon={<Star size={18} className="text-yellow-500" />}   value={totalScore}      label={t.pointsLabel}  color="bg-yellow-50 border-yellow-100" />
        <StatCard icon={<Flame size={18} className="text-orange-500" />}  value={`${streak}d`}    label={t.streakLabel}  color="bg-orange-50 border-orange-100" />
        <StatCard icon={<Brain size={18} className="text-purple-500" />}  value={gamesTriedCount} label={t.gamesLabel}   color="bg-purple-50 border-purple-100" />
        <StatCard icon={<Trophy size={18} className="text-amber-500" />}  value={achievements.length} label={t.badgesLabel} color="bg-amber-50 border-amber-100" />
      </div>

      {/* Simple weekly bar chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">{t.weeklyProgress}</p>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart data={weekData} margin={{ top:0, right:0, left:-22, bottom:0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="day" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 24px rgba(0,0,0,.08)' }} />
            <Bar dataKey="score" fill="#6366f1" radius={[6,6,0,0]} name="Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top 3 game scores */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">🏅 {t.topGames}</p>
        <div className="space-y-3">
          {[
            { label: t.memoryMatch,  key:'memoryMatch',  color:'bg-purple-400' },
            { label: t.colorPattern, key:'colorPattern', color:'bg-pink-400' },
            { label: t.mathQuiz,     key:'mathQuiz',     color:'bg-green-400' },
          ].map(g => (
            <ProgressBar key={g.key} label={g.label} value={scores[g.key]||0} max={100} color={g.color} ptsLabel={t.pointsSuffix} />
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-3">{t.achievements}</p>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(BADGE_META).map(([key, meta]) => {
            const earned = achievements.includes(key);
            return (
              <div key={key} className={`flex flex-col items-center p-3 rounded-2xl border-2 transition-all text-center ${earned ? 'border-amber-200 bg-amber-50' : 'border-slate-100 bg-slate-50 opacity-40'}`}>
                <span className="text-2xl mb-1">{meta.icon}</span>
                <p className="text-[10px] font-bold text-slate-700">{meta.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Detailed (graph) view ─────────────────────────────────── */
function DetailedView() {
  const { t, scores, totalScore, sessionHistory, reminders, waterCount, gamesTriedCount } = useApp();

  const weekData = sessionHistory.map((d,i) => ({ day:DAYS[i], score:d.score, games:d.games }));

  const BADGE_META = {
    badge_firstGame: { icon:'🏅', label: t.badge_firstGame },
    badge_streak3:   { icon:'🔥', label: t.badge_streak3 },
    badge_score100:  { icon:'⭐', label: t.badge_score100 },
    badge_allGames:  { icon:'🎮', label: t.badge_allGames },
    badge_perfect:   { icon:'💯', label: t.badge_perfect },
    badge_memory:    { icon:'🧠', label: t.badge_memory },
  };

  const radarData = [
    { subject: t.memoryGames,    value: Math.min(100, Math.round((scores.memoryMatch+scores.faceMemory+scores.wordRecall)/3)) },
    { subject: t.patternGames,   value: Math.min(100, Math.round((scores.colorPattern+scores.numberSeq+scores.pictureAssoc)/3)) },
    { subject: t.languageGames,  value: Math.min(100, Math.round((scores.wordSearch+scores.storyRecall+scores.mathQuiz)/3)) },
    { subject: t.cognitiveGames, value: Math.min(100, Math.round((scores.dailyRoutine+scores.reaction)/2)) },
    { subject: t.wellnessGames,  value: waterCount * 12 },
  ];

  const gameList = [
    { label:t.memoryMatch,        key:'memoryMatch',  color:'bg-purple-400' },
    { label:t.colorPattern,       key:'colorPattern', color:'bg-pink-400' },
    { label:t.wordRecall,          key:'wordRecall',   color:'bg-blue-400' },
    { label:t.dailyRoutine,        key:'dailyRoutine', color:'bg-orange-400' },
    { label:t.numberSequence,      key:'numberSeq',    color:'bg-teal-400' },
    { label:t.pictureAssociation,  key:'pictureAssoc', color:'bg-indigo-400' },
    { label:t.mathQuiz,            key:'mathQuiz',     color:'bg-green-400' },
    { label:t.storyRecall,         key:'storyRecall',  color:'bg-amber-400' },
    { label:t.wordSearch,          key:'wordSearch',   color:'bg-cyan-400' },
    { label:t.faceMemory,          key:'faceMemory',   color:'bg-violet-400' },
    { label:t.reactionGame,        key:'reaction',     color:'bg-yellow-400' },
  ];

  const doneR = reminders.filter(r=>r.done).length;
  const medR  = reminders.filter(r=>r.title.includes('Medicine') || r.title.includes('medicine'));
  const medDone = medR.filter(r=>r.done).length;

  return (
    <div className="space-y-5">
      {/* Summary stat row */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={<Star size={18} className="text-yellow-500"/>}  value={totalScore}      label={t.totalScore}  color="bg-yellow-50 border-yellow-100"/>
        <StatCard icon={<Brain size={18} className="text-purple-500"/>} value={gamesTriedCount} label={t.gamesPlayed}      color="bg-purple-50 border-purple-100"/>
        <StatCard icon={<TrendingUp size={18} className="text-emerald-500"/>} value={`${doneR}/${reminders.length}`} label={t.myReminders} color="bg-emerald-50 border-emerald-100"/>
      </div>

      {/* Weekly score + games bar chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">📊 {t.weeklyProgress}</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={weekData} margin={{ top:0, right:0, left:-22, bottom:0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="day" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 24px rgba(0,0,0,.08)' }} />
            <Bar dataKey="score" fill="#6366f1" radius={[5,5,0,0]} name="Score" />
            <Bar dataKey="games" fill="#a5b4fc" radius={[5,5,0,0]} name="Games" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Score history line chart */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">📈 {t.cognitiveHistory}</p>
        <ResponsiveContainer width="100%" height={130}>
          <LineChart data={weekData} margin={{ top:4, right:4, left:-22, bottom:0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="day" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 24px rgba(0,0,0,.08)' }} />
            <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5} dot={{ fill:'#6366f1', r:4 }} name="Score" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Skills radar */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">🕸️ {t.skillsRadar}</p>
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData} margin={{ top:0, right:20, left:20, bottom:0 }}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize:12, fill:'#64748b' }} />
            <Radar dataKey="value" fill="#6366f1" fillOpacity={0.2} stroke="#6366f1" strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Health adherence */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">💊 {t.medicineAdherence}</p>
        <div className="space-y-3">
          <ProgressBar label={t.medicineTakenLabel} value={medDone}   max={Math.max(1,medR.length)} color="bg-red-400"     right={`${medDone}/${medR.length}`} />
          <ProgressBar label={t.waterIntakeProgress}   value={waterCount} max={8}                      color="bg-blue-400"    right={`${waterCount}/8`} />
          <ProgressBar label={t.remindersDoneLabel} value={doneR}     max={reminders.length}        color="bg-emerald-400" right={`${doneR}/${reminders.length}`} />
        </div>
      </div>

      {/* All game scores */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-4">🎮 {t.allGameScores}</p>
        <div className="space-y-3">
          {gameList.map(g => (
            <ProgressBar key={g.key} label={g.label} value={scores[g.key]||0} max={100} color={g.color} ptsLabel={t.pointsSuffix} />
          ))}
        </div>
      </div>

      {/* All badges */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="font-bold text-slate-800 mb-3">{t.achievements}</p>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(BADGE_META).map(([key, meta]) => {
            const earned = useApp().achievements.includes(key);
            return (
              <div key={key} className={`flex flex-col items-center p-3 rounded-2xl border-2 text-center ${earned ? 'border-amber-200 bg-amber-50' : 'border-slate-100 bg-slate-50 opacity-40'}`}>
                <span className="text-2xl mb-1">{meta.icon}</span>
                <p className="text-[10px] font-bold text-slate-700">{meta.label}</p>
                {earned && <p className="text-[9px] text-amber-600 font-bold mt-0.5">{t.earnedBadge}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Page wrapper ───────────────────────────────────────────── */
export default function Progress() {
  const { t } = useApp();
  const [view, setView] = useState('standard'); // standard | detailed

  return (
    <div className="space-y-4 py-3">

      {/* Toggle */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">{t.progress}</h2>
        <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
          <button onClick={() => setView('standard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${view === 'standard' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>
            <List size={14} /> {t.standardView}
          </button>
          <button onClick={() => setView('detailed')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${view === 'detailed' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>
            <BarChart2 size={14} /> {t.detailedView}
          </button>
        </div>
      </div>

      {view === 'standard' ? <StandardView /> : <DetailedView />}
    </div>
  );
}
