import React, { useState } from "react";
import { RoadmapTier, RoadmapModule, ProgressMetric } from "../types";
import { ROADMADS_DATA } from "../data/curriculum";
import { Compass, BookOpen, Clock, Check, ArrowRight, Play, Award, Volume2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface RoadmapsProps {
  progress: ProgressMetric;
  onUpdateProgress: (update: Partial<ProgressMetric>) => void;
  onSetView?: (viewId: string) => void;
}

export default function Roadmaps({ progress, onUpdateProgress, onSetView }: RoadmapsProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>("echauffement");
  const [selectedModule, setSelectedModule] = useState<RoadmapModule>(
    ROADMADS_DATA[0].modules[0]
  );
  const [isPlayingWord, setIsPlayingWord] = useState<string | null>(null);
  const [completedModuleCelebration, setCompletedModuleCelebration] = useState<RoadmapModule | null>(null);

  const selectedTier = ROADMADS_DATA.find((t) => t.id === selectedTierId) || ROADMADS_DATA[0];

  const handleToggleModuleComplete = (moduleId: string) => {
    let completed = [...progress.completedModuleIds];
    const isCompleted = completed.includes(moduleId);
    
    if (isCompleted) {
      completed = completed.filter((id) => id !== moduleId);
    } else {
      completed.push(moduleId);
      // Set completed module celebration to show a different page!
      const targetModule = selectedTier.modules.find(m => m.id === moduleId) || ROADMADS_DATA.flatMap(t => t.modules).find(m => m.id === moduleId);
      if (targetModule) {
        setCompletedModuleCelebration(targetModule);
      }
    }

    const completedTierCount = ROADMADS_DATA.filter((tier) => 
      tier.modules.every((m) => completed.includes(m.id))
    ).length;

    onUpdateProgress({
      completedModuleIds: completed,
      points: progress.points + (isCompleted ? -15 : 25), // Reward points for finishing modules!
      roadmapCompletedCount: completedTierCount
    });
  };

  const handlePlayVoice = (frText: string) => {
    setIsPlayingWord(frText);
    
    // Utilize Web Speech API SpeechSynthesis to speak authentic high-end French
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(frText);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.85; // Elegant slower learning speed
      utterance.onend = () => setIsPlayingWord(null);
      utterance.onerror = () => setIsPlayingWord(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlayingWord(null), 1000);
    }
  };

  // If there is an active celebratory page to render after the course module completes
  if (completedModuleCelebration) {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-brand-slate shadow-lg space-y-8 text-center" id="course-completion-celebration">
        <div className="space-y-4">
          <span className="text-6xl animate-bounce inline-block">🏅</span>
          <div className="space-y-1">
            <span className="font-mono text-xs text-brand-gold tracking-[0.25em] uppercase font-bold">
              FÉLICITATIONS • COURSE COMPLETED
            </span>
            <h2 className="font-display text-3xl font-semibold text-brand-blue tracking-tight italic">
              Module "{completedModuleCelebration.title}" Successfully Verified!
            </h2>
          </div>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto" />
        </div>

        {/* Full form detail and descriptions */}
        <div className="bg-brand-slate/30 p-6 rounded-2xl border border-brand-slate text-left space-y-4">
          <div>
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block font-bold leading-none">
              COURSE BRIEF & HIGHLIGHTS
            </span>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              You have mastered the foundational phonetics, authentic vocabulary resonance, and grammatical posture of this key unit of the Vidhi Patel curriculum.
            </p>
          </div>

          <div className="border-t border-brand-slate/60 pt-4 grid grid-cols-2 gap-4">
            <div>
              <span className="text-[9px] font-mono text-brand-gold uppercase block">Academic Rewards</span>
              <span className="text-sm font-semibold text-brand-blue">+25 XP Credited</span>
            </div>
            <div>
              <span className="text-[9px] font-mono text-brand-gold uppercase block">Est. Duration</span>
              <span className="text-sm font-semibold text-brand-blue">{completedModuleCelebration.duration}</span>
            </div>
          </div>

          <div className="border-t border-brand-slate/60 pt-4 space-y-2">
            <span className="text-[9px] font-mono text-logo-gold uppercase block font-bold text-brand-gold">
              KEY TERMINOLOGY MASTERED:
            </span>
            <div className="flex flex-wrap gap-2">
              {completedModuleCelebration.vocabulary.map((voc, idx) => (
                <span key={idx} className="bg-brand-blue/10 border border-brand-blue/15 text-brand-blue text-xs px-3 py-1 rounded-full font-sans font-medium">
                  {voc.fr} <span className="text-[10px] text-gray-400 font-mono">[{voc.pronunciation || "n/a"}]</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic navigation links to satisfy 'navigate easy and easy to run' */}
        <div className="space-y-4 pt-4">
          <p className="text-xs text-gray-500 italic">
            What is your next step in the academic circle?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => {
                setCompletedModuleCelebration(null);
                if (onSetView) {
                  onSetView("quiz"); // Seamless direct navigation to the dynamic test!
                }
              }}
              className="py-3 px-4 bg-brand-gold hover:bg-brand-blue text-brand-ivory font-mono text-[10px] uppercase font-bold tracking-wider rounded-xl transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
            >
              <span>Take Daily Quiz</span>
              <Award className="w-3.5 h-3.5 text-brand-ivory" />
            </button>

            <button
              onClick={() => {
                setCompletedModuleCelebration(null);
                if (onSetView) {
                  onSetView("pricing"); // Directly upgrade to unlock other premium tiers!
                }
              }}
              className="py-3 px-4 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-[10px] uppercase font-bold tracking-wider rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1.5"
            >
              <span>Unlock Elite Tiers</span>
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            </button>

            <button
              onClick={() => setCompletedModuleCelebration(null)}
              className="py-3 px-4 bg-brand-slate text-brand-blue hover:bg-brand-slate-pure border border-brand-slate font-mono text-[10px] uppercase font-bold rounded-xl transition-all cursor-pointer"
            >
              Continue Syllabus
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="roadmaps-view" className="space-y-8">
      {/* Upper Tier Chooser */}
      <div id="roadmap-tier-navigator" className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {ROADMADS_DATA.map((tier) => {
          const isSelected = selectedTierId === tier.id;
          const completedCount = tier.modules.filter((m) => 
            progress.completedModuleIds.includes(m.id)
          ).length;
          const totalCount = tier.modules.length;
          const isFullyCompleted = completedCount === totalCount;

          return (
            <button
              key={tier.id}
              id={`tier-select-${tier.id}`}
              onClick={() => {
                setSelectedTierId(tier.id);
                setSelectedModule(tier.modules[0]);
              }}
              className={`text-left p-5 rounded-2xl border transition-all relative flex flex-col justify-between h-36 cursor-pointer ${
                isSelected
                  ? "bg-brand-blue border-brand-gold text-brand-ivory shadow-lg transform scale-[1.02]"
                  : "bg-white border-brand-slate hover:border-brand-gold/30 text-brand-charcoal"
              }`}
            >
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-widest font-semibold ${
                  isSelected ? "text-brand-gold" : "text-gray-400"
                }`}>
                  {tier.level}
                </span>
                <h3 className="font-display font-semibold text-base mt-1 line-clamp-1">{tier.title}</h3>
              </div>

              <div className="flex items-center justify-between w-full mt-4">
                <span className="text-[11px] font-mono">
                  {completedCount}/{totalCount} complété
                </span>
                {isFullyCompleted ? (
                  <span className="w-5 h-5 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span className={`w-2 h-2 rounded-full ${isSelected ? "bg-brand-gold" : "bg-brand-slate-pure bg-gray-300"}`} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Roadmap Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Modules Listing for Chosen Tier */}
        <div id="roadmap-modules-list" className="lg:col-span-4 space-y-4">
          <div className="p-1">
            <h2 className="font-display text-xl font-bold text-brand-blue">{selectedTier.title}</h2>
            <p className="text-xs text-gray-500 font-sans mt-1 leading-relaxed">
              {selectedTier.description}
            </p>
          </div>
          
          <div className="space-y-3">
            {selectedTier.modules.map((m) => {
              const isCurrent = selectedModule.id === m.id;
              const isCompleted = progress.completedModuleIds.includes(m.id);

              return (
                <div
                  key={m.id}
                  id={`module-card-${m.id}`}
                  onClick={() => setSelectedModule(m)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                    isCurrent
                      ? "bg-brand-slate/80 border-brand-gold/80 pl-6"
                      : "bg-white border-brand-slate hover:bg-brand-slate/30"
                  }`}
                >
                  <div className="space-y-1 pr-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {m.duration}
                      </span>
                      {isCompleted && (
                        <span className="text-[9px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-mono font-semibold uppercase">
                          Done
                        </span>
                      )}
                    </div>
                    <h4 className="font-sans font-semibold text-sm text-brand-charcoal">{m.title}</h4>
                  </div>

                  <button
                    id={`btn-complete-toggle-${m.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleModuleComplete(m.id);
                    }}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                      isCompleted 
                        ? "bg-brand-blue border-brand-blue text-brand-gold" 
                        : "border-gray-200 hover:border-brand-gold hover:bg-brand-slate"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Study Console */}
        <div id="roadmap-curriculum-console" className="lg:col-span-8 bg-white rounded-3xl p-6 lg:p-8 border border-brand-slate shadow-sm space-y-6">
          <div className="flex justify-between items-start border-b border-brand-slate pb-4 flex-wrap gap-4">
            <div>
              <span className="font-mono text-xs text-brand-gold tracking-wider uppercase font-semibold">
                CURRICULUM MODULE DETAILS
              </span>
              <h3 className="font-display text-2xl font-bold text-brand-blue mt-1">
                {selectedModule.title}
              </h3>
            </div>

            <button
              id="btn-complete-console"
              onClick={() => handleToggleModuleComplete(selectedModule.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                progress.completedModuleIds.includes(selectedModule.id)
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-brand-blue text-brand-ivory hover:bg-brand-gold hover:text-brand-ivory shadow"
              }`}
            >
              <Check className="w-4 h-4" />
              {progress.completedModuleIds.includes(selectedModule.id) ? "Module Complété" : "Valider le Module"}
            </button>
          </div>

          {/* Key Concept Box */}
          <div className="bg-brand-slate/40 rounded-xl p-5 border border-brand-slate/70 space-y-2">
            <h4 className="font-display text-sm font-semibold text-brand-blue flex items-center gap-2">
              <Compass className="w-4 h-4 text-brand-gold" /> Architectural Key Concept
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed font-sans">{selectedModule.keyConcept}</p>
          </div>

          {/* Elite Vocabulary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-gold" />
              <h4 className="font-display text-sm font-semibold text-brand-blue uppercase tracking-wider">
                Vocabulaire d'Élite & Prononciation
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedModule.vocabulary.map((vocab, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-brand-slate hover:border-brand-gold/40 transition-all flex items-start justify-between group"
                >
                  <div className="space-y-1.5 pr-2">
                    <p className="text-base font-semibold text-brand-blue font-sans">
                      {vocab.fr}
                    </p>
                    <p className="text-xs text-gray-400 font-mono italic">
                      [{vocab.pronunciation || "n/a"}]
                    </p>
                    <p className="text-xs text-gray-600 font-sans">
                      {vocab.en}
                    </p>
                  </div>

                  <button
                    id={`btn-listen-vocab-${idx}`}
                    onClick={() => handlePlayVoice(vocab.fr)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isPlayingWord === vocab.fr
                        ? "bg-brand-gold text-brand-ivory animate-pulse"
                        : "bg-brand-slate text-brand-blue hover:bg-brand-blue hover:text-brand-ivory"
                    }`}
                    title="Ecouter la prononciation"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Extra Pedagogical Motivation */}
          <div className="border-t border-brand-slate pt-6 flex justify-between items-center text-xs font-mono text-gray-400">
            <span>The French Circle Academic Tiers • Founded by Vidhi Patel</span>
            <span className="flex items-center gap-1 text-brand-gold">
              <Award className="w-3.5 h-3.5" /> 25 XP per module completed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
