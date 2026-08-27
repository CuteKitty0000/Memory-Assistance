import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Pill, Droplet, Calendar, Utensils, CheckCircle2, Circle, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ICON_MAP = {
  pill: <Pill size={30} />,
  droplet: <Droplet size={30} />,
  calendar: <Calendar size={30} />,
  utensils: <Utensils size={30} />,
};
const COLOR_MAP = {
  red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200', btn: 'bg-red-500' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', btn: 'bg-blue-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', btn: 'bg-orange-500' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', btn: 'bg-purple-500' },
};

export default function Reminders() {
  const { t, reminders, toggleReminder, speak } = useApp();

  const doneCount = reminders.filter(r => r.done).length;

  return (
    <div className="space-y-5 py-4">
      <div className="flex items-center gap-3">
        <Link to="/" className="p-2 bg-gray-100 rounded-xl active:scale-95 text-gray-600">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="text-2xl font-bold text-gray-800">{t.todayReminders}</h2>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600 font-medium">{t.done}: {doneCount}/{reminders.length}</span>
          <Sun className="text-amber-500" size={20} />
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="bg-amber-400 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(doneCount / reminders.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Reminder List */}
      <div className="space-y-3">
        {reminders.map((reminder) => {
          const colors = COLOR_MAP[reminder.color];
          return (
            <div
              key={reminder.id}
              onClick={() => speak(`${t[reminder.title] || reminder.title} at ${reminder.time}`)}
              className={`bg-white p-5 rounded-2xl border-2 ${colors.border} shadow-sm flex items-center gap-4 transition-all ${reminder.done ? 'opacity-60' : ''}`}
            >
              <div className={`p-3 rounded-2xl ${colors.bg} ${colors.text} flex-shrink-0`}>
                {ICON_MAP[reminder.icon]}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`text-xl font-bold ${reminder.done ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                  {t[reminder.title] || reminder.title}
                </h3>
                <p className="text-gray-500 text-base font-medium">{reminder.time}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); toggleReminder(reminder.id); speak(t.done); }}
                className={`flex-shrink-0 p-2 rounded-xl active:scale-95 transition-all ${reminder.done ? 'text-green-500' : `${colors.btn} text-white shadow-sm`}`}
              >
                {reminder.done ? <CheckCircle2 size={32} /> : <Circle size={32} />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
