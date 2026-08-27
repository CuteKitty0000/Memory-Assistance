import React, { useState } from 'react';
import { BookOpen, Calendar, Save, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TAGS = ['tagGoodDay','tagRegular','tagTired','tagDifficult'];
const TAG_COLORS = {
  tagGoodDay:   'bg-emerald-100 text-emerald-700 border-emerald-300',
  tagRegular:   'bg-blue-100 text-blue-700 border-blue-300',
  tagTired:     'bg-orange-100 text-orange-700 border-orange-300',
  tagDifficult: 'bg-red-100 text-red-700 border-red-300',
};

function load(key, def) { try { const v=localStorage.getItem(key); return v?JSON.parse(v):def; } catch { return def; } }
function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

export default function Journal() {
  const { t, speak } = useApp();

  // Journal state — persisted in localStorage
  const [entries, setEntries] = useState(() => load('smriti-journal', []));
  const [text, setText]       = useState('');
  const [tag, setTag]         = useState('tagGoodDay');
  const [saved, setSaved]     = useState(false);
  const [expanded, setExpanded] = useState(null);

  const today = new Date().toLocaleDateString([], { weekday:'long', month:'long', day:'numeric', year:'numeric' });
  const todayShort = new Date().toISOString().split('T')[0];

  const saveEntry = () => {
    if (!text.trim()) return;
    const entry = {
      id: Date.now(),
      text: text.trim(),
      tag,
      date: today,
      dateKey: todayShort,
      time: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }),
    };
    const updated = [entry, ...entries];
    setEntries(updated);
    save('smriti-journal', updated);
    setText('');
    setSaved(true);
    speak(t.entrySaved);
    setTimeout(() => setSaved(false), 2000);
  };

  const deleteEntry = (id) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    save('smriti-journal', updated);
  };

  const WORDS_GOAL = 50;
  const wordCount  = text.trim().split(/\s+/).filter(Boolean).length;
  const pct        = Math.min(100, (wordCount / WORDS_GOAL) * 100);

  return (
    <div className="space-y-5">

      {/* ── Page header ────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t.journalTitle}</h2>
          <p className="text-sm text-slate-400">{t.journalGreeting}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Calendar size={16} />
          <span className="font-medium">{today}</span>
        </div>
      </div>

      {/* ── Desktop layout: editor left, entries right ─ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

        {/* Write entry (lg: 3/5 width) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={18} className="text-amber-500" />
              <h3 className="font-bold text-slate-800">{t.todayEntry}</h3>
            </div>

            {/* Tag selector */}
            <div className="flex gap-2 flex-wrap mb-4">
              {TAGS.map(tk => (
                <button key={tk} onClick={() => setTag(tk)}
                  className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold transition-all active:scale-95 ${
                    tag === tk ? TAG_COLORS[tk] : 'border-slate-200 text-slate-400 hover:border-slate-300'
                  }`}>
                  {t[tk]}
                </button>
              ))}
            </div>

            {/* Writing area */}
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={t.writeEntry}
              rows={8}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-slate-800 leading-relaxed resize-none focus:outline-none focus:border-indigo-300 focus:bg-white transition-colors text-base"
            />

            {/* Word count progress */}
            <div className="mt-3">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>{wordCount} words</span>
                <span>Goal: {WORDS_GOAL} words</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5">
                <div className="bg-amber-400 h-1.5 rounded-full transition-all duration-500"
                  style={{ width:`${pct}%` }} />
              </div>
            </div>

            {/* Save button */}
            <button onClick={saveEntry} disabled={!text.trim()}
              className={`mt-4 w-full py-3.5 rounded-2xl font-bold text-base active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-40 ${
                saved ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white hover:bg-amber-600'
              }`}>
              <Save size={18} />
              {saved ? t.entrySaved : t.saveEntry}
            </button>
          </div>

          {/* Prompts */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
            <p className="font-bold text-amber-800 mb-3">💡 Writing Prompts</p>
            <ul className="space-y-2 text-sm text-amber-900">
              {[
                'What is one thing that made you smile today?',
                'Who are you thinking about? What would you tell them?',
                'Describe something beautiful you noticed today.',
                'What are you looking forward to tomorrow?',
                'Write about a happy memory from long ago.',
              ].map((p,i) => (
                <li key={i} className="flex gap-2 cursor-pointer hover:text-amber-700 transition-colors"
                  onClick={() => setText(prev => prev ? prev + ' ' + p : p)}>
                  <span className="text-amber-400 flex-shrink-0">→</span> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Past entries (lg: 2/5 width) */}
        <div className="lg:col-span-2">
          <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <Calendar size={16} className="text-indigo-500" /> {t.pastEntries}
            <span className="ml-auto text-xs text-slate-400 font-normal">{entries.length} entries</span>
          </h3>

          {entries.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
              <p className="text-3xl mb-3">📓</p>
              <p className="text-slate-500 font-medium">{t.noEntries}</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {entries.map(entry => (
                <div key={entry.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-xs text-slate-400 font-medium">{entry.date} · {entry.time}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border mt-1 inline-block ${TAG_COLORS[entry.tag]}`}>
                          {t[entry.tag] || entry.tag}
                        </span>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button onClick={() => setExpanded(expanded===entry.id ? null : entry.id)}
                          className="p-1.5 text-slate-300 hover:text-indigo-500 transition-colors">
                          {expanded===entry.id ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                        </button>
                        <button onClick={() => deleteEntry(entry.id)}
                          className="p-1.5 text-slate-300 hover:text-red-500 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className={`text-sm text-slate-700 leading-relaxed ${expanded===entry.id ? '' : 'line-clamp-3'}`}>
                      {entry.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
