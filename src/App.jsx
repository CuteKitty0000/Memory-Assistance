import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Navigation from './components/Navigation';
import RightPanel from './components/RightPanel';
import Dashboard from './pages/Dashboard';
import Games from './pages/Games';
import Health from './pages/Health';
import Progress from './pages/Progress';
import Caregiver from './pages/Caregiver';
import Chat from './pages/Chat';
import Journal from './pages/Journal';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AppProvider>
      <Router>
        {/* Full-screen flex layout */}
        <div className="h-screen bg-slate-50 flex overflow-hidden">

          {/* ── Left Sidebar (desktop only) ──────── */}
          <Sidebar />

          {/* ── Main area ──────────────────────── */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

            {/* Top header bar */}
            <Header />

            {/* Content row: page content + right panel */}
            <div className="flex flex-1 min-h-0 overflow-hidden">

              {/* Scrollable page content */}
              <main className="flex-1 overflow-y-auto">
                {/* Mobile bottom-nav offset */}
                <div className="p-4 lg:p-6 pb-24 lg:pb-8">
                  <Routes>
                    <Route path="/"         element={<Dashboard />} />
                    <Route path="/games"    element={<Games />} />
                    <Route path="/health"   element={<Health />} />
                    <Route path="/progress" element={<Progress />} />
                    <Route path="/caregiver"element={<Caregiver />} />
                    <Route path="/chat"     element={<Chat />} />
                    <Route path="/journal"  element={<Journal />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </div>
              </main>

              {/* Right panel (xl+ only) */}
              <RightPanel />

            </div>
          </div>

          {/* ── Mobile bottom nav ─────────────── */}
          <Navigation />

        </div>
      </Router>
    </AppProvider>
  );
}
