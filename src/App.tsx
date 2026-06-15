import React, { useState, useEffect } from "react";
import { ProgressMetric } from "./types";
import { 
  Compass, BookOpen, Layers, Heart, MessageCircle, Mic, Star, Grid, Sparkles, 
  LogOut, ChevronRight, Menu, X, Calendar, Award, LogIn, GraduationCap, Clock, Users, Quote 
} from "lucide-react";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { auth, loginWithGoogle, logoutUser, getUserProfile } from "./lib/firebase";

import Tableau from "./components/Tableau";
import Roadmaps from "./components/Roadmaps";
import Atelier from "./components/Atelier";
import Salon from "./components/Salon";
import StellaAI from "./components/StellaAI";
import Bibliotheque from "./components/Bibliotheque";
import Parlour from "./components/Parlour";
import Progres from "./components/Progres";
import DailyQuiz from "./components/DailyQuiz";

// New Creative Pages & Widgets
import About from "./components/About";
import Pricing from "./components/Pricing";
import Booking from "./components/Booking";
import FloatingChatbot from "./components/FloatingChatbot";
import CommunityWall from "./components/CommunityWall";

import { motion, AnimatePresence } from "motion/react";

const INITIAL_PROGRESS: ProgressMetric = {
  streakDays: 4,
  roadmapCompletedCount: 1,
  cardsStudiedCount: 18,
  points: 120,
  timeSpentMinutes: 35,
  lastActive: new Date().toISOString().split("T")[0],
  completedModuleIds: ["m1"],
  bookmarkedFlashcardIds: ["f1", "f3"]
};

