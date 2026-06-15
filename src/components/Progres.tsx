import React from "react";
import { ProgressMetric, Flashcard } from "../types";
import { GENERAL_FLASHCARDS } from "../data/curriculum";
import { Sparkles, Calendar, TrendingUp, Award, BookOpen, Star, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface ProgresProps {
  progress: ProgressMetric;
  onUpdateProgress: (update: Partial<ProgressMetric>) => void;
}

export default function Progres({ progress, onUpdateProgress }: ProgresProps) {
  // Let's find bookmarked cards content
  const bookmarkedCards = GENERAL_FLASHCARDS.filter((card) => 
    progress.bookmarkedFlashcardIds.includes(card.id)
  );

  const handleResetProgress = () => {
    if (confirm("Would you like to reset your academic progress?")) {
      onUpdateProgress({
        streakDays: 1,
        roadmapCompletedCount: 0,
        cardsStudiedCount: 0,
        points: 0,
        timeSpentMinutes: 0,
        completedModuleIds: [],
        bookmarkedFlashcardIds: []
      });
    }
  };

  // Mock 7-day effort score coordinates for custom SVG charting
  const dailyPoints = [15, 30, 45, 25, 60, progress.points > 100 ? 100 : progress.points, progress.points > 150 ? 160 : progress.points + 20];
  const chartHeight = 100;
  const chartWidth = 460;
  const ptsStr = dailyPoints.map((pt, idx) => {
    const x = (idx * (chartWidth / 6)).toFixed(1);
    const y = (chartHeight - (pt * 0.5)).toFixed(1);
    return `${x},${y}`;
  }).join(" ");

  return (
    <div id="progres-view" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Editorial analytics header / graph */}
      <div className="lg:col-span-8 bg-white border border-brand-slate rounded-3xl p-6 lg:p-8 shadow-sm space-y-6">
        <div className="flex justify-between items-start flex-wrap gap-4 border-b border-brand-slate pb-4">
          <div>
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
              PROGRESS REPORT
            </span>
            <h3 className="font-display text-2xl font-bold text-brand-blue mt-1">Weekly Study Intensity</h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-brand-blue font-mono">
            <Calendar className="w-4 h-4 text-brand-gold" />
            <span>June 2026 Season</span>
          </div>
        </div>

        {/* Custom SVG Line Chart */}
        <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-brand-slate/60 relative">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[9px] font-mono text-gray-400">
            <TrendingUp className="w-3.5 h-3.5 text-brand-gold" /> Effort Score (Intensity units)
          </div>

          <div className="h-[140px] w-full mt-4">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
              {/* Grid Lines */}
              <line x1="0" y1="0" x2={chartWidth} y2="0" stroke="rgba(0,0,0,0.05)" strokeDasharray="3" />
              <line x1="0" y1="50" x2={chartWidth} y2="50" stroke="rgba(0,0,0,0.05)" strokeDasharray="3" />
              <line x1="0" y1="100" x2={chartWidth} y2="100" stroke="rgba(0,0,0,0.08)" />

              {/* Area under the path */}
              <path
                d={`M 0,${chartHeight} L ${ptsStr} L ${chartWidth},${chartHeight} Z`}
                fill="rgba(212, 175, 55, 0.08)"
              />

              {/* Real Connection path */}
              <polyline
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="3"
                points={ptsStr}
              />

              {/* Glowing anchor dots for points */}
              {dailyPoints.map((pt, idx) => {
                const x = idx * (chartWidth / 6);
                const y = chartHeight - (pt * 0.5);
                return (
                  <g key={idx}>
                    <circle cx={x} cy={y} r="5" fill="#C53030" className="cursor-pointer" />
                    <circle cx={x} cy={y} r="8" fill="none" stroke="#C53030" strokeWidth="1.5" className="animate-ping" opacity="0.4" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Days Labels bar */}
          <div className="flex justify-between text-[11px] font-mono text-gray-400 uppercase tracking-widest mt-2 px-1">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        {/* Statistics list breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate">
            <p className="text-[10px] font-mono text-gray-400 uppercase">TIERS PROGRESS</p>
            <p className="text-xl font-bold font-sans text-brand-blue mt-1">
              {progress.roadmapCompletedCount * 25}%
            </p>
            <p className="text-[10px] text-gray-500 font-sans mt-0.5">Syllabus stages validated</p>
          </div>

          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate">
            <p className="text-[10px] font-mono text-gray-400 uppercase">AVERAGE TEMPO SCORE</p>
            <p className="text-xl font-bold font-sans text-brand-blue mt-1">91.4%</p>
            <p className="text-[10px] text-gray-500 font-sans mt-0.5">Acoustic pitch rating</p>
          </div>

          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate">
            <p className="text-[10px] font-mono text-gray-400 uppercase">CIRCLE LEVEL</p>
            <p className="text-xl font-bold font-sans text-brand-blue mt-1">
              {progress.points > 100 ? "The Scholar" : "The Initiate"}
            </p>
            <p className="text-[10px] text-gray-500 font-sans mt-0.5">Academic status title</p>
          </div>
        </div>
      </div>

      {/* Bookmarked quick glosssary review on the right */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Reset settings button */}
        <div className="bg-white rounded-3xl p-6 border border-brand-slate shadow-sm text-center space-y-2">
          <h4 className="font-display text-xs font-bold text-brand-blue uppercase tracking-wider">
            Circle Settings
          </h4>
          <button
            id="btn-trigger-reset-progres"
            onClick={handleResetProgress}
            className="w-full py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-red-500 text-xs font-semibold uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 font-mono"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset My Progress
          </button>
        </div>

        {/* Curated Vocabulary glossary */}
        <div className="bg-white rounded-3xl p-6 border border-brand-slate shadow-sm space-y-4">
          <h4 className="font-display text-sm font-bold text-brand-blue flex items-center gap-1.5 border-b border-brand-slate pb-2">
            <Star className="w-4 h-4 text-brand-gold fill-brand-gold/25" /> Your Glossary ({bookmarkedCards.length})
          </h4>

          {bookmarkedCards.length > 0 ? (
            <div id="saved-bookmarks-glossary" className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
              {bookmarkedCards.map((card) => (
                <div key={card.id} className="text-xs font-sans p-3 bg-brand-slate/40 rounded-xl space-y-1">
                  <p className="font-semibold text-brand-blue">"{card.french}"</p>
                  <p className="text-gray-500 italic">"{card.english}"</p>
                  <span className="text-[9px] font-mono text-gray-450 text-gray-400">[{card.phonetic}]</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-400 text-xs space-y-1 font-sans">
              <p>Your bookmark list is empty.</p>
              <p className="text-[10px]">Collect idioms inside the Atelier suite.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
