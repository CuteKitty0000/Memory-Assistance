import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Bot, User, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

/* ─── Offline AI Response Brain ────────────────────────────── */
const RESPONSES = [
  { triggers:['hello','hi','hey','namaste','vanakkam','namaskar','sat sri akal','assalamu'],
    replies:["Hello! Wonderful to see you today! 😊 How are you feeling?","Namaste! I'm so happy you're here. How can I help?","Hello! Ready to keep your mind sharp today?"] },
  { triggers:['how are you','how do you do','what are you'],
    replies:["I'm doing wonderfully! More importantly, how are YOU? 😊","I'm here and ready to help! Tell me, how is your day going?"] },
  { triggers:['medicine','tablet','pill','medication','capsule','dose'],
    replies:["💊 It's very important to take your medicines on time! Check the Health tab for today's medicine reminders.","Remember: Never skip your medicines! Your health reminders are in the Health tab."] },
  { triggers:['game','play','activity','fun','bored','boring'],
    replies:["🎮 I recommend Memory Match — it's excellent for improving recall! Go to the Games tab.","🧠 Color Pattern game is fantastic for focus. Just 10 minutes a day makes a difference!","🎯 Try Story Recall — great for language and memory. You'll enjoy it!"] },
  { triggers:['water','drink','thirsty','hydration','fluid'],
    replies:["💧 Drinking water is so important! Have you had your 8 glasses today? Track it in the Health tab.","Did you know? Good hydration helps your brain function much better! Check your water tracker."] },
  { triggers:['remember','forgot','forget','memory','mind','recall'],
    replies:["🧠 Memory exercises are very helpful! Try Memory Match or Face Memory games — both are excellent.","Memory challenges are natural. Our brain games are specially designed to help! Which game would you like?"] },
  { triggers:['family','son','daughter','grandchild','child','husband','wife','spouse'],
    replies:["❤️ Family is so precious! Talking about happy family memories is wonderful for the mind. Tell me a favourite memory!","Your family loves you very much! Staying connected with loved ones is great for emotional health."] },
  { triggers:['lonely','alone','sad','unhappy','depressed','cry','upset'],
    replies:["💙 You are never alone — I'm always here! Would you like to play a game, write in your journal, or just chat?","It's okay to have difficult days. Let's do something positive together — how about some breathing exercises?","You are loved and valued! Your caregiver is just a tap away. I'm also always here! 💙"] },
  { triggers:['breath','breathe','relax','calm','stress','anxious','anxiety','nervous','panic'],
    replies:["🌬️ Deep breathing can help calm your mind! Go to Health › Wellness to try our guided breathing exercise.","Let's breathe together: Inhale slowly for 4 seconds, hold for 4, exhale for 8. Try it now! 🌬️"] },
  { triggers:['food','eat','lunch','dinner','breakfast','hungry','meal','appetite'],
    replies:["🍽️ Good nutrition is fuel for your brain! Have you had your meals today? Check your reminders for meal times.","Remember to eat well! A balanced diet with fruits and vegetables keeps the mind sharp."] },
  { triggers:['sleep','tired','rest','nap','sleepy','drowsy','fatigue'],
    replies:["😴 Rest is essential for your brain to consolidate memories! Aim for 7-8 hours of sleep each night.","A short afternoon nap of 20-30 minutes can be very refreshing! But don't sleep too long."] },
  { triggers:['walk','exercise','move','physical','outdoor','steps'],
    replies:["🚶 A gentle morning walk is fantastic for both body and brain! Even 15 minutes makes a big difference.","Physical activity increases blood flow to the brain! Your morning walk reminder is in the Health tab."] },
  { triggers:['score','points','progress','doing','performance','achievement'],
    replies:["⭐ Check your Progress tab to see all your scores and achievements! You are doing amazingly well!","Your cognitive scores are tracked every day. Keep playing games to see your progress improve! 📈"] },
  { triggers:['pain','hurt','ache','headache','dizzy','nausea','sick','unwell','ill'],
    replies:["⚕️ I'm sorry you're not feeling well. Please inform your caregiver immediately. If it's urgent, use the SOS button on the Home screen!","Your health is most important! Please let your caregiver know if you're in pain."] },
  { triggers:['doctor','hospital','appointment','checkup','clinic','visit'],
    replies:["🏥 Your doctor appointment reminder is in the Health tab. Never miss a scheduled visit!","Regular doctor visits are very important! Check your appointment reminders in the Health section."] },
  { triggers:['joke','funny','laugh','humor','cheer','story','entertain'],
    replies:["😄 Here's one: Why did the brain go to school? To improve its 'mind' power! 🧠","😊 Why do we tell actors to 'break a leg'? Because every play has a cast! Laughter is the best medicine!","😄 What do you call a fish without eyes? A fsh! 🐟 Keep smiling — it's great for your health!"] },
  { triggers:['caregiver','help','emergency','sos','urgent','danger','fall'],
    replies:["🆘 For urgent help, please use the Emergency SOS button on the Home screen! Your caregiver will be contacted immediately.","If you need immediate assistance, the SOS button is on the Home screen. Your caregiver is just one tap away!"] },
  { triggers:['thank','thanks','wonderful','amazing','great','excellent','perfect','good'],
    replies:["You are very welcome! You are doing wonderfully! 🌟 Keep up the amazing work!","Thank YOU! You are a star! ⭐ Keep playing those brain games — you're doing so well!"] },
  { triggers:['bye','goodbye','later','see you','going','leave'],
    replies:["Goodbye! Remember to take your medicines and stay hydrated! I'll always be here when you need me. 💙","Take care and stay well! See you soon! Remember to drink water and take your medicines. 🌸"] },
  { triggers:['music','song','sing','melody','tune'],
    replies:["🎵 Music is wonderful for the mind! Classical music and folk songs can help with memory. Do you have a favourite song?","Humming or singing a familiar tune instantly improves mood! What's your favourite song?"] },
  { triggers:['prayer','god','temple','church','mosque','religious','spiritual','faith'],
    replies:["🙏 Spiritual practices like prayer and meditation are excellent for mental peace. Many find them very comforting.","Faith and spirituality can provide great comfort. Take a few quiet moments for yourself today."] },
  { triggers:['time','what time','clock','today','date'],
    replies:[`⏰ The current time is ${new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})} and today is ${new Date().toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'})}.`] },
];

