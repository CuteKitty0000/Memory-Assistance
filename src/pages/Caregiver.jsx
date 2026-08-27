import React, { useState } from 'react';
import { TrendingUp, AlertCircle, CalendarClock, DownloadCloud, Brain, Bell, Phone, FileText, Send, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Caregiver() {
  const { t, scores, totalScore, gamesTriedCount, reminders, sessionHistory, profile, alerts, markAlertRead, caregiverNotes, addCaregiverNote } = useApp();
  const [noteText, setNoteText] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  const doneReminders = reminders.filter(r => r.done).length;
  const cogPercent = Math.min(100, Math.round(totalScore / 10));
  const unreadAlerts = alerts.filter(a => !a.read);

  const weekData = sessionHistory.map((d, i) => ({ day: DAYS[i] || `D${i + 1}`, score: d.score, games: d.games }));

  const saveNote = () => {
    if (!noteText.trim()) return;
    addCaregiverNote(noteText.trim());
    setNoteText('');
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const sendAlert = () => {
    setAlertSent(true);
    setTimeout(() => setAlertSent(false), 3000);
  };

  return (
    <div className="space-y-5 py-3">
      {/* Patient Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-5 rounded-3xl shadow-lg">
        <p className="text-blue-200 text-sm mb-1">{t.patientProgress}</p>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-bold">{profile?.name || 'Patient'}</h3>
            <p className="text-blue-200 text-sm">{t.patientAgeLabel} {profile?.age} · {profile?.id}</p>
            <p className="text-blue-200 text-xs mt-1">📞 {profile?.caregiverPhone}</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">{cogPercent}%</p>
            <p className="text-blue-200 text-xs">{t.cognitiveScore}</p>
          </div>
        </div>
        <div className="mt-3 w-full bg-blue-500 rounded-full h-2">
          <div className="bg-white h-2 rounded-full transition-all" style={{ width: `${cogPercent}%` }} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <Brain size={22} className="text-purple-500" />, val: gamesTriedCount, label: t.gamesPlayed, bg: 'bg-purple-50' },
          { icon: <TrendingUp size={22} className="text-green-500" />, val: totalScore, label: t.totalScore, bg: 'bg-green-50' },
          { icon: <Bell size={22} className="text-amber-500" />, val: `${doneReminders}/${reminders.length}`, label: t.myReminders, bg: 'bg-amber-50' },
        ].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-2xl p-4 text-center border border-gray-100 shadow-sm`}>
            <div className="flex justify-center mb-2">{s.icon}</div>
            <p className="text-2xl font-bold text-gray-800">{s.val}</p>
            <p className="text-[10px] text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Weekly Activity Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <p className="font-bold text-gray-800 mb-4">📊 {t.weeklyActivity}</p>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart data={weekData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
            <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} name="Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Alerts */}
      {unreadAlerts.length > 0 && (
        <div className="bg-orange-50 rounded-2xl border border-orange-200 shadow-sm p-4">
          <h3 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
            <AlertCircle size={18} /> {t.recentAlerts} ({unreadAlerts.length} {t.newAlertsSuffix})
          </h3>
          <ul className="space-y-2">
            {alerts.map(a => (
              <li key={a.id}
                onClick={() => markAlertRead(a.id)}
                className={`flex justify-between items-start p-3 rounded-xl cursor-pointer transition-colors ${a.read ? 'bg-white text-gray-400' : a.type === 'warning' ? 'bg-orange-100 text-orange-800' : 'bg-blue-50 text-blue-800'}`}>
                <span className="text-sm flex-1">{a.type === 'warning' ? '⚠️' : 'ℹ️'} {a.text}</span>
                <span className="text-xs font-bold ml-2 flex-shrink-0">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Caregiver Notes */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <FileText size={18} className="text-blue-500" /> {t.caregiverNotes}
        </h3>
        <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
          {caregiverNotes.map(note => (
            <div key={note.id} className="bg-gray-50 rounded-xl p-3">
              <p className="text-sm text-gray-700">{note.text}</p>
              <p className="text-xs text-gray-400 mt-1">{note.date} · {note.time}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && saveNote()}
            placeholder={t.addNote}
            className="flex-1 border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
          />
          <button onClick={saveNote}
            className={`px-4 py-2 rounded-xl font-bold text-sm active:scale-95 transition-all ${noteSaved ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'}`}>
            {noteSaved ? <CheckCircle size={18} /> : <Send size={18} />}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <a href={`tel:${profile?.caregiverPhone || '112'}`}
          className="bg-green-500 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 shadow-md">
          <Phone size={20} /> {t.callBtn}
        </a>
        <button onClick={sendAlert}
          className={`${alertSent ? 'bg-green-500' : 'bg-red-500'} text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 shadow-md`}>
          {alertSent ? <><CheckCircle size={20} /> {t.alertSent}</> : <><AlertCircle size={20} /> {t.sendAlert}</>}
        </button>
      </div>

      {/* Offline Sync */}
      <div className="bg-indigo-50 rounded-2xl border border-indigo-200 p-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-indigo-900">{t.offlineSync}</h3>
          <p className="text-indigo-600 text-sm">{t.lastSynced}</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 active:scale-95 shadow-md">
          <DownloadCloud size={18} /> {t.syncNow}
        </button>
      </div>
    </div>
  );
}
