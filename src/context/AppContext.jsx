import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTranslation, LANGUAGES } from '../data/languages';

const AppContext = createContext(null);

const DEFAULT_REMINDERS = [
  { id: 1, title: 'morningMedicine',   time: '08:00 AM', icon: 'pill',     color: 'red',    done: false },
  { id: 2, title: 'breakfast',         time: '08:30 AM', icon: 'utensils', color: 'orange', done: false },
  { id: 3, title: 'drinkWater',        time: '10:00 AM', icon: 'droplet',  color: 'blue',   done: false },
  { id: 4, title: 'morningWalk',       time: '11:00 AM', icon: 'walk',     color: 'green',  done: false },
  { id: 5, title: 'lunch',             time: '01:00 PM', icon: 'utensils', color: 'orange', done: false },
  { id: 6, title: 'afternoonMedicine', time: '02:00 PM', icon: 'pill',     color: 'red',    done: false },
  { id: 7, title: 'drinkWater',        time: '04:00 PM', icon: 'droplet',  color: 'blue',   done: false },
  { id: 8, title: 'doctorAppointment', time: '04:30 PM', icon: 'calendar', color: 'purple', done: false },
  { id: 9, title: 'eveningMedicine',   time: '08:00 PM', icon: 'pill',     color: 'red',    done: false },
  { id: 10,title: 'dinner',            time: '08:30 PM', icon: 'utensils', color: 'orange', done: false },
];

const DEFAULT_PROFILE = {
  name: 'Meena Devi', age: '72', id: 'NER-2024-001',
  caregiverName: 'Priya Sharma', caregiverPhone: '+91 98765 43210',
  emergencyContact: '+91 94321 00000',
};

