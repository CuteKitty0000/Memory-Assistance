import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home, Brain, Heart, BarChart2, Users,
  MessageCircle, BookOpen, Settings, Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const PRIMARY_NAV = [
  { to:'/',          icon:Home,          labelKey:'home' },
  { to:'/games',     icon:Brain,         labelKey:'games' },
  { to:'/health',    icon:Heart,         labelKey:'health' },
  { to:'/progress',  icon:BarChart2,     labelKey:'progress' },
  { to:'/caregiver', icon:Users,         labelKey:'caregiver', badge:'alerts' },
];
const EXTRA_NAV = [
  { to:'/chat',      icon:MessageCircle, labelKey:'chatTitle',    isNew:true },
  { to:'/journal',   icon:BookOpen,      labelKey:'journalTitle' },
];

export default function Sidebar() {
  const { t, profile, alerts } = useApp();
  const unread = alerts.filter(a => !a.read).length;

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-950 text-white flex-shrink-0 border-r border-slate-800">

      {/* ── Brand ─────────────────────────────── */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-xl shadow-lg flex-shrink-0">
          🧠
        </div>
        <div className="min-w-0">
          <p className="font-bold text-white leading-tight">{t.appName}</p>
          <p className="text-xs text-slate-400 truncate">{t.appSubtitle}</p>
        </div>
      </div>

      {/* ── Primary nav ───────────────────────── */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-hide">
        {PRIMARY_NAV.map(({ to, icon: Icon, labelKey, badge }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`
            }>
            {({ isActive }) => (<>
              <Icon size={19} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className="font-medium text-sm">{t[labelKey]}</span>
              {badge === 'alerts' && unread > 0 && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </>)}
          </NavLink>
        ))}

        {/* Divider */}
        <div className="h-px bg-slate-800 my-3" />
        <p className="text-[10px] uppercase tracking-widest text-slate-600 px-3 mb-2">Features</p>

        {EXTRA_NAV.map(({ to, icon: Icon, labelKey, isNew }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`
            }>
            {({ isActive }) => (<>
              <Icon size={19} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className="font-medium text-sm">{t[labelKey]}</span>
              {isNew && (
                <span className="ml-auto text-[10px] bg-emerald-500 text-white px-1.5 py-0.5 rounded-full font-bold">NEW</span>
              )}
            </>)}
          </NavLink>
        ))}
      </nav>

      {/* ── Bottom: Settings + patient ─────────── */}
      <div className="border-t border-slate-800 px-3 py-3 space-y-0.5">
        <NavLink to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
              isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`
          }>
          {({ isActive }) => (<>
            <Settings size={19} strokeWidth={isActive ? 2.5 : 1.8} />
            <span className="font-medium text-sm">{t.settings}</span>
          </>)}
        </NavLink>

        {/* Patient card */}
        <div className="flex items-center gap-3 px-3 py-3 mt-1 bg-slate-900 rounded-xl border border-slate-800">
          <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold flex-shrink-0 shadow">
            {profile?.name?.[0]?.toUpperCase() || 'P'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white text-sm font-semibold truncate leading-tight">{profile?.name || 'Patient'}</p>
            <p className="text-slate-400 text-xs">{t.patientAgeLabel} {profile?.age} • {profile?.id}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
