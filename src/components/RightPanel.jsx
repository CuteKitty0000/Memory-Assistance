import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Plus, Phone, Flame, Star, Heart, Wind } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RightPanel() {
  const { t, reminders, toggleReminder, waterCount, addWater, mood, logMood, profile, totalScore, streak } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pending   = reminders.filter(r => !r.done).slice(0, 4);
  const doneCount = reminders.filter(r => r.done).length;

  const MOODS = [
    { emoji:'😄', label: t.great  },
    { emoji:'😊', label: t.okay   },
    { emoji:'😴', label: t.tired  },
    { emoji:'😢', label: t.low    },
  ];

  // Daily brain tips
  const TIPS = [
    "Try counting backwards from 50 by 3s — an excellent mental workout! 🧮",
    "Name 5 things you can see right now. Mindfulness boosts memory.",
    "Hum a familiar tune from childhood — music strengthens brain connections! 🎵",
    "Recall what you had for breakfast 3 days ago. Great memory exercise!",
    "Say the alphabet while tapping your fingers — coordination + recall!",
    "Think of 3 people you love and say their names aloud. Warmth = good medicine! ❤️",
    "Deep breathing for 60 seconds improves focus and reduces anxiety. 🌬️",
    "Try to recall 5 things you are grateful for today. Gratitude = good medicine!",
    "Name all the animals you can think of starting with 'M'. Go!",
    "Look outside and notice 3 new things you haven't noticed before.",
  ];
  const tipIndex = new Date().getDate() % TIPS.length;

  return (
    <aside className="hidden xl:flex flex-col w-80 bg-white border-l border-slate-100 flex-shrink-0 overflow-y-auto">
      <div className="p-5 space-y-4">

        {/* ── Live Clock ─────────────────────────── */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 text-white text-center shadow-lg">
          <p className="text-5xl font-bold tracking-tight tabular-nums">
            {time.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}
          </p>
          <p className="text-indigo-200 text-sm mt-1 font-medium">
            {time.toLocaleDateString([], { weekday:'long', month:'long', day:'numeric' })}
          </p>
          <div className="flex justify-center gap-4 mt-3 text-sm font-semibold">
            <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1">
              <Flame size={14} className="text-orange-300" /> {streak}d
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1">
              <Star size={14} className="text-yellow-300" /> {totalScore}
            </div>
          </div>
        </div>

        {/* ── Brain Tip ──────────────────────────── */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
          <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">💡 {t.dailyTip}</p>
          <p className="text-sm text-amber-900 leading-relaxed font-medium">{TIPS[tipIndex]}</p>
        </div>

        {/* ── Upcoming Reminders ─────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Bell size={14} className="text-indigo-500" /> {t.upcoming}
            </h3>
            <Link to="/health" className="text-xs text-indigo-600 font-semibold hover:underline">
              {t.viewAll} →
            </Link>
          </div>
          {/* Progress bar */}
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>{doneCount}/{reminders.length} {t.completedCount}</span>
              <span className="font-semibold">{Math.round((doneCount/reminders.length)*100)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div className="bg-emerald-400 h-1.5 rounded-full transition-all duration-500"
                style={{ width:`${(doneCount/reminders.length)*100}%` }} />
            </div>
          </div>
          <div className="space-y-2">
            {pending.length === 0 ? (
              <p className="text-center text-emerald-600 font-semibold text-sm py-2">All done! 🎉</p>
            ) : pending.map(r => (
              <div key={r.id}
                className="flex items-center gap-2.5 bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-100">
                <span className="text-lg flex-shrink-0">
                  {r.icon==='pill' ? '💊' : r.icon==='droplet' ? '💧' : r.icon==='calendar' ? '📅' : r.icon==='walk' ? '🚶' : '🍽️'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700 truncate leading-tight">{t[r.title] || r.title}</p>
                  <p className="text-xs text-slate-400">{r.time}</p>
                </div>
                <button onClick={() => toggleReminder(r.id)}
                  className="w-5 h-5 rounded-full border-2 border-slate-300 hover:border-emerald-400 hover:bg-emerald-50 transition-all flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Water Intake ───────────────────────── */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-blue-800 text-sm">{t.waterIntakeLabel}</h3>
            <span className="text-blue-600 font-bold text-sm">{waterCount}/8 {t.glasses}</span>
          </div>
          <div className="flex gap-1.5 mb-3">
            {Array.from({length:8}).map((_,i) => (
              <div key={i} className={`flex-1 h-5 rounded-md transition-all ${i < waterCount ? 'bg-blue-400 shadow-sm' : 'bg-blue-100'}`} />
            ))}
          </div>
          <button onClick={addWater} disabled={waterCount >= 8}
            className="w-full bg-blue-500 text-white text-sm py-2 rounded-xl font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform disabled:opacity-40">
            <Plus size={14} /> {t.logWater}
          </button>
        </div>

        {/* ── Mood ───────────────────────────────── */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4">
          <h3 className="font-bold text-slate-800 text-sm mb-3">{t.howAreYou}</h3>
          <div className="grid grid-cols-4 gap-1.5">
            {MOODS.map(m => (
              <button key={m.label} onClick={() => logMood(m.label)}
                className={`flex flex-col items-center p-2.5 rounded-xl border-2 transition-all active:scale-95 ${
                  mood === m.label ? 'border-indigo-400 bg-indigo-50' : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                }`}>
                <span className="text-2xl">{m.emoji}</span>
                <span className="text-[9px] text-slate-500 mt-0.5 font-medium">{m.label}</span>
              </button>
            ))}
          </div>
          {mood && <p className="text-xs text-emerald-600 font-bold text-center mt-2">{t.moodLogged}</p>}
        </div>

        {/* ── Breathing Quick Link ───────────────── */}
        <Link to="/health"
          className="flex items-center gap-3 bg-teal-50 border border-teal-100 rounded-2xl p-4 hover:bg-teal-100 transition-colors active:scale-[0.98]">
          <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center flex-shrink-0">
            <Wind size={20} />
          </div>
          <div>
            <p className="font-bold text-teal-800 text-sm">{t.breathing}</p>
            <p className="text-teal-600 text-xs">{t.breathingDesc}</p>
          </div>
        </Link>

        {/* ── Emergency SOS ─────────────────────── */}
        <a href={`tel:${profile?.emergencyContact || '112'}`}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-red-200">
          <Phone size={18} /> {t.needHelp} — {t.callCaregiver}
        </a>

      </div>
    </aside>
  );
}
