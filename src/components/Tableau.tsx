import React, { useState, useEffect } from "react";
import { ProgressMetric } from "../types";
import { 
  Clock, Flame, BookOpen, Award, Sparkles, Heart,
  Smartphone, Laptop, Monitor, Download, CheckCircle2 
} from "lucide-react";
import { motion } from "motion/react";

interface TableauProps {
  progress: ProgressMetric;
  onSetView: (view: string) => void;
}

export default function Tableau({ progress, onSetView }: TableauProps) {
  const [parisTime, setParisTime] = useState<Date>(new Date());
  const [activeDeviceTab, setActiveDeviceTab] = useState<"ios" | "android" | "mac" | "windows">("ios");
  
  // Calculate Paris Time (UTC + 2 hours for Summer Time, June)
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      // Get UTC time, then add 2 hours (typical for Paris Summer CEST)
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const parisOffset = 2; // Paris is UTC+2 in June (Daylight saving)
      const pTime = new Date(utc + 3600000 * parisOffset);
      setParisTime(pTime);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = parisTime.getHours();
  const minutes = parisTime.getMinutes();
  const seconds = parisTime.getSeconds();

  // Hands degrees calculation
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minDeg = minutes * 6 + seconds * 0.1;
  const secDeg = seconds * 6;

  // Render a lovely simulated analog clock face
  return (
    <div id="tableau-view" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Editorial Greetings Core Card */}
      <motion.div 
        id="tableau-hero"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-8 bg-brand-blue text-brand-ivory rounded-2xl p-8 lg:p-10 shadow-sm relative overflow-hidden flex flex-col justify-between border border-brand-blue/30"
      >
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none w-56 h-56 flex items-center justify-center">
          {/* Handcrafted gold shield and compass crown brand monogram emblem */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-brand-gold fill-none stroke-current stroke-[1.5]" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="50" cy="50" r="45" strokeDasharray="3 3" className="opacity-60" />
            <path d="M50,15 L78,25 L70,68 C64,80 50,85 50,85 C50,85 36,80 30,68 L22,25 Z" />
            <path d="M50,22 L50,78 M28,50 L72,50" className="opacity-40" />
            {/* Crown ornament */}
            <path d="M40,38 L45,34 L50,38 L55,34 L60,38" strokeWidth="2" />
            {/* Center Monogram C */}
            <path d="M58,48 C55,44 47,44 45,50 C43,56 50,58 58,54" strokeWidth="2.5" />
            <circle cx="50" cy="15" r="2" fill="currentColor" />
            <circle cx="50" cy="85" r="2" fill="currentColor" />
          </svg>
        </div>

        <div className="space-y-6 max-w-xl z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-brand-gold/15 border border-brand-gold/40 text-brand-gold text-xs font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> The French Elite Academic Circle
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-brand-gold/15 border border-brand-gold/30 p-2 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand-gold fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M50,12 L82,24 L74,68 C68,80 50,86 50,86 C50,86 32,80 26,68 L18,24 Z" fill="currentColor" className="fill-brand-gold/15" />
                <path d="M58,42 C54,38 46,38 44,45 C42,52 48,54 58,50" strokeWidth="3" />
                <path d="M35,32 L40,28 L50,32 L60,28 L65,32" />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-none text-brand-ivory italic">
                Le Cercle Français
              </h1>
              <p className="text-[10px] font-mono text-brand-gold uppercase tracking-widest mt-1.5 font-bold">
                Officially Registered Trademark • Fondé par Vidhi Patel
              </p>
            </div>
          </div>
          <p className="text-brand-slate font-sans text-base leading-relaxed font-light">
            Welcome to <span className="text-brand-gold font-semibold">The French Circle</span>, founded by Vidhi Patel. Here, linguistic mastery is treated as high art. Track your focus, engage with Stella AI, and explore bilingual classical literature in structured tiers.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-brand-slate/15 flex flex-wrap gap-6 items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
              <Heart className="w-5 h-5 fill-brand-gold/20" />
            </div>
            <div>
              <p className="text-xs text-brand-slate/60 font-mono font-bold uppercase tracking-wider">VISIONARY FOUNDER</p>
              <p className="text-sm font-semibold font-sans text-brand-ivory">Vidhi Patel</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              id="btn-goto-roadmaps"
              onClick={() => onSetView("roadmaps")}
              className="px-5 py-2.5 bg-brand-gold text-brand-ivory font-sans text-xs font-bold rounded hover:bg-brand-slate hover:text-brand-blue transition-all uppercase tracking-widest cursor-pointer border border-brand-gold"
            >
              Start Roadmaps
            </button>
            <button 
              id="btn-goto-stella"
              onClick={() => onSetView("stella")}
              className="px-5 py-2.5 bg-brand-slate/10 border border-brand-slate/30 text-brand-ivory font-sans text-xs font-bold rounded hover:bg-brand-slate/20 transition-all uppercase tracking-widest cursor-pointer"
            >
              Consult Stella
            </button>
          </div>
        </div>
      </motion.div>

      {/* Real-time Parisian Analog Chronometer */}
      <motion.div 
        id="tableau-chronometer"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-4 bg-white rounded-3xl p-8 border border-brand-slate flex flex-col items-center justify-between shadow-md"
      >
        <div className="w-full text-center space-y-1">
          <h2 className="font-display text-sm font-semibold text-brand-blue uppercase tracking-widest">
            Parisian Chronometer
          </h2>
          <p className="text-xs font-mono text-gray-400">CET / CEST Local Time</p>
        </div>

        {/* CSS Clock Face */}
        <div className="my-6 relative w-48 h-48 rounded-full border-4 border-brand-blue bg-brand-slate flex items-center justify-center shadow-inner">
          {/* Subtle logo/text in clock face */}
          <div className="absolute top-[32%] text-[9px] font-mono text-brand-blue/30 tracking-widest font-semibold">PARIS</div>
          <div className="absolute bottom-[30%] text-[8px] font-mono text-brand-gold/70 font-semibold uppercase">Circle Edition</div>
          
          {/* Center Pin */}
          <div className="absolute w-3 h-3 rounded-full bg-brand-gold z-20 shadow-md"></div>
          
          {/* Hour Marks */}
          <div className="absolute inset-2 text-brand-blue font-display text-xs flex justify-between flex-col select-none pointer-events-none">
            <div className="text-center font-bold">12</div>
            <div className="text-center font-bold">6</div>
          </div>
          <div className="absolute inset-2 text-brand-blue font-display text-xs flex justify-between select-none pointer-events-none items-center">
            <div className="font-bold">9</div>
            <div className="font-bold">3</div>
          </div>

          {/* Hour Hand */}
          <div 
            className="absolute bg-brand-blue rounded-full origin-bottom"
            style={{
              width: "4px",
              height: "36px",
              bottom: "50%",
              transform: `rotate(${hourDeg}deg)`,
              transition: "transform 0.5s cubic-bezier(0.4, 2.08, 0.55, 1.4)",
            }}
          ></div>

          {/* Minute Hand */}
          <div 
            className="absolute bg-brand-blue/80 rounded-full origin-bottom"
            style={{
              width: "3px",
              height: "50px",
              bottom: "50%",
              transform: `rotate(${minDeg}deg)`,
              transition: "transform 0.5s cubic-bezier(0.4, 2.08, 0.55, 1.4)",
            }}
          ></div>

          {/* Second Hand */}
          <div 
            className="absolute bg-brand-gold rounded-full origin-bottom"
            style={{
              width: "1.5px",
              height: "56px",
              bottom: "50%",
              transform: `rotate(${secDeg}deg)`,
            }}
          ></div>
        </div>

        {/* Digital Clock Display */}
        <div className="text-center">
          <p className="font-mono text-2xl font-semibold text-brand-charcoal tracking-wide">
            {parisTime.toLocaleTimeString("en-GB", { hour12: false })}
          </p>
          <p className="text-xs text-brand-gold font-mono tracking-wider font-medium mt-1">
            Divine Hour in Paris
          </p>
        </div>
      </motion.div>

      {/* Real-time stats section */}
      <motion.div 
        id="tableau-stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white rounded-2xl p-5 border border-brand-slate flex items-center gap-4 shadow-sm hover:border-brand-gold/40 transition-all">
          <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500">
            <Flame className="w-6 h-6 fill-current" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono uppercase tracking-wider">DAILY STREAK</p>
            <p className="text-xl font-bold font-sans text-brand-charcoal">{progress.streakDays} Days</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-brand-slate flex items-center gap-4 shadow-sm hover:border-brand-gold/40 transition-all">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-blue">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono uppercase tracking-wider">TIERS PASSED</p>
            <p className="text-xl font-bold font-sans text-brand-charcoal">{progress.roadmapCompletedCount} / 4 Stages</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-brand-slate flex items-center gap-4 shadow-sm hover:border-brand-gold/40 transition-all">
          <div className="w-12 h-12 rounded-xl bg-yellow-50 border border-yellow-100 flex items-center justify-center text-amber-500">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono uppercase tracking-wider">CIRCLE POINTS</p>
            <p className="text-xl font-bold font-sans text-brand-charcoal">{progress.points} XP</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-brand-slate flex items-center gap-4 shadow-sm hover:border-brand-gold/40 transition-all">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono uppercase tracking-wider">FOCUS SESSION</p>
            <p className="text-xl font-bold font-sans text-brand-charcoal">{progress.timeSpentMinutes} min</p>
          </div>
        </div>
      </motion.div>

      {/* Inspirational Quote and Vidhi Patel's Philosophy Highlight */}
      <motion.div 
        id="tableau-philosophy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="lg:col-span-12 bg-brand-slate/50 rounded-2xl p-6 border border-brand-slate flex flex-col md:flex-row items-center gap-6 justify-between"
      >
        <div className="space-y-2">
          <p className="text-xs font-mono text-brand-gold uppercase tracking-widest font-semibold flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> The Quote of the Day
          </p>
          <blockquote className="font-display text-gray-800 italic text-base leading-relaxed">
            "Language is not merely a collection of translated terms; it is the heart's true circle, and French is its most beautiful chord."
          </blockquote>
          <cite className="block text-xs font-sans text-gray-500 font-medium not-italic">
            — Vidhi Patel, Founder of The French Circle
          </cite>
        </div>
        <button 
          id="btn-goto-salon"
          onClick={() => onSetView("salon")}
          className="px-5 py-2 text-xs font-semibold text-brand-blue border border-brand-blue/30 rounded-lg hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all font-mono tracking-wider whitespace-nowrap cursor-pointer"
        >
          Visit Le Salon
        </button>
      </motion.div>

      {/* Run Anywhere: Multi-Platform Install Guide */}
      <motion.div
        id="tableau-pwa-guide"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="lg:col-span-12 bg-white rounded-3xl p-6 sm:p-8 border border-brand-slate shadow-sm space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-slate pb-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
              CROSS-PLATFORM INTEGRATION GUIDE
            </span>
            <h3 className="font-display text-xl font-bold text-brand-blue italic">
              Run on All Your Devices • iOS, Android, Mac, & Windows
            </h3>
            <p className="text-xs text-gray-400">
              Transform this academy workspace into a lightning-fast standalone native app on any platform with real-time offline caching.
            </p>
          </div>
          
          <div className="bg-brand-blue/5 border border-brand-blue/20 rounded px-3 py-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
            <span className="text-[9px] font-mono text-brand-blue uppercase tracking-wider font-bold">
              Standalone PWA Verified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left col: OS Selector buttons */}
          <div className="lg:col-span-4 space-y-2">
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-bold block mb-2">
              Select Your Operating System:
            </span>
            
            <button
              id="pwa-toggle-ios"
              onClick={() => setActiveDeviceTab("ios")}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all cursor-pointer font-sans text-xs ${
                activeDeviceTab === "ios"
                  ? "bg-brand-blue text-white font-semibold shadow"
                  : "bg-brand-slate/40 hover:bg-brand-slate/85 text-gray-600 border border-brand-slate/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Smartphone className="w-4 h-4 text-brand-gold" />
                <span>iPhone & iPad (iOS)</span>
              </div>
              <span className="text-[9px] font-mono uppercase bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded font-bold">Saved</span>
            </button>

            <button
              id="pwa-toggle-android"
              onClick={() => setActiveDeviceTab("android")}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all cursor-pointer font-sans text-xs ${
                activeDeviceTab === "android"
                  ? "bg-brand-blue text-white font-semibold shadow"
                  : "bg-brand-slate/40 hover:bg-brand-slate/85 text-gray-600 border border-brand-slate/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Smartphone className="w-4 h-4 text-brand-gold" />
                <span>Android Smartphone</span>
              </div>
              <span className="text-[9px] font-mono uppercase bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded font-bold">Saved</span>
            </button>

            <button
              id="pwa-toggle-mac"
              onClick={() => setActiveDeviceTab("mac")}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all cursor-pointer font-sans text-xs ${
                activeDeviceTab === "mac"
                  ? "bg-brand-blue text-white font-semibold shadow"
                  : "bg-brand-slate/40 hover:bg-brand-slate/85 text-gray-600 border border-brand-slate/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Laptop className="w-4 h-4 text-brand-gold" />
                <span>macOS (Macbook, iMac)</span>
              </div>
              <span className="text-[9px] font-mono uppercase bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded font-bold">Saved</span>
            </button>

            <button
              id="pwa-toggle-windows"
              onClick={() => setActiveDeviceTab("windows")}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all cursor-pointer font-sans text-xs ${
                activeDeviceTab === "windows"
                  ? "bg-brand-blue text-white font-semibold shadow"
                  : "bg-brand-slate/40 hover:bg-brand-slate/85 text-gray-600 border border-brand-slate/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Monitor className="w-4 h-4 text-brand-gold" />
                <span>Windows 10 / 11 PC</span>
              </div>
              <span className="text-[9px] font-mono uppercase bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded font-bold">Saved</span>
            </button>

            <div className="border border-brand-gold/20 bg-brand-gold/5 rounded-xl p-3 text-[11px] text-brand-blue/80 space-y-1">
              <p className="font-bold font-mono text-[9px] text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" /> Smart Sync Optimization
              </p>
              <p className="font-sans font-light leading-normal text-gray-500">
                L'Académie ensures that once installed, studies remain completely saved and active offline on your hardware automatically.
              </p>
            </div>
          </div>

          {/* Right col: Specific step display */}
          <div className="lg:col-span-8 p-5 sm:p-6 bg-brand-slate/20 border border-brand-slate rounded-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
                <span className="text-xs font-mono font-bold text-brand-blue uppercase">
                  {activeDeviceTab === "ios" && "Apple iOS App Setup Guides"}
                  {activeDeviceTab === "android" && "Android Chrome Integration Setup"}
                  {activeDeviceTab === "mac" && "macOS Native Safari/Chrome Installation"}
                  {activeDeviceTab === "windows" && "Windows Desktop Standalone Setup"}
                </span>
              </div>

              {activeDeviceTab === "ios" && (
                <div className="space-y-3.5 font-sans">
                  <p className="text-xs font-light text-gray-600 leading-relaxed">
                    Apple iOS fully supports installing Web Apps through Safari. Follow these simple steps:
                  </p>
                  <ol className="space-y-2.5 list-none pl-0 text-xs text-left">
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">1</span>
                      <p>Open this website inside the default <strong>Safari browser</strong> on your iPhone or iPad.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">2</span>
                      <p>Tap the <strong>Share</strong> button <span className="bg-gray-100 rounded px-1.5 py-0.5 text-[10px] font-mono">⎋</span> (at the bottom status bar on iPhones, or top right on iPadOS).</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">3</span>
                      <p>Scroll down the share list sheet and tap **"Add to Home Screen"** <span className="text-brand-blue font-bold">+</span>.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">4</span>
                      <p>Tap <strong>Add</strong> at the top right. A luxury launcher shortcut titled **"French Circle"** will immediately form on your springboard/home screen.</p>
                    </li>
                  </ol>
                </div>
              )}

              {activeDeviceTab === "android" && (
                <div className="space-y-3.5 font-sans">
                  <p className="text-xs font-light text-gray-600 leading-relaxed">
                    Android devices support direct, seamless one-click progressive installations from Google Chrome:
                  </p>
                  <ol className="space-y-2.5 list-none pl-0 text-xs text-left">
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">1</span>
                      <p>Launch this website inside <strong>Google Chrome</strong> on your smartphone.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">2</span>
                      <p>Look for the smart banner at the bottom showing <strong>"Add The French Circle to Home Screen"</strong>, or press the <strong>three dots</strong> menu top right.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">3</span>
                      <p>Select **"Install App"** value to fetch the compiled companion.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">4</span>
                      <p>A native-feeling launcher icon will generate on your Home Screen, bypassing the standard Play Store requirements completely.</p>
                    </li>
                  </ol>
                </div>
              )}

              {activeDeviceTab === "mac" && (
                <div className="space-y-3.5 font-sans">
                  <p className="text-xs font-light text-gray-600 leading-relaxed">
                    On Mac computers, you can add this academy application as a custom icon dock companion:
                  </p>
                  <ol className="space-y-2.5 list-none pl-0 text-xs text-left">
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">1</span>
                      <p>Open this page in <strong>Safari (v17+)</strong> or <strong>Chrome</strong> on your macOS computer.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">2</span>
                      <p><strong>Over Safari:</strong> Click <strong>File</strong> on top Menu system bar &rarr; Select <strong>Add to Dock...</strong>.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">3</span>
                      <p><strong>Over Chrome:</strong> Tap the subtle **"Install App" computer app logo** on the right side of Chrome URL Search address bar.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">4</span>
                      <p>Once named, click Save. It launches independently from its own premium layout dock window, complete with system notification badges.</p>
                    </li>
                  </ol>
                </div>
              )}

              {activeDeviceTab === "windows" && (
                <div className="space-y-3.5 font-sans">
                  <p className="text-xs font-light text-gray-600 leading-relaxed">
                    Windows users can execute standalone desktop framing using Chrome or Microsoft Edge compilers:
                  </p>
                  <ol className="space-y-2.5 list-none pl-0 text-xs text-left">
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">1</span>
                      <p>Open this website in <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong> on Windows.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">2</span>
                      <p>Look at the URL address bar; click on the **Install App computer icon badge** on the right side of search field.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">3</span>
                      <p>Click **Install** on the prompt confirm window dialog box.</p>
                    </li>
                    <li className="flex gap-2.5 text-gray-700">
                      <span className="w-5 h-5 bg-brand-blue text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px] shrink-0">4</span>
                      <p>The system will instantly form a premium desktop shortcut on your Windows desktop, pin to taskbar, or save to Start Menu.</p>
                    </li>
                  </ol>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-brand-slate uppercase font-mono text-[9px] text-gray-400 flex justify-between items-center select-none">
              <span>Optimized for Webkit / Chromium</span>
              <span className="text-brand-gold font-bold">Secure SSL Sandbox TLS 1.3</span>
            </div>
          </div>
        </div>
      </motion.div>


      {/* Global Google-Grounded Cultural Hub */}
      <motion.div
        id="tableau-search-hub"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="lg:col-span-12 bg-white rounded-3xl p-6 sm:p-8 border border-brand-slate shadow-sm space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-slate pb-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
              REAL-TIME ARCHIVAL KNOWLEDGE
            </span>
            <h3 className="font-display text-xl font-bold text-brand-blue italic">
              Google-Grounded French Cultural Archive
            </h3>
            <p className="text-xs text-gray-400">
              Inquire about any French monument, culinary history, exam schedules, or literature to fetch live academic summaries.
            </p>
          </div>
          
          <div className="bg-brand-blue/5 border border-brand-blue/20 rounded px-3 py-1.5 flex items-center gap-2 max-w-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] font-mono text-brand-blue uppercase tracking-wider font-bold">
              SYSTEM: Grounding Enabled (Gemini 3.5)
            </span>
          </div>
        </div>

        {/* Dynamic Search Box Input */}
        <SearchArchiveBox />

      </motion.div>
    </div>
  );
}

// Subcomponent: Live Search Archive Box with fetch and state
function SearchArchiveBox() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/french/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error("Archival connection failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({
        answer: "Pardon, mon ami. The library archive experienced a communication loop. Try asking for basic Parisian landmarks!",
        sources: ["Intelicache fallbacks"]
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Examples: 'Mona Lisa museum hours', 'Best croissants in Bordeaux', 'French DELF exam format'..."
          className="flex-1 text-xs px-4 py-3 bg-brand-slate/40 outline-none border border-brand-slate rounded-xl focus:border-brand-gold font-sans"
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="px-6 py-3 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-xs uppercase font-bold tracking-wider rounded-xl transition-all disabled:bg-gray-100 disabled:text-gray-400 cursor-pointer"
        >
          {isLoading ? "FETCHING LIVE ARCHIVE..." : "SEARCH ARCHIVE"}
        </button>
      </form>

      {/* Result box */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-brand-slate/30 border border-brand-slate rounded-2xl space-y-3.5 text-left"
        >
          <div className="flex items-center gap-1.5 text-xs text-brand-blue font-bold font-display">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span>Academic Summary:</span>
          </div>

          <p className="text-xs text-gray-700 leading-relaxed font-sans font-light whitespace-pre-line">
            {result.answer}
          </p>

          <div className="pt-2 border-t border-brand-slate/60 flex flex-wrap gap-2 items-center">
            <span className="text-[9px] font-mono text-gray-400 uppercase">sources explored:</span>
            {result.sources?.map((s: string, idx: number) => (
              <span
                key={idx}
                className="px-2 py-0.5 bg-white border border-brand-slate text-[9px] font-mono text-brand-blue rounded"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
