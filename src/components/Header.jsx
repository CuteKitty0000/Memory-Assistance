import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Bell, Pencil, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PAGE_MAP = (t) => ({
  '/':          { title: t.home,          desc: t.pageDescHome },
  '/games':     { title: t.mindGames,     desc: t.pageDescGames },
  '/health':    { title: t.health,        desc: t.pageDescHealth },
  '/progress':  { title: t.progress,      desc: t.pageDescProgress },
  '/caregiver': { title: t.caregiver,     desc: t.pageDescCaregiver },
  '/chat':      { title: t.chatTitle,     desc: t.pageDescChat },
  '/journal':   { title: t.journalTitle,  desc: t.pageDescJournal },
  '/settings':  { title: t.settingsTitle, desc: t.pageDescSettings },
});

export default function Header() {
  const { t, voiceEnabled, toggleVoice, profile, updatePatientName, alerts } = useApp();
  const location = useLocation();
  const [editing, setEditing]  = useState(false);
  const [draft, setDraft]      = useState('');
  const [time, setTime]        = useState(new Date());
  const inputRef               = useRef(null);
  const unread                 = alerts.filter(a => !a.read).length;

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const page = PAGE_MAP(t)[location.pathname] || PAGE_MAP(t)['/'];

  const startEdit = () => { setDraft(profile?.name || ''); setEditing(true); setTimeout(() => inputRef.current?.focus(), 50); };
  const commitEdit = () => { if (draft.trim()) updatePatientName(draft.trim()); setEditing(false); };

  return (
    <header className="bg-white border-b border-slate-100 flex-shrink-0 z-20">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16 gap-4">

        {/* ── Left: Mobile logo / Desktop page title ── */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile brand */}
          <div className="flex items-center gap-2 lg:hidden flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-base shadow">🧠</div>
            <span className="font-bold text-indigo-600 text-base">{t.appName}</span>
          </div>
          {/* Desktop page breadcrumb */}
          <div className="hidden lg:block min-w-0">
            <h1 className="text-base font-bold text-slate-800 leading-tight">{page.title}</h1>
            <p className="text-xs text-slate-400">{page.desc}</p>
          </div>
        </div>

        {/* ── Right controls ─────────────────────── */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Live clock (desktop) */}
          <div className="hidden lg:flex flex-col items-end text-right mr-2">
            <p className="text-sm font-bold text-slate-700 leading-tight">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
            <p className="text-xs text-slate-400">
              {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
            </p>
          </div>

          {/* Voice */}
          <button onClick={toggleVoice}
            className={`p-2.5 rounded-xl transition-all active:scale-95 ${voiceEnabled ? 'bg-indigo-50 text-indigo-600 border border-indigo-200' : 'bg-slate-100 text-slate-400'}`}
            title={t.voiceAssist}>
            {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 bg-slate-100 text-slate-500 rounded-xl active:scale-95">
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            )}
          </button>

          {/* Editable patient name pill */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 min-w-0">
            <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm">
              {profile?.name?.[0]?.toUpperCase() || 'P'}
            </div>
            {editing ? (
              <div className="flex items-center gap-1">
                <input ref={inputRef} value={draft} onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => { if (e.key==='Enter') commitEdit(); if (e.key==='Escape') setEditing(false); }}
                  className="w-24 bg-transparent border-b border-indigo-400 text-sm font-semibold focus:outline-none text-slate-800" />
                <button onClick={commitEdit} className="text-emerald-600 flex-shrink-0"><Check size={14} /></button>
                <button onClick={() => setEditing(false)} className="text-slate-400 flex-shrink-0"><X size={14} /></button>
              </div>
            ) : (
              <button onClick={startEdit} className="flex items-center gap-1.5 group max-w-[120px]">
                <span className="text-sm font-semibold text-slate-700 truncate">{profile?.name || 'Patient'}</span>
                <Pencil size={11} className="text-slate-300 group-hover:text-indigo-400 transition-colors flex-shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
