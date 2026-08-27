import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Brain, Heart, BarChart2, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navigation() {
  const { t, alerts } = useApp();
  const unread = alerts.filter(a => !a.read).length;

  const items = [
    { to:'/',          icon:Home,      label: t.home },
    { to:'/games',     icon:Brain,     label: t.games },
    { to:'/health',    icon:Heart,     label: t.health },
    { to:'/progress',  icon:BarChart2, label: t.progress },
    { to:'/caregiver', icon:Users,     label: t.caregiver, badge: unread },
  ];

  // Hidden on desktop — sidebar takes over (lg:hidden)
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-30"
      style={{ paddingBottom:'env(safe-area-inset-bottom)' }}>
      <div className="max-w-2xl mx-auto flex justify-around">
        {items.map(({ to, icon:Icon, label, badge }) => (
          <NavLink key={to} to={to} end={to=='/'}
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 rounded-xl transition-all relative min-w-[52px] ${isActive ? 'text-indigo-600' : 'text-slate-400'}`
            }>
            {({ isActive }) => (<>
              <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-indigo-50' : ''}`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span className="text-[10px] font-medium mt-0.5">{label}</span>
              {badge > 0 && (
                <span className="absolute top-1 right-1.5 bg-red-500 text-white text-[9px] font-bold min-w-[15px] h-[15px] px-0.5 rounded-full flex items-center justify-center">
                  {badge}
                </span>
              )}
            </>)}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
