import React, { useState } from "react";
import { Sparkles, Heart, Quote, Star, Award, Landmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Salon() {
  const [activeStrategyIdx, setActiveStrategyIdx] = useState<number>(0);

  const strategies = [
    {
      title: "L'Acoustique Pure",
      tagline: "Uncompromising Phonetic Posture",
      desc: "To achieve effortless French eloquence, one must abandon the relaxed mouth positions common to Anglo-Saxon dialogue. Pitch words directly from the lips, pushing vowel sounds forward with absolute conviction. Master the tight French 'u' by placing the vocal cords into a clean whistle pose."
    },
    {
      title: "La Grammaire Rythmique",
      tagline: "Architecture as Living Symphony",
      desc: "Grammar is not a system of correction; it is a profound structural skeleton that supports exquisite ideas. Never study rules in isolation. Always conjugate inside fluid prose, treating prepositions as rhythmic pivots. Master the subjunctive to unlock the emotional spectrum of romantic thinking."
    },
    {
      title: "L'Immersion Intellectuelle",
      tagline: "Discarding Literal Translation",
      desc: "Direct translation from English is an obstacle to true integration. A word is an autonomous cultural experience. We encourage deep immersion into the classical texts of Saint-Exupéry, Baudelaire, and Victor Hugo. Read texts aligned side-by-side to notice flow rather than mapping verbatim phrases."
    }
  ];

  const circleQuotes = [
    "Language is the heart's true circle, and French is its most beautiful chord.",
    "A language learned without its accompanying philosophy is like a violin played without a soul.",
    "To learn French is to gain an extra window from which to look out at the celestial universe."
  ];

  return (
    <div id="salon-view" className="space-y-10">
      {/* Editorial Header */}
      <div className="max-w-2xl text-center mx-auto space-y-4">
        <span className="text-xs font-mono text-brand-gold uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
          <Landmark className="w-4 h-4" /> La Retraite Philosophique
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-brand-blue tracking-tight">
          Le Salon de Vidhi Patel
        </h2>
        <div className="w-16 h-0.5 bg-brand-gold mx-auto"></div>
        <p className="text-sm text-gray-500 font-sans leading-relaxed">
          Step into our quiet intellectual parlor. Here, we investigate the delicate intersections of French linguistics, classical arts, and human agency.
        </p>
      </div>

      {/* Main Grid: Biography and Strategies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Biography Card */}
        <motion.div
          id="salon-founder-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 bg-white rounded-3xl p-8 border border-brand-slate shadow-sm flex flex-col justify-between"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-blue text-brand-gold flex items-center justify-center font-display font-bold text-xl relative">
                VP
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full border-2 border-white flex items-center justify-center">
                  <Star className="w-2.5 h-2.5 text-white fill-white" />
                </div>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-blue">Vidhi Patel</h3>
                <p className="text-xs text-gray-400 font-mono">Founding Visionary, Educator</p>
              </div>
            </div>

            <div className="space-y-4 text-xs font-sans text-gray-600 leading-relaxed">
              <p>
                As the passionate founder of <span className="text-brand-blue font-semibold">The French Circle</span>, Vidhi Patel envisioned a safe haven where linguistic precision, high-culture appreciation, and modern AI companionship gather as one.
              </p>
              <p>
                In Vidhi's pedagogy, French is not treated as a series of multiple-choice grammar tests. It is practiced with full emotional intelligence, vocal posture exercises, and deep context clues from classical prose.
              </p>
              <p className="italic text-brand-blue bg-brand-slate/50 p-4 rounded-xl border-l-[3px] border-brand-gold font-serif">
                "We do not teach the language. We teach the human how to sing in a new French horizon."
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-brand-slate flex items-center gap-2 text-[11px] font-mono text-brand-gold">
            <Award className="w-4 h-4" /> Established Paris • 2026
          </div>
        </motion.div>

        {/* Right: The 3 Core Strategies */}
        <motion.div
          id="salon-strategies-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 bg-brand-blue text-brand-ivory rounded-3xl p-8 lg:p-10 border border-brand-gold/20 shadow-xl flex flex-col justify-between"
        >
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-brand-slate/15">
              <span className="text-xs font-mono text-brand-gold uppercase tracking-widest font-semibold">
                Stratégies Pédagogiques
              </span>
              <span className="text-xs font-mono text-brand-slate/60">SYSTEM LABS</span>
            </div>

            {/* Quick Switch Buttons */}
            <div className="flex bg-brand-gold/10 p-1.5 rounded-xl border border-brand-gold/25 gap-2 flex-wrap sm:flex-nowrap">
              {strategies.map((strat, idx) => (
                <button
                  key={idx}
                  id={`btn-strategy-tab-${idx}`}
                  onClick={() => setActiveStrategyIdx(idx)}
                  className={`w-full text-center py-2 text-xs font-sans font-medium rounded-lg transition-all cursor-pointer ${
                    activeStrategyIdx === idx
                      ? "bg-brand-gold text-brand-ivory font-bold shadow"
                      : "text-brand-slate hover:text-white"
                  }`}
                >
                  {strat.title}
                </button>
              ))}
            </div>

            {/* Strategy Content Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStrategyIdx}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 min-h-[140px]"
              >
                <div className="flex items-center gap-2 text-brand-gold">
                  <Sparkles className="w-4.5 h-4.5" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider">{strategies[activeStrategyIdx].tagline}</span>
                </div>
                <h4 className="font-display text-xl sm:text-2xl text-white font-bold">
                  {strategies[activeStrategyIdx].title}
                </h4>
                <p className="text-sm text-brand-slate/85 font-sans leading-relaxed font-light">
                  {strategies[activeStrategyIdx].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="border-t border-brand-slate/15 pt-6 flex items-center justify-between text-xs font-mono text-brand-slate/50">
            <span>Philosophy Course Tier I - IV compatible</span>
            <span className="text-brand-gold font-semibold uppercase tracking-widest">Vidhi Patel Original</span>
          </div>
        </motion.div>
      </div>

      {/* Circle Quotations Carousel Panel */}
      <div id="salon-carousel-section" className="bg-brand-slate rounded-3xl p-8 border border-brand-slate-pure border-gray-200">
        <h4 className="text-center font-mono text-xs text-brand-gold uppercase tracking-widest font-semibold mb-6">
          Precepts of the Circle
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {circleQuotes.map((quote, idx) => (
            <div 
              key={idx}
              className="bg-white p-6 rounded-2xl border border-brand-slate/40 flex flex-col justify-between shadow-sm hover:border-brand-gold/40 transition-all"
            >
              <div className="text-brand-gold mb-3">
                <Quote className="w-6 h-6 fill-brand-gold/10" />
              </div>
              <p className="font-serif italic text-sm text-gray-750 text-gray-700 leading-relaxed mb-4">
                "{quote}"
              </p>
              <p className="text-[10px] font-mono text-gray-400">
                L'Académie • Precept #{idx+1}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
