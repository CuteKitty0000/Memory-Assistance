<div align="center">

<img src="https://img.shields.io/badge/Hackathon-Problem%2026003-6366f1?style=for-the-badge&logo=lightning&logoColor=white" />
<img src="https://img.shields.io/badge/Theme-MedTech%20%2F%20HealthTech-emerald?style=for-the-badge&logo=heart&logoColor=white" />
<img src="https://img.shields.io/badge/Category-Software-blue?style=for-the-badge" />
<img src="https://img.shields.io/badge/Offline-Ready-success?style=for-the-badge&logo=wifi-off&logoColor=white" />

# 🧠 Smriti — AI Cognitive Gaming & Memory Assistance Platform

### *AI-Based Cognitive Gaming and Memory Assistance Platform for Elderly Dementia Patients in North Eastern Region (NER)*

**Problem Statement #26003 | Ministry of Development of North Eastern Region (MDoNER)**

[Live Demo](#-getting-started) · [Features](#-features) · [Screenshots](#-screenshots) · [Tech Stack](#-tech-stack)

</div>

---

## 📋 Problem Statement

> **Organization:** Ministry of Development of North Eastern Region (MDoNER)
> **Theme:** MedTech / BioTech / HealthTech | **Category:** Software

The North Eastern Region (NER) is witnessing a rise in age-related cognitive disorders like **dementia and memory loss** among the elderly. Families in remote and rural areas face barriers in accessing neurological care due to limited healthcare infrastructure and geographical challenges.

Elderly patients experience **memory decline, confusion, anxiety, and social isolation**, while caregivers struggle with continuous monitoring. There is a critical need for an affordable, culturally inclusive, and AI-enabled digital therapeutic solution tailored for NER.

---

## 💡 Our Solution — Smriti

**Smriti** (meaning *Memory* in Sanskrit and many NER languages) is a fully offline-capable, AI-powered cognitive assistance platform built specifically for elderly dementia patients in the North Eastern Region.

It runs entirely in the browser — no app install required — and works in **low-connectivity and offline environments**, making it ideal for rural NER.

---

## 📸 Screenshots

### 🏠 Dashboard — Cognitive Overview
![Dashboard](screenshots/dashboard.png)
> Personalized greeting, cognitive score ring (68%), featured game tiles, weekly activity chart, daily stats, and live clock — all on one screen.

---

### ❤️ Health — Reminders & Wellness
![Health Page](screenshots/health.png)
> 10 daily reminders (medicines, meals, water, walk, appointments) in a clean 2-column grid. Progress bar tracks completion. Mood tracker and water intake in the Wellness tab.

---

### 🎮 Story Recall — NER Cultural Game
![Story Recall](screenshots/story-recall.png)
> Stories set in the North Eastern Region (Manipur, Assam) featuring local culture, festivals, and traditions — making therapy familiar and engaging for elderly NER patients.

---

### 🧠 Face Memory — Name Recognition Training
![Face Memory](screenshots/face-memory.png)
> Patients memorise NER-familiar names (Biren Singh, Meena Devi, Ratan Das) paired with faces. Directly targets the most common dementia symptom — forgetting known people's names.

---

## ✅ Features

### 🎮 Adaptive Cognitive Games (12 Total)

| Category | Games |
|----------|-------|
| 🧠 **Memory** | Memory Match, Face Memory, Word Recall |
| 🎨 **Pattern** | Color Pattern, Number Sequence, Picture Match |
| 📖 **Language** | Story Recall, Word Search, Math Quiz |
| ⚡ **Cognitive** | Daily Routine, Quick Tap |
| 🌬️ **Wellness** | Guided Breathing Exercise |

- **AI Adaptive Difficulty** — Easy / Medium / Hard modes; scores tracked per patient
- **NER Cultural Themes** — Stories set in Manipur, Assam; locally relevant names & places
- **Cognitive Score Tracking** — Real-time percentage score with history graph

---

### 🗣️ Voice-Enabled Multilingual Interface

Supports **15 Indian Languages** — all working offline via device TTS engine:

`English` · `Hindi` · `Assamese` · `Bengali` · `Manipuri` · `Tamil` · `Telugu` · `Malayalam` · `Kannada` · `Marathi` · `Gujarati` · `Punjabi` · `Odia` · `Nepali` · `Bodo`

- Full UI translation when language is switched
- TTS (Text-to-Speech) reads all content aloud in the selected language
- Voice input via SpeechRecognition API in Care Chat

---

### 📊 Cognitive Performance Tracking

- **Standard View** — Simple score ring + progress bars (for patients)
- **Detailed View** — Radar chart, line chart, bar charts, medicine adherence, water intake (for caregivers/doctors)
- **7-day session history** with daily score and games played
- **6 Achievement Badges** — First Game, 3-Day Streak, Score 100+, All Games, Memory Pro, Mind Master

---

### 👥 Caregiver Monitoring & Alert System

- Dedicated **Caregiver Dashboard** with patient stats
- **Real-time alerts** for missed reminders and low activity
- **Caregiver notes** system — write and timestamp observations
- One-tap **emergency call** to caregiver / SOS number
- **Offline sync indicator** for remote areas

---

### 💬 AI Care Chat Companion (Fully Offline)

- 22+ intent pattern recognition (no internet required)
- Responds to queries about: medicines, games, mood, family, water, food, pain, emergencies, jokes
- **Voice input** (microphone) + **TTS output**
- Quick suggestion chips for common questions
- Typing indicator + chat history

---

### 📓 My Journal — Daily Cognitive Journaling

- Daily mood tagging (Good Day / Regular / Tired / Difficult)
- Word-count progress bar (goal: 50 words)
- 5 **writing prompts** to stimulate memory and reflection
- Past entries with expand/delete functionality
- All data stored **locally** (no cloud required)

---

### 💊 Health & Wellness Reminders

- **10 pre-configured daily reminders**: Morning/Afternoon/Evening Medicine, Breakfast, Lunch, Dinner, Drink Water (×2), Morning Walk, Doctor Appointment
- Visual checkoff with progress bar
- **Mood Tracker** (4 moods)
- **Water Intake Tracker** (8-glass daily goal)
- Guided **Breathing Exercise** (4-4-8 pattern)

---

### 📴 Offline & Remote Area Ready

- **Zero internet dependency** — all features work 100% offline
- TTS uses device's built-in offline voice engine
- All patient data stored in **localStorage** (no server needed)
- Progressive Web App (PWA)-ready architecture
- Designed for low-spec mobile / tablet devices

---

### 🖥️ Desktop & Mobile Friendly

- **Responsive layout**: Sidebar + Right Panel on desktop, Bottom Nav on mobile
- **Right Panel**: Live clock, daily brain tip, upcoming reminders, water & mood tracking
- **Adjustable font size**: Small / Medium / Large for visual accessibility
- Large touch targets designed for elderly users

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite |
| **Styling** | Tailwind CSS v4 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Routing** | React Router v6 |
| **TTS / Voice** | Web Speech API (offline) |
| **Storage** | localStorage (fully offline) |
| **Build** | Vite 8 |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/CuteKitty0000/Elderly.git
cd Elderly

# Install dependencies
npm install

# Start the development server
npm run dev -- --host
```

Open **http://localhost:5173** in your browser.

### Or use the launcher (Windows)
Double-click **`Run.bat`** in the project folder — it opens the browser automatically.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx        # Desktop sidebar navigation
│   ├── Header.jsx         # Top bar with page title + controls
│   ├── Navigation.jsx     # Mobile bottom navigation
│   └── RightPanel.jsx     # Right panel (clock, reminders, water, mood)
├── pages/
│   ├── Dashboard.jsx      # Home overview with stats + games
│   ├── Games.jsx          # Game browser (categorised)
│   ├── Health.jsx         # Reminders + wellness
│   ├── Progress.jsx       # Cognitive analytics (standard + detailed)
│   ├── Caregiver.jsx      # Caregiver monitoring dashboard
│   ├── Chat.jsx           # Offline AI Care Chat
│   ├── Journal.jsx        # Daily cognitive journal
│   └── Settings.jsx       # Profile, language, font, voice
├── games/
│   ├── MemoryMatch.jsx    ├── ColorPattern.jsx
│   ├── WordRecall.jsx     ├── DailyRoutine.jsx
│   ├── NumberSequence.jsx ├── PictureAssociation.jsx
│   ├── MathQuiz.jsx       ├── StoryRecall.jsx
│   ├── WordSearch.jsx     ├── FaceMemory.jsx
│   ├── ReactionGame.jsx   └── BreathingExercise.jsx
├── context/
│   └── AppContext.jsx     # Global state + TTS engine
└── data/
    └── languages.js       # 15 language translations
```

---

## 🎯 Problem Statement Compliance

| Requirement | Status |
|-------------|--------|
| Interactive cognitive games (memory, attention, pattern, routine) | ✅ 12 games |
| AI/ML adaptive difficulty levels | ✅ Easy/Medium/Hard per score |
| Multilingual + voice-assisted interaction | ✅ 15 languages + TTS |
| Culturally familiar NER themes (Manipur, Assam stories & names) | ✅ Integrated |
| Medicine / water / activity / appointment reminders | ✅ 10 daily reminders |
| Caregiver progress monitoring dashboard | ✅ Full caregiver page |
| Offline / low-connectivity support | ✅ 100% offline |
| Mobile / tablet accessible elderly-friendly UI | ✅ Large touch targets |
| Cognitive performance tracking & analytics | ✅ Standard + Detailed views |
| Social & emotional engagement | ✅ Chat, Journal, Mood tracker |

---

## 👨‍💻 Team

Built for **Smart India Hackathon** — Problem Statement **#26003**

**Organization:** Ministry of Development of North Eastern Region (MDoNER)
**Theme:** MedTech / BioTech / HealthTech

---

<div align="center">

**⭐ If this project helped you, please give it a star!**

Made with ❤️ for the elderly of North Eastern India 🇮🇳

</div>