function load(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

export function AppProvider({ children }) {
  const [language, setLanguage]     = useState(() => localStorage.getItem('smriti-lang') || 'en');
  const [fontSize, setFontSize]     = useState(() => localStorage.getItem('smriti-fontsize') || 'medium');
  const [voiceEnabled, setVoice]    = useState(() => localStorage.getItem('smriti-voice') === 'true');
  const [profile, setProfile]       = useState(() => load('smriti-profile', DEFAULT_PROFILE));
  const [scores, setScores]         = useState(() => load('smriti-scores', {
    memoryMatch:0,colorPattern:0,wordRecall:0,dailyRoutine:0,numberSeq:0,
    pictureAssoc:0,mathQuiz:0,storyRecall:0,wordSearch:0,faceMemory:0,reaction:0,
  }));
  const [sessionHistory, setHistory]= useState(() => load('smriti-history', [
    { date:'2026-08-17', score:45, games:2 },{ date:'2026-08-18', score:60, games:3 },
    { date:'2026-08-19', score:55, games:2 },{ date:'2026-08-20', score:80, games:4 },
    { date:'2026-08-21', score:70, games:3 },{ date:'2026-08-22', score:90, games:5 },
    { date:'2026-08-23', score:0,  games:0 },
  ]));
  const [mood, setMood]             = useState(() => load('smriti-mood', null));
  const [waterCount, setWater]      = useState(() => load('smriti-water', 0));
  const [reminders, setReminders]   = useState(() => load('smriti-reminders', DEFAULT_REMINDERS));
  const [streak, setStreak]         = useState(() => load('smriti-streak', 4));
  const [caregiverNotes, setNotes]  = useState(() => load('smriti-notes', [
    { id:1, text:'Patient completed all morning routines.', time:'09:30 AM', date:'Today' },
    { id:2, text:'Memory Match: improved from 8 to 6 moves.', time:'11:00 AM', date:'Today' },
  ]));
  const [alerts, setAlerts]         = useState(() => load('smriti-alerts', [
    { id:1, type:'warning', text:'Missed afternoon water reminder', time:'04:00 PM', read:false },
    { id:2, type:'info',    text:'Completed Color Pattern — Round 5', time:'10:30 AM', read:true },
    { id:3, type:'warning', text:'Low activity detected yesterday', time:'Yesterday', read:false },
  ]));

  // Pre-load voices so they are ready for offline usage
  const [availableVoices, setAvailableVoices] = useState([]);
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) setAvailableVoices(voices);
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const t               = getTranslation(language);
  const totalScore      = Object.values(scores).reduce((a,b)=>a+b,0);
  const gamesTriedCount = Object.values(scores).filter(s=>s>0).length;

  const achievements = [];
  if (gamesTriedCount >= 1)  achievements.push('badge_firstGame');
  if (streak >= 3)           achievements.push('badge_streak3');
  if (totalScore >= 100)     achievements.push('badge_score100');
  if (gamesTriedCount >= 11) achievements.push('badge_allGames');
  if (scores.memoryMatch>=80) achievements.push('badge_perfect');
  if (totalScore >= 300)     achievements.push('badge_memory');

  const updateLanguage = (lang) => { setLanguage(lang); localStorage.setItem('smriti-lang', lang); };
  const updateFontSize = (size) => { setFontSize(size); localStorage.setItem('smriti-fontsize', size); };
  const toggleVoice    = ()     => { setVoice(v=>{ const n=!v; localStorage.setItem('smriti-voice',String(n)); return n; }); };

  const updateScore = (game, val) => {
    setScores(prev => { const u={...prev,[game]:Math.max(prev[game]||0,val)}; save('smriti-scores',u); return u; });
    setHistory(prev => {
      const today = new Date().toISOString().split('T')[0];
      const u = prev.map(d => d.date===today ? {...d,score:d.score+val,games:d.games+1} : d);
      save('smriti-history',u); return u;
    });
  };

  const toggleReminder  = (id) => setReminders(prev => { const u=prev.map(r=>r.id===id?{...r,done:!r.done}:r); save('smriti-reminders',u); return u; });
  const logMood         = (m)  => { setMood(m); save('smriti-mood',m); };
  const addWater        = ()   => setWater(w => { const n=Math.min(w+1,8); save('smriti-water',n); return n; });
  const saveProfile     = (p)  => { setProfile(p); save('smriti-profile',p); };
  const updatePatientName=(name)=>{ const p={...profile,name}; setProfile(p); save('smriti-profile',p); };
  const addCaregiverNote= (text)=> { const n={id:Date.now(),text,time:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),date:'Today'}; setNotes(prev=>{const u=[n,...prev];save('smriti-notes',u);return u;}); };
  const markAlertRead   = (id) => setAlerts(prev=>{const u=prev.map(a=>a.id===id?{...a,read:true}:a);save('smriti-alerts',u);return u;});

  useEffect(() => {
    const map = { small:'14px', medium:'16px', large:'20px' };
    document.documentElement.style.fontSize = map[fontSize]||'16px';
  }, [fontSize]);

  // ── Advanced Offline TTS Engine ─────────────────────────────────────
  const speak = (text) => {
    if (!voiceEnabled || !window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    
    const utter = new SpeechSynthesisUtterance(text);
    const langMeta = LANGUAGES.find(l => l.code === language);
    const targetLang = langMeta?.ttsCode || 'en-IN';
    
    utter.lang  = targetLang;
    utter.rate  = 0.85; // Slightly slower for elderly patients
    utter.pitch = 1.0;

    if (availableVoices.length > 0) {
      // 1. Try to find a premium/natural OFFLINE voice for the exact language
      let bestVoice = availableVoices.find(v => 
        v.lang === targetLang && 
        v.localService === true && 
        (v.name.includes('Premium') || v.name.includes('Natural'))
      );
      
      // 2. Fallback: Any offline voice for the target language
      if (!bestVoice) {
        bestVoice = availableVoices.find(v => v.lang === targetLang && v.localService === true);
      }
      
      // 3. Fallback: Any voice for the target language (if OS forces online for that lang)
      if (!bestVoice) {
        bestVoice = availableVoices.find(v => v.lang === targetLang);
      }
      
      // 4. Ultimate Fallback: High quality offline English voice
      if (!bestVoice) {
        bestVoice = availableVoices.find(v => v.lang.startsWith('en') && v.localService === true && v.name.includes('Natural'));
      }
      
      if (bestVoice) {
        utter.voice = bestVoice;
      }
    }

    window.speechSynthesis.speak(utter);
  };

  return (
    <AppContext.Provider value={{
      language, t, LANGUAGES, updateLanguage,
      fontSize, updateFontSize,
      voiceEnabled, toggleVoice, speak,
      scores, updateScore, totalScore, gamesTriedCount,
      sessionHistory, streak, achievements,
      reminders, toggleReminder,
      mood, logMood, waterCount, addWater,
      profile, saveProfile, updatePatientName,
      caregiverNotes, addCaregiverNote,
      alerts, markAlertRead,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
