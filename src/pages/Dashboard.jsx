import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Bell, Flame, Star, ChevronRight, TrendingUp, Activity } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

// Quick-launch game tiles on the dashboard
const QUICK_GAMES = [
  { path:'/games', emoji:'🃏', key:'memoryMatch',   color:'bg-purple-500' },
  { path:'/games', emoji:'🎨', key:'colorPattern',  color:'bg-pink-500' },
  { path:'/games', emoji:'➗', key:'mathQuiz',      color:'bg-green-500' },
  { path:'/games', emoji:'🌬️', key:'breathing',    color:'bg-sky-500' },
  { path:'/games', emoji:'🔍', key:'wordSearch',    color:'bg-cyan-500' },
  { path:'/games', emoji:'⚡', key:'reactionGame',  color:'bg-yellow-500' },
  { path:'/games', emoji:'📖', key:'storyRecall',   color:'bg-amber-500' },
  { path:'/games', emoji:'👤', key:'faceMemory',    color:'bg-violet-500' },
];

export default function Dashboard() {
  const { t, speak, scores, totalScore, streak, mood, waterCount, reminders, profile, sessionHistory, gamesTriedCount, achievements } = useApp();

  const hour       = new Date().getHours();
  const greeting   = hour < 12 ? t.goodMorning : hour < 17 ? t.goodAfternoon : t.goodEvening;
  const doneCount  = reminders.filter(r => r.done).length;
  const cogPercent = Math.min(100, Math.round(totalScore / 10));

  const weekData = sessionHistory.map((d, i) => ({ day: DAYS[i], score: d.score }));

  const StatChip = ({ icon, val, label, sub, color }) => (
    <div className={`${color} rounded-2xl p-4 border`}>
      <div className="flex items-start justify-between mb-2">
        {icon}
        <span className="text-2xl font-bold text-slate-800">{val}</span>
      </div>
      <p className="text-sm font-semibold text-slate-600 leading-tight">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );

  return (
    <div className="space-y-5">

      {/* ── Hero greeting ──────────────────────────────────────── */}
      <div
        onClick={() => speak(`${greeting} ${profile?.name?.split(' ')[0] || ''}! ${t.tagline}`)}
        className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 rounded-3xl p-6 text-white cursor-pointer active:scale-[0.99] transition-transform shadow-xl shadow-indigo-200 relative overflow-hidden">
        {/* Blobs */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-10 translate-x-10" />
        <div className="absolute bottom-0 left-10 w-28 h-28 bg-white/5 rounded-full translate-y-10" />
        <div className="relative">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-indigo-200 text-sm font-medium mb-1">{t.tagline}</p>
              <h2 className="text-3xl font-bold leading-tight">
                {greeting}, {profile?.name?.split(' ')[0] || t.greeting}!
              </h2>
            </div>
            <div className="text-5xl">
              {hour < 12 ? '🌅' : hour < 17 ? '☀️' : '🌙'}
            </div>
          </div>
          <div className="flex gap-2 flex-wrap mt-4">
            <span className="bg-white/15 backdrop-blur rounded-xl px-3 py-1.5 text-sm font-semibold flex items-center gap-1.5">
              <Flame size={14} className="text-orange-300" /> {streak} {t.streakSuffix}
            </span>
            <span className="bg-white/15 backdrop-blur rounded-xl px-3 py-1.5 text-sm font-semibold flex items-center gap-1.5">
              <Star size={14} className="text-yellow-300" /> {totalScore} {t.pointsSuffix}
            </span>
            <span className="bg-white/15 backdrop-blur rounded-xl px-3 py-1.5 text-sm font-semibold">
              🏅 {achievements.length} {t.badgesLabel}
            </span>
            {mood && (
              <span className="bg-white/15 backdrop-blur rounded-xl px-3 py-1.5 text-sm font-semibold">
                {mood}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Stats row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatChip icon={<Brain size={18} className="text-purple-500" />} val={gamesTriedCount} label={t.gamesPlayed} sub={`/12 ${t.gamesTriedLabel}`} color="bg-purple-50 border-purple-100" />
        <StatChip icon={<TrendingUp size={18} className="text-indigo-500" />} val={`${cogPercent}%`} label={t.cognitiveScore} sub="Score index" color="bg-indigo-50 border-indigo-100" />
        <StatChip icon={<Bell size={18} className="text-emerald-500" />} val={`${doneCount}/${reminders.length}`} label={t.myReminders} sub={`${reminders.length - doneCount} ${t.pendingText}`} color="bg-emerald-50 border-emerald-100" />
        <StatChip icon={<Activity size={18} className="text-blue-500" />} val={`${waterCount}/8`} label={t.drinkWater} sub={t.glasses} color="bg-blue-50 border-blue-100" />
      </div>

      {/* ── Main grid: games + chart ───────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Quick Play (2/3 on desktop) */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800">{t.featuredGames}</h3>
            <Link to="/games" className="text-sm text-indigo-600 font-semibold flex items-center gap-0.5 hover:underline">
              {t.seeAll} <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {QUICK_GAMES.map((g, i) => (
              <Link to={g.path} key={i}
                className={`${g.color} text-white rounded-2xl p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all`}>
                <span className="text-3xl">{g.emoji}</span>
                <p className="text-[10px] font-bold text-center leading-tight text-white/90">{t[g.key]}</p>
              </Link>
            ))}
          </div>

          {/* Weekly chart */}
          <div className="mt-4 bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">{t.weeklyProgress}</h3>
              <Link to="/progress" className="text-xs text-indigo-600 font-semibold hover:underline">{t.viewAll} →</Link>
            </div>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={weekData} margin={{ top:0, right:0, left:-22, bottom:0 }}>
                <XAxis dataKey="day" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 24px rgba(0,0,0,.08)', fontSize:12 }} />
                <Bar dataKey="score" fill="#6366f1" radius={[6,6,0,0]} name={t.score} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cognitive score ring (1/3 on desktop) */}
        <div className="space-y-4">
          {/* Score ring card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex flex-col items-center">
            <h3 className="font-bold text-slate-800 mb-4 self-start">{t.cognitiveScore}</h3>
            <div className="relative w-36 h-36">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="#4f46e5" strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2*Math.PI*38*cogPercent/100} ${2*Math.PI*38*(1-cogPercent/100)}`}
                  style={{ transition:'stroke-dasharray 1s ease' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-3xl font-bold text-indigo-600">{cogPercent}%</p>
                <p className="text-xs text-slate-400">Score</p>
              </div>
            </div>
            <div className="w-full space-y-2 mt-4">
              {[
                { label: t.gamesPlayed,  val: gamesTriedCount, max:12,                color:'bg-purple-400' },
                { label: t.myReminders, val: doneCount,       max:reminders.length,  color:'bg-emerald-400' },
                { label: t.drinkWater,       val: waterCount,     max:8,                 color:'bg-blue-400' },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="text-slate-500">{item.label}</span>
                    <span className="font-bold text-slate-600">{item.val}/{item.max}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className={`${item.color} h-1.5 rounded-full transition-all`}
                      style={{ width:`${Math.min(100,(item.val/item.max)*100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-2">
            <Link to="/chat"
              className="bg-indigo-600 text-white p-4 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-transform shadow-md text-center hover:bg-indigo-700">
              <span className="text-2xl">💬</span>
              <p className="text-xs font-bold">{t.chatTitle}</p>
            </Link>
            <Link to="/journal"
              className="bg-amber-500 text-white p-4 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-transform shadow-md text-center hover:bg-amber-600">
              <span className="text-2xl">📓</span>
              <p className="text-xs font-bold">{t.journalTitle}</p>
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
