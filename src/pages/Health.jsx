import React, { useState } from 'react';
import { Pill, Droplet, Calendar, Utensils, Footprints, CheckCircle2, Circle, Sun, Wind, Plus, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BreathingExercise from '../games/BreathingExercise';

/* ─── Icon + color maps ────────────────────────────────────── */
const ICON_MAP = {
  pill:     <Pill     size={24} />,
  droplet:  <Droplet  size={24} />,
  calendar: <Calendar size={24} />,
  utensils: <Utensils size={24} />,
  walk:     <Footprints size={24} />,
};

// Safe fallback — green added, default provided
const COLOR_MAP = {
  red:    { bg:'bg-red-100',    text:'text-red-600',    border:'border-red-200',    btn:'bg-red-500'    },
  blue:   { bg:'bg-blue-100',   text:'text-blue-600',   border:'border-blue-200',   btn:'bg-blue-500'   },
  orange: { bg:'bg-orange-100', text:'text-orange-600', border:'border-orange-200', btn:'bg-orange-500' },
  purple: { bg:'bg-purple-100', text:'text-purple-600', border:'border-purple-200', btn:'bg-purple-500' },
  green:  { bg:'bg-green-100',  text:'text-green-600',  border:'border-green-200',  btn:'bg-green-500'  },
  teal:   { bg:'bg-teal-100',   text:'text-teal-600',   border:'border-teal-200',   btn:'bg-teal-500'   },
};
const DEFAULT_COLORS = { bg:'bg-slate-100', text:'text-slate-600', border:'border-slate-200', btn:'bg-slate-500' };

export default function Health() {
  const { t, reminders, toggleReminder, speak, mood, logMood, waterCount, addWater } = useApp();
  const [tab, setTab] = useState('reminders');
  const [showBreathing, setShowBreathing] = useState(false);

  const MOODS = [
    { key:'great', emoji:'😄', label: t.great, color:'text-green-600 bg-green-50 border-green-300' },
    { key:'okay',  emoji:'😊', label: t.okay,  color:'text-blue-600 bg-blue-50 border-blue-300' },
    { key:'tired', emoji:'😴', label: t.tired, color:'text-orange-600 bg-orange-50 border-orange-300' },
    { key:'low',   emoji:'😢', label: t.low,   color:'text-purple-600 bg-purple-50 border-purple-300' },
  ];

  const doneCount = reminders.filter(r => r.done).length;

  if (showBreathing) {
    return (
      <div className="py-3">
        <BreathingExercise onBack={() => setShowBreathing(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">{t.health}</h2>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Heart size={15} className="text-red-400" />
          <span>{doneCount}/{reminders.length} {t.completedCount}</span>
        </div>
      </div>

      {/* ── Tab toggle ───────────────────────────────────────── */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl">
        {['reminders','wellness'].map(tab_ => (
          <button key={tab_} onClick={() => setTab(tab_)}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${tab===tab_ ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            {tab_==='reminders' ? `🔔 ${t.myReminders}` : `🌿 ${t.wellness}`}
          </button>
        ))}
      </div>

      {/* ─────────── REMINDERS TAB ─────────── */}
      {tab==='reminders' && (
        <>
          {/* Progress */}
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600 font-semibold text-sm">{doneCount}/{reminders.length} {t.completedCount}</span>
              <Sun className="text-amber-500" size={18} />
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5">
              <div className="bg-amber-400 h-2.5 rounded-full transition-all duration-500"
                style={{ width:`${reminders.length ? (doneCount/reminders.length)*100 : 0}%` }} />
            </div>
            {doneCount === reminders.length && reminders.length > 0 && (
              <p className="text-center text-emerald-600 font-bold text-sm mt-2">All tasks done for today! 🎉</p>
            )}
          </div>

          {/* Desktop: 2-column grid for reminders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {reminders.map(reminder => {
              const colors = COLOR_MAP[reminder.color] || DEFAULT_COLORS;
              const icon   = ICON_MAP[reminder.icon] || ICON_MAP['pill'];
              return (
                <div key={reminder.id}
                  onClick={() => speak(`${t[reminder.title] || reminder.title}`)}
                  className={`bg-white p-4 rounded-2xl border-2 ${colors.border} shadow-sm flex items-center gap-3 transition-all cursor-pointer ${reminder.done ? 'opacity-50' : 'hover:shadow-md'}`}>
                  <div className={`p-2.5 rounded-xl ${colors.bg} ${colors.text} flex-shrink-0`}>
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold ${reminder.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {t[reminder.title] || reminder.title}
                    </p>
                    <p className="text-slate-400 text-sm font-medium">{reminder.time}</p>
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); toggleReminder(reminder.id); if (!reminder.done) speak(t.done); }}
                    className={`flex-shrink-0 p-1.5 rounded-xl active:scale-95 transition-all ${reminder.done ? 'text-emerald-500' : `${colors.btn} text-white shadow-sm`}`}>
                    {reminder.done ? <CheckCircle2 size={26} /> : <Circle size={26} />}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* ─────────── WELLNESS TAB ─────────── */}
      {tab==='wellness' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Mood tracker */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <p className="font-bold text-slate-800 mb-4 text-lg">{t.howAreYou}</p>
            <div className="grid grid-cols-4 gap-2">
              {MOODS.map(m => (
                <button key={m.key} onClick={() => { logMood(m.label); speak(m.label); }}
                  className={`flex flex-col items-center p-3 rounded-2xl border-2 transition-all active:scale-95 ${mood===m.label ? m.color+' border-current' : 'border-slate-200 bg-slate-50 hover:border-slate-300'}`}>
                  <span className="text-3xl">{m.emoji}</span>
                  <span className="text-xs font-medium mt-1 text-slate-600">{m.label}</span>
                </button>
              ))}
            </div>
            {mood && <p className="text-center text-emerald-600 font-semibold text-sm mt-3">{t.moodLogged}</p>}
          </div>

          {/* Water tracker */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex justify-between items-center mb-3">
              <p className="font-bold text-slate-800 text-lg">{t.waterIntakeLabel}</p>
              <span className="text-blue-600 font-bold">{waterCount}/8 {t.glasses}</span>
            </div>
            <div className="flex gap-2 flex-wrap mb-4">
              {Array.from({length:8}).map((_,i) => (
                <div key={i}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${i<waterCount ? 'bg-blue-400 text-white shadow-sm' : 'bg-blue-50 text-blue-200 border-2 border-blue-100'}`}>
                  💧
                </div>
              ))}
            </div>
            <button onClick={() => { addWater(); speak(t.waterLogged || 'Logged!'); }}
              disabled={waterCount>=8}
              className="w-full bg-blue-500 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50">
              <Plus size={20} /> {t.logWater}
            </button>
            {waterCount>=8 && <p className="text-center text-emerald-600 font-semibold text-sm mt-2">Great job! 8 glasses done! 🎉</p>}
          </div>

          {/* Breathing exercise (full width) */}
          <div className="lg:col-span-2">
            <button onClick={() => setShowBreathing(true)}
              className="w-full bg-gradient-to-r from-teal-500 to-sky-500 text-white p-5 rounded-2xl flex items-center gap-4 active:scale-[0.98] transition-transform shadow-md hover:shadow-lg">
              <div className="bg-white/20 p-3 rounded-2xl flex-shrink-0">
                <Wind size={32} />
              </div>
              <div className="text-left">
                <p className="font-bold text-xl">{t.breathing}</p>
                <p className="text-teal-100 text-sm mt-0.5">{t.breathingDesc}</p>
              </div>
              <div className="ml-auto bg-white/20 px-4 py-2 rounded-xl text-sm font-bold">
                Start →
              </div>
            </button>
          </div>

          {/* Health tips */}
          <div className="lg:col-span-2 bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
            <p className="font-bold text-emerald-800 mb-3">💚 Daily Health Tips</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { icon:'🚶', tip:'A 15-minute morning walk improves blood flow to the brain.' },
                { icon:'😴', tip:'7-8 hours of sleep helps consolidate your memories.' },
                { icon:'🥗', tip:'Eat colourful fruits & vegetables to boost brain health.' },
              ].map((h,i) => (
                <div key={i} className="bg-white rounded-xl p-3 flex items-start gap-3 shadow-sm border border-emerald-100">
                  <span className="text-2xl flex-shrink-0">{h.icon}</span>
                  <p className="text-sm text-emerald-900 font-medium leading-relaxed">{h.tip}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
