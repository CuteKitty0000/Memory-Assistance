import React, { useState } from 'react';
import { Check, Globe, Type, Volume2, User, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/languages';

/* Reusable section wrapper */
function Section({ icon, title, subtitle, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-50 flex items-center gap-3">
        <div className="bg-indigo-50 text-indigo-600 p-2 rounded-xl">{icon}</div>
        <div>
          <p className="font-bold text-slate-800">{title}</p>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

/* Labelled text input */
function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">{label}</label>
      <input {...props}
        className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3 text-slate-800 font-medium focus:outline-none focus:border-indigo-400 focus:bg-white transition-colors" />
    </div>
  );
}

export default function Settings() {
  const { t, language, updateLanguage, fontSize, updateFontSize, voiceEnabled, toggleVoice, profile, saveProfile } = useApp();

  const [local, setLocal]     = useState({ ...profile });
  const [saved, setSaved]     = useState(false);
  const [langSaved, setLS]    = useState(false);

  const handleSave = () => {
    saveProfile(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLang = (code) => {
    updateLanguage(code);
    setLS(true);
    setTimeout(() => setLS(false), 1500);
  };

  return (
    <div className="space-y-5 py-3">
      <h2 className="text-2xl font-bold text-slate-800">{t.settingsTitle}</h2>

      {/* ── Patient Profile ──────────────────────────── */}
      <Section icon={<User size={20} />} title={t.profile} subtitle="Your personal health information">
        <div className="space-y-3">
          <Field label={t.patientName}    value={local.name||''}            onChange={e=>setLocal(p=>({...p,name:e.target.value}))}            placeholder={t.patientName} />
          <div className="grid grid-cols-2 gap-3">
            <Field label={t.patientAge}   value={local.age||''}             onChange={e=>setLocal(p=>({...p,age:e.target.value}))}             placeholder="65" type="number" />
            <Field label={t.patientId} value={local.id||''}  onChange={e=>setLocal(p=>({...p,id:e.target.value}))}              placeholder="NER-001" />
          </div>
          <Field label={t.caregiverName}  value={local.caregiverName||''}   onChange={e=>setLocal(p=>({...p,caregiverName:e.target.value}))}   placeholder={t.caregiverName} />
          <Field label={t.caregiverPhone} value={local.caregiverPhone||''}  onChange={e=>setLocal(p=>({...p,caregiverPhone:e.target.value}))}  placeholder="+91 XXXXX XXXXX" type="tel" />
          <Field label={t.emergencyContact} value={local.emergencyContact||''} onChange={e=>setLocal(p=>({...p,emergencyContact:e.target.value}))} placeholder="+91 XXXXX XXXXX" type="tel" />
          <button onClick={handleSave}
            className={`w-full py-3.5 rounded-2xl font-bold text-base active:scale-95 transition-all flex items-center justify-center gap-2 ${saved ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}>
            {saved ? <><Check size={18} /> {t.profileSaved}</> : <><Save size={18} /> {t.saveProfile}</>}
          </button>
        </div>
      </Section>

      {/* ── Language ─────────────────────────────────── */}
      <Section icon={<Globe size={20} />} title={t.languageSettings} subtitle={t.chooseLanguage}>
        {langSaved && (
          <div className="mb-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-emerald-700 text-sm font-semibold flex items-center gap-2">
            <Check size={14} /> {t.languageApplied}
          </div>
        )}
        <div className="divide-y divide-slate-50 -mx-5">
          {LANGUAGES.map(lang => (
            <button key={lang.code} onClick={() => handleLang(lang.code)}
              className={`w-full flex items-center justify-between px-5 py-3.5 active:bg-slate-50 transition-colors ${language === lang.code ? 'bg-indigo-50' : ''}`}>
              <div className="flex items-center gap-3">
                <span className="text-xl">{lang.flag}</span>
                <div className="text-left">
                  <p className={`font-semibold text-base leading-tight ${language === lang.code ? 'text-indigo-700' : 'text-slate-800'}`}>
                    {lang.nativeName}
                  </p>
                  <p className="text-xs text-slate-400">{lang.name}</p>
                </div>
              </div>
              {language === lang.code && (
                <span className="bg-indigo-600 text-white p-1 rounded-full">
                  <Check size={12} />
                </span>
              )}
            </button>
          ))}
        </div>
      </Section>

      {/* ── Font / Text Size ─────────────────────────── */}
      <Section icon={<Type size={20} />} title={t.fontSize} subtitle={t.textSizeDesc}>
        <div className="flex gap-3">
          {[
            { key:'small',  label:'A',  size:'text-base',  desc:t.small },
            { key:'medium', label:'A',  size:'text-xl',    desc:t.medium },
            { key:'large',  label:'A',  size:'text-3xl',   desc:t.large },
          ].map(({ key, label, size, desc }) => (
            <button key={key} onClick={() => updateFontSize(key)}
              className={`flex-1 py-4 flex flex-col items-center gap-1 rounded-2xl border-2 active:scale-95 transition-all ${fontSize === key ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <span className={size + ' font-bold'}>{label}</span>
              <span className="text-[10px] font-semibold opacity-70">{desc}</span>
            </button>
          ))}
        </div>
      </Section>

      {/* ── Voice ────────────────────────────────────── */}
      <Section icon={<Volume2 size={20} />} title={t.voiceAssist} subtitle={t.voiceAssistDesc}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-700">{voiceEnabled ? t.voiceIsOn : t.voiceIsOff}</p>
            <p className="text-xs text-slate-400 mt-0.5">
              {voiceEnabled ? t.voiceDescOn : t.voiceDescOff}
            </p>
          </div>
          <button onClick={toggleVoice}
            className={`w-14 h-8 rounded-full transition-all relative flex-shrink-0 ${voiceEnabled ? 'bg-indigo-600' : 'bg-slate-300'}`}>
            <span className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all ${voiceEnabled ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </Section>

      {/* App info */}
      <div className="bg-slate-50 rounded-2xl p-5 text-center border border-slate-100">
        <p className="text-2xl mb-2">🧠</p>
        <p className="font-bold text-slate-700">{t.appInfo}</p>
        <p className="text-slate-400 text-xs mt-1">{t.appInfoSub}</p>
        <p className="text-slate-300 text-xs mt-2">{t.hackathonEdition}</p>
      </div>
    </div>
  );
}