export default function App() {
  const [activeView, setActiveView] = useState<string>("tableau");
  const [bilingualFr, setBilingualFr] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  
  // Firebase Auth Dynamic States
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  
  const [progress, setProgress] = useState<ProgressMetric>(() => {
    const saved = localStorage.getItem("french_circle_progress");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_PROGRESS;
      }
    }
    return INITIAL_PROGRESS;
  });

  // Track Firebase Authentication State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (currentUser) {
        try {
          // Fetch additional profile data from Firestore
          const profile = await getUserProfile(currentUser.uid);
          if (profile) {
            setProgress((prev) => ({
              ...prev,
              points: profile.points || prev.points,
              streakDays: profile.streakDays || prev.streakDays,
            }));
          }
        } catch (e) {
          console.warn("Could not synchronize remote student profile points:", e);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Persist progress metrics securely to browser localstorage
  useEffect(() => {
    localStorage.setItem("french_circle_progress", JSON.stringify(progress));
  }, [progress]);

  const handleUpdateProgress = (update: Partial<ProgressMetric>) => {
    setProgress((prev) => ({ ...prev, ...update }));
  };

  const handleGoogleLogin = async () => {
    try {
      const loggedUser = await loginWithGoogle();
      if (loggedUser) {
        // Successfully log details
        console.log(`Bonjour student: ${loggedUser.displayName}`);
      }
    } catch (err) {
      console.error("Auth process halted:", err);
    }
  };

  const handleGoogleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
    } catch (err) {
      console.error("Logout process halted:", err);
    }
  };

  // Nav definitions with new pages
  const navItems = [
    { id: "tableau", labelEn: "Tableau", labelFr: "Le Tableau", icon: Grid },
    { id: "about", labelEn: "Circle Story", labelFr: "L'Histoire", icon: Heart },
    { id: "salon", labelEn: "Founder's Philosophy", labelFr: "Le Salon", icon: Quote },
    { id: "community", labelEn: "Community Wall", labelFr: "La Communauté", icon: Users },
    { id: "roadmaps", labelEn: "Roadmaps", labelFr: "Les Parcours", icon: Layers },
    { id: "quiz", labelEn: "Daily Quiz", labelFr: "Le Quiz", icon: Award },
    { id: "atelier", labelEn: "Atelier Flashcards", labelFr: "L'Atelier", icon: Star },
    { id: "bibliotheque", labelEn: "Library", labelFr: "Bibliothèque", icon: BookOpen },
    { id: "stella", labelEn: "Stella AI Private", labelFr: "Stella Compagnon", icon: MessageCircle },
    { id: "parlour", labelEn: "Le Parlour Voice", labelFr: "Le Parlour", icon: Mic },
    { id: "booking", labelEn: "Tutor Booking", labelFr: "Réservations", icon: Calendar },
    { id: "pricing", labelEn: "Enroll Tiers", labelFr: "Inscriptions", icon: GraduationCap },
    { id: "progres", labelEn: "Le Progrès", labelFr: "Le Progrès", icon: Compass }
  ];

  const handleNavClick = (viewId: string) => {
    setActiveView(viewId);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-charcoal flex flex-col font-sans selection:bg-brand-gold/30 selection:text-brand-blue">
      
      {/* Upper Editorial Header Bar */}
      <header className="bg-brand-ivory text-brand-blue sticky top-0 z-50 border-b border-brand-blue shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-22 flex items-center justify-between">
          
          {/* Logo / Title Branding - Click to return to Home Page */}
          <button
            id="brand-header-home-btn"
            onClick={() => handleNavClick("tableau")}
            className="flex items-center gap-3.5 hover:opacity-95 active:scale-98 transition-all text-left focus:outline-none group cursor-pointer"
            title="Return to Tableau Home Page"
          >
            {/* Handcrafted gold-accented luxury continuous lines logo brand symbol */}
            <div className="relative w-12 h-12 rounded-full bg-brand-blue border-2 border-brand-gold/60 flex items-center justify-center overflow-hidden shadow-sm shrink-0 group-hover:border-brand-gold transition-colors duration-300">
              <svg className="absolute inset-0 w-full h-full text-brand-gold/25 group-hover:text-brand-gold/40 transition-colors duration-300" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="0.5" />
                <path d="M50 4 L50 96 M4 50 L96 50" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                {/* Intersecting loop arches for luxury look */}
                <path d="M20 50 C20 30, 80 30, 80 50 C80 70, 20 70, 20 50" stroke="currentColor" strokeWidth="0.5" />
              </svg>
              {/* Premium monogram centered */}
              <span className="relative font-display font-black text-sm tracking-widest text-brand-gold z-10 select-none">
                CF
              </span>
            </div>
            <div className="flex flex-col">
              <h1 className="font-display text-lg sm:text-2xl font-black tracking-tight text-brand-blue italic flex items-center gap-2 leading-none group-hover:text-brand-gold transition-colors duration-300">
                Le Cercle Français
              </h1>
              <span className="text-[8px] font-mono text-brand-gold tracking-[0.18em] uppercase font-bold mt-1 leading-none">
                Vidhi Patel Academy • Est. Paris
              </span>
              <span className="text-[7.5px] font-sans font-medium italic text-gray-400 mt-1 leading-none group-hover:text-brand-blue/80 transition-colors duration-300 hidden mini:block">
                "L'art de parler, la passion d'apprendre."
              </span>
            </div>
          </button>

          {/* Desktop Right items */}
          <div className="hidden lg:flex items-center gap-6">
            
            {/* Bilingual Switcher */}
            <div className="flex items-center gap-2 mr-1">
              <span className="text-[10px] font-mono text-brand-blue/60 uppercase font-bold">Langue:</span>
              <button
                id="lang-toggle-desktop"
                onClick={() => setBilingualFr(!bilingualFr)}
                className="relative inline-flex items-center h-7 rounded-full w-14 px-0.5 bg-brand-slate/60 border border-brand-blue/20 cursor-pointer hover:bg-brand-slate transition-all duration-300"
                title={bilingualFr ? "Préférer l'anglais" : "Switch to French"}
              >
                <span className="sr-only">Toggle translation language</span>
                <span
                  className={`${
                    bilingualFr ? "translate-x-7" : "translate-x-0.5"
                  } inline-block w-5 h-5 transform bg-brand-blue text-[8px] font-mono leading-5 text-center font-bold text-white rounded-full transition-transform duration-300`}
                >
                  {bilingualFr ? "FR" : "EN"}
                </span>
                <span className={`absolute ${bilingualFr ? "left-2" : "right-2"} text-[8px] font-mono font-bold text-brand-blue/65`}>
                  {bilingualFr ? "EN" : "FR"}
                </span>
              </button>
            </div>

            {/* Quick point capsule */}
            <div className="bg-brand-slate/50 border border-brand-blue/20 rounded px-3.5 py-1.5 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-gold fill-brand-gold/10" />
              <div className="text-left font-mono">
                <span className="text-[10px] text-brand-blue/60 uppercase block leading-none font-bold">ACADEMIC PT</span>
                <span className="text-xs font-bold text-brand-blue leading-none">{progress.points} XP</span>
              </div>
            </div>

            {/* Dynamic Sign-in & Student status widget */}
            {authLoading ? (
              <span className="text-[10px] font-mono text-gray-400">CONNECTING...</span>
            ) : user ? (
              <div className="flex items-center gap-3 border-l border-brand-blue/25 pl-6">
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt="avatar" 
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full border border-brand-gold bg-brand-slate"
                  />
                ) : (
                  <div className="w-9 h-9 rounded bg-brand-gold text-brand-ivory flex items-center justify-center font-display font-bold text-sm">
                    {user.displayName?.substring(0, 2).toUpperCase() || "ST"}
                  </div>
                )}
                <div className="text-left">
                  <p className="text-xs font-semibold text-brand-blue leading-tight truncate max-w-28">{user.displayName}</p>
                  <button 
                    onClick={handleGoogleLogout}
                    className="text-[9px] font-mono text-read-gold text-red-500 hover:text-red-700 font-bold block transition-all"
                  >
                    Logout Account
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-l border-brand-blue/25 pl-6">
                <button
                  onClick={handleGoogleLogin}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-sans text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer border border-brand-blue"
                >
                  <LogIn className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Google Sign In</span>
                </button>
              </div>
            )}

          </div>

          {/* Mobile Right items */}
          <div className="flex lg:hidden items-center gap-4">
            
            {/* Bilingual Switcher */}
            <button
              id="lang-toggle-mobile"
              onClick={() => setBilingualFr(!bilingualFr)}
              className="relative inline-flex items-center h-7 rounded-full w-14 px-0.5 bg-brand-slate/60 border border-brand-blue/20 cursor-pointer hover:bg-brand-slate transition-all duration-300"
              title={bilingualFr ? "Préférer l'anglais" : "Switch to French Labels"}
            >
              <span className="sr-only">Toggle translation language</span>
              <span
                className={`${
                  bilingualFr ? "translate-x-7" : "translate-x-0.5"
                } inline-block w-5 h-5 transform bg-brand-blue text-[8px] font-mono leading-5 text-center font-bold text-white rounded-full transition-transform duration-300`}
              >
                {bilingualFr ? "FR" : "EN"}
              </span>
              <span className={`absolute ${bilingualFr ? "left-2" : "right-1.5"} text-[8px] font-mono font-bold text-brand-blue/65`}>
                {bilingualFr ? "EN" : "FR"}
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              id="btn-toggle-mobile-menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-blue hover:text-brand-gold rounded transition-all"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Navigation and Main workspaces container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Navigation Sidebar (Desktop) */}
        <nav className="hidden lg:block w-64 shrink-0 space-y-1.5">
          <div className="p-2 mb-2">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-semibold">
              {bilingualFr ? "Espaces de réflexion" : "Rooms of the Circle"}
            </span>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`side-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-sans tracking-wide transition-all cursor-pointer font-medium ${
                  isSelected
                    ? "bg-brand-blue text-brand-ivory shadow border-l-[3px] border-l-brand-gold"
                    : "bg-white text-gray-600 hover:text-brand-blue hover:bg-brand-slate border border-brand-slate/50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-brand-gold" : ""}`} />
                <span>{bilingualFr ? item.labelFr : item.labelEn}</span>
              </button>
            );
          })}

          <div className="p-4 bg-white rounded-2xl border border-brand-slate shadow-sm mt-8 space-y-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-brand-blue font-display">
              <Star className="w-4 h-4 text-brand-gold fill-brand-gold/15" />
              <span>{bilingualFr ? "But Quotidien" : "Primary Syllabus"}</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-gray-400">
                <span>{bilingualFr ? "Vocabulaire visité" : "Cards reviewed"}</span>
                <span>{progress.cardsStudiedCount} / 25</span>
              </div>
              <div className="w-full bg-brand-slate h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-brand-gold h-full rounded-full transition-all" 
                  style={{ width: `${Math.min((progress.cardsStudiedCount / 25) * 100, 100)}%` }}
                />
              </div>
            </div>

            <p className="text-[10px] text-gray-400 leading-normal italic text-center text-sans pt-1 border-t border-brand-slate">
              "L'excellence est une habitude journalière"
            </p>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border border-brand-slate rounded-2xl p-4 space-y-2.5 shadow-lg"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs transition-all ${
                      isSelected
                        ? "bg-brand-blue text-brand-ivory font-bold"
                        : "bg-brand-slate text-gray-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{bilingualFr ? item.labelFr : item.labelEn}</span>
                  </button>
                );
              })}

              {/* Login/logout for mobile */}
              <div className="pt-2 border-t border-brand-slate/50">
                {user ? (
                  <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-xl">
                    <span className="text-xs text-brand-blue font-medium">{user.displayName}</span>
                    <button
                      onClick={handleGoogleLogout}
                      className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-mono font-bold rounded"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleGoogleLogin}
                    className="w-full flex justify-center items-center gap-2 py-2 bg-brand-blue text-brand-ivory font-mono text-[10px] uppercase font-bold rounded"
                  >
                    <LogIn className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Google Login</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Center Workspaces */}
        <main className="flex-1 min-w-0" id="french-circle-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              {activeView === "tableau" && (
                <Tableau progress={progress} onSetView={handleNavClick} />
              )}
              {activeView === "about" && (
                <About />
              )}
              {activeView === "community" && (
                <CommunityWall user={user} progress={progress} onSetView={handleNavClick} />
              )}
              {activeView === "roadmaps" && (
                <Roadmaps progress={progress} onUpdateProgress={handleUpdateProgress} onSetView={handleNavClick} />
              )}
              {activeView === "quiz" && (
                <DailyQuiz progress={progress} user={user} onUpdateProgress={handleUpdateProgress} onSetView={handleNavClick} />
              )}
              {activeView === "atelier" && (
                <Atelier progress={progress} onUpdateProgress={handleUpdateProgress} />
              )}
              {activeView === "bibliotheque" && (
                <Bibliotheque />
              )}
              {activeView === "stella" && (
                <StellaAI progress={progress} onUpdateProgress={handleUpdateProgress} />
              )}
              {activeView === "parlour" && (
                <Parlour />
              )}
              {activeView === "booking" && (
                <Booking user={user} />
              )}
              {activeView === "pricing" && (
                <Pricing 
                  progress={progress} 
                  user={user} 
                  onEnrollSuccess={(courseId) => {
                    handleUpdateProgress({ 
                      completedModuleIds: [...progress.completedModuleIds, courseId],
                      points: progress.points + 200
                    });
                  }} 
                />
              )}
              {activeView === "salon" && (
                <Salon />
              )}
              {activeView === "progres" && (
                <Progres progress={progress} onUpdateProgress={handleUpdateProgress} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>

      {/* Styled Footer Block */}
      <footer className="bg-brand-blue text-brand-slate/80 border-t border-brand-gold/15 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left space-y-1">
            <p className="font-display text-sm font-semibold text-white tracking-widest uppercase">
              The French Circle
            </p>
            <p className="text-[10px] font-mono text-brand-gold tracking-widest">
              Conceived in absolute fidelity • Academic Excellence
            </p>
          </div>

          <div className="text-center text-xs font-sans text-brand-slate/60">
            Founded by <span className="text-brand-gold font-normal">Vidhi Patel</span>. Dedicated to pure phonetic arts, expressive prose, and elegant learning circles.
          </div>

          <div className="text-center md:text-right text-[10px] font-mono text-brand-slate/50">
            © 2026 L'Institut de Français. Paris-CEST Timezone. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Persistent Floating Chatbot Companion */}
      <FloatingChatbot />

    </div>
  );
}