function findResponse(input) {
  const lower = input.toLowerCase();
  for (const group of RESPONSES) {
    if (group.triggers.some(t => lower.includes(t))) {
      return group.replies[Math.floor(Math.random() * group.replies.length)];
    }
  }
  return "I'm not sure about that, but I'm always here to help! 😊 Try asking me about games, medicines, water, mood, or family. Or just say hello!";
}

/* ─── Component ─────────────────────────────────────────────── */
const QUICK_QUESTIONS = ['chatQ1','chatQ2','chatQ3','chatQ4','chatQ5','chatQ6'];

export default function Chat() {
  const { t, speak, language } = useApp();
  const [messages, setMessages] = useState([
    { id:0, from:'bot', text: t.chatGreeting, time: new Date() }
  ]);
  const [input, setInput]       = useState('');
  const [listening, setListen]  = useState(false);
  const [typing, setTyping]     = useState(false);
  const bottomRef               = useRef(null);
  const recognitionRef          = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages, typing]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from:'user', text: text.trim(), time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = findResponse(text);
      const botMsg = { id: Date.now()+1, from:'bot', text: reply, time: new Date() };
      setMessages(prev => [...prev, botMsg]);
      setTyping(false);
      speak(reply);
    }, 700 + Math.random() * 500);
  };

  const startListen = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Speech Recognition not supported in this browser.'); return; }

    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.onresult = (e) => { sendMessage(e.results[0][0].transcript); setListen(false); };
    rec.onerror  = () => setListen(false);
    rec.onend    = () => setListen(false);
    rec.start();
    recognitionRef.current = rec;
    setListen(true);
  };

  const stopListen = () => { recognitionRef.current?.stop(); setListen(false); };

  const clearChat = () => setMessages([{ id:0, from:'bot', text: t.chatGreeting, time: new Date() }]);

  const fmt = (d) => d.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-h-[800px] bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

      {/* ── Header ─────────────────────────────────── */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 px-5 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">🤖</div>
          <div>
            <p className="font-bold text-white">{t.chatTitle}</p>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <p className="text-indigo-200 text-xs">Online · Offline AI</p>
            </div>
          </div>
        </div>
        <button onClick={clearChat} className="text-white/60 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors">
          <Trash2 size={16} />
        </button>
      </div>

      {/* ── Messages ────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
        {messages.map(msg => (
          <div key={msg.id} className={`flex items-end gap-2 ${msg.from==='user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${msg.from==='bot' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
              {msg.from==='bot' ? <Bot size={16}/> : <User size={14}/>}
            </div>
            {/* Bubble */}
            <div className={`max-w-[75%] group`}>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.from==='bot'
                  ? 'bg-white text-slate-800 rounded-bl-sm border border-slate-100'
                  : 'bg-indigo-600 text-white rounded-br-sm'
              }`}>
                {msg.text}
              </div>
              <p className={`text-[10px] text-slate-400 mt-1 ${msg.from==='user' ? 'text-right' : ''}`}>{fmt(msg.time)}</p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {typing && (
          <div className="flex items-end gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center h-4">
                {[0,1,2].map(i => (
                  <div key={i} className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay:`${i*0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Quick suggestions ──────────────────────── */}
      <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-hide flex-shrink-0">
        {QUICK_QUESTIONS.map(qk => (
          <button key={qk} onClick={() => sendMessage(t[qk])}
            className="flex-shrink-0 text-xs bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-xl font-medium hover:bg-indigo-100 active:scale-95 transition-all">
            {t[qk]}
          </button>
        ))}
      </div>

      {/* ── Input bar ──────────────────────────────── */}
      <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center gap-2 flex-shrink-0">
        <button onClick={listening ? stopListen : startListen}
          className={`p-3 rounded-xl flex-shrink-0 transition-all active:scale-95 ${listening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'}`}>
          {listening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>
        {listening && (
          <span className="text-xs text-red-500 font-semibold flex-shrink-0">{t.chatListening}</span>
        )}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key==='Enter' && sendMessage(input)}
          placeholder={t.chatPlaceholder}
          className="flex-1 border-2 border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-400 transition-colors bg-slate-50 focus:bg-white"
        />
        <button onClick={() => sendMessage(input)} disabled={!input.trim()}
          className="p-3 bg-indigo-600 text-white rounded-xl flex-shrink-0 disabled:opacity-40 active:scale-95 transition-all hover:bg-indigo-700">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
