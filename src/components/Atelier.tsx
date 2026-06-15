import React, { useState } from "react";
import { Flashcard, ProgressMetric } from "../types";
import { GENERAL_FLASHCARDS } from "../data/curriculum";
import { Sparkles, Bookmark, RotateCw, Volume2, ArrowLeft, ArrowRight, PlusCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AtelierProps {
  progress: ProgressMetric;
  onUpdateProgress: (update: Partial<ProgressMetric>) => void;
}

export default function Atelier({ progress, onUpdateProgress }: AtelierProps) {
  const [cards, setCards] = useState<Flashcard[]>(GENERAL_FLASHCARDS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [customTopic, setCustomTopic] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationMsg, setGenerationMsg] = useState<string>("");
  const [isPlayingWord, setIsPlayingWord] = useState<boolean>(false);

  // Filters logic
  const filteredCards = cards.filter((card) => {
    const categoryMatch = selectedCategory === "All" || card.category === selectedCategory;
    const levelMatch = selectedLevel === "All" || card.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  const currentCard = filteredCards[currentIndex] || null;

  // Handle Flipping
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
      
      // Update studied cards count
      onUpdateProgress({
        cardsStudiedCount: progress.cardsStudiedCount + 1,
        points: progress.points + 2
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleToggleBookmark = (cardId: string) => {
    let bookmarks = [...progress.bookmarkedFlashcardIds];
    if (bookmarks.includes(cardId)) {
      bookmarks = bookmarks.filter((id) => id !== cardId);
    } else {
      bookmarks.push(cardId);
    }
    onUpdateProgress({ bookmarkedFlashcardIds: bookmarks });
  };

  // TTS speech
  const handlePlayVoice = (frText: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlayingWord(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(frText);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.8;
      utterance.onend = () => setIsPlayingWord(false);
      utterance.onerror = () => setIsPlayingWord(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlayingWord(false), 800);
    }
  };

  // AI Flashcards Creation via Express API Endpoint
  const handleGenerateCards = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim()) return;

    setIsGenerating(true);
    setGenerationMsg("La plume s'active... Stella drafts your private lessons.");

    try {
      const response = await fetch("/api/french/generate-flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: customTopic })
      });

      if (!response.ok) {
        throw new Error("Could not contact high-end server");
      }

      const data = await response.json();
      if (data.cards && data.cards.length > 0) {
        // Map output to standard Flashcards
        const newFlashcards: Flashcard[] = data.cards.map((card: any, index: number) => ({
          id: `ai-${Date.now()}-${index}`,
          french: card.french,
          english: card.english,
          phonetic: card.phonetic || "/ipa/",
          tip: card.tip || "Cherish the learning journey with persistent repetition.",
          category: customTopic,
          level: "Intermédiaire"
        }));

        setCards((prev) => [...newFlashcards, ...prev]);
        setCustomTopic("");
        setSelectedCategory(customTopic); // Switch view to newly generated category!
        setCurrentIndex(0);
        setIsFlipped(false);
        setGenerationMsg("Successfully created brand new French cards!");
        
        onUpdateProgress({
          points: progress.points + 50 // Generous reward for generating customized syllabus!
        });
      }
    } catch (err) {
      console.error(err);
      setGenerationMsg("An error occurred during generative drafting. Falling back gracefully.");
    } finally {
      setIsGenerating(false);
      setTimeout(() => setGenerationMsg(""), 4000);
    }
  };

  // Extract unique categories for filtering
  const categories = ["All", ...Array.from(new Set(cards.map((c) => c.category)))];
  const levels = ["All", "Débutant", "Intermédiaire", "Avancé"];

  return (
    <div id="atelier-view" className="space-y-8">
      {/* Upper filter bar */}
      <div className="bg-white rounded-2xl p-5 border border-brand-slate shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              Filter by Category
            </label>
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="text-xs font-sans bg-brand-slate border border-brand-slate rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-brand-gold/70 text-brand-blue font-medium"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              Difficulty Level
            </label>
            <div className="flex gap-1">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  id={`filter-level-${lvl}`}
                  onClick={() => {
                    setSelectedLevel(lvl);
                    setCurrentIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all cursor-pointer ${
                    selectedLevel === lvl
                      ? "bg-brand-blue text-brand-gold border-brand-blue"
                      : "bg-white text-gray-500 border-brand-slate hover:bg-brand-slate"
                  }`}
                >
                  {lvl === "All" ? "All" : lvl === "Débutant" ? "Beginner" : lvl === "Intermédiaire" ? "Intermediate" : lvl === "Avancé" ? "Advanced" : lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic XP display */}
        <div className="text-right">
          <p className="text-xs font-mono text-gray-400 uppercase tracking-wider">CARDS STUDIED</p>
          <p className="text-lg font-bold text-brand-blue font-sans">
            {progress.cardsStudiedCount} <span className="text-xs text-brand-gold font-mono font-medium">Reviews</span>
          </p>
        </div>
      </div>

      {/* Main Flashcard Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Swiper Column */}
        <div id="atelier-swiper-container" className="lg:col-span-8 flex flex-col items-center space-y-6">
          {currentCard ? (
            <div className="w-full max-w-lg aspect-video min-h-[300px] perspective relative group">
              {/* Outer Card Face */}
              <motion.div
                onClick={handleFlip}
                id="atelier-flashcard"
                className={`w-full h-full rounded-3xl cursor-pointer duration-700 preserve-3d shadow-xl relative border ${
                  isFlipped ? "rotate-y-180" : ""
                } ${
                  progress.bookmarkedFlashcardIds.includes(currentCard.id)
                    ? "border-brand-gold"
                    : "border-brand-slate-pure border-gray-100"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front Side: French phrase */}
                <div 
                  className="absolute inset-0 bg-white rounded-3xl p-8 flex flex-col justify-between backface-hidden"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest bg-brand-slate px-2.5 py-1 rounded-full font-medium">
                      {currentCard.category} • {currentCard.level}
                    </span>
                    <button
                      id={`btn-bookmark-card-${currentCard.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleBookmark(currentCard.id);
                      }}
                      className="text-gray-300 hover:text-brand-gold transition-all"
                      title="Bookmark card"
                    >
                      <Bookmark 
                        className={`w-5 h-5 ${
                          progress.bookmarkedFlashcardIds.includes(currentCard.id)
                            ? "fill-brand-gold text-brand-gold"
                            : ""
                        }`} 
                      />
                    </button>
                  </div>

                  <div className="text-center space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-display font-medium text-brand-blue px-4 leading-normal">
                      {currentCard.french}
                    </h3>
                    <p className="text-xs text-brand-gold font-mono tracking-widest uppercase font-semibold">
                      [{currentCard.phonetic}]
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-brand-slate pt-4">
                    <button
                      id="btn-play-voice-front"
                      onClick={(e) => handlePlayVoice(currentCard.french, e)}
                      className={`w-10 h-10 rounded-full bg-brand-slate text-brand-blue hover:bg-brand-blue hover:text-white transition-all flex items-center justify-center cursor-pointer ${
                        isPlayingWord ? "animate-ping" : ""
                      }`}
                      title="Listen to beautiful pronunciation"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                      Click to flip <RotateCw className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Back Side: Translation & Tip (Rotated 180deg) */}
                <div 
                  className="absolute inset-0 bg-brand-blue rounded-3xl p-8 flex flex-col justify-between backface-hidden rotate-y-180 text-brand-ivory"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest bg-brand-gold/15 px-2.5 py-1 rounded-full font-medium">
                      ANALYSE & TRADUCTION
                    </span>
                    <button
                      id={`btn-bookmark-card-back-${currentCard.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleBookmark(currentCard.id);
                      }}
                      className="text-brand-gold hover:text-white transition-all"
                    >
                      <Bookmark 
                        className={`w-5 h-5 ${
                          progress.bookmarkedFlashcardIds.includes(currentCard.id)
                            ? "fill-brand-gold text-brand-gold"
                            : ""
                        }`} 
                      />
                    </button>
                  </div>

                  <div className="text-center space-y-5 px-3">
                    <h4 className="text-lg sm:text-xl font-sans font-light tracking-wide text-brand-slate">
                      "{currentCard.english}"
                    </h4>
                    <div className="mx-auto w-8 h-[1px] bg-brand-gold/40"></div>
                    <p className="text-xs sm:text-sm font-light text-brand-gold italic font-sans max-w-sm mx-auto leading-relaxed">
                      "{currentCard.tip}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-brand-slate/15 pt-4 text-xs font-mono">
                    <span className="text-brand-slate/50">Founded by Vidhi Patel</span>
                    <span className="text-brand-gold uppercase tracking-widest flex items-center gap-1.5">
                      Flip Back <RotateCw className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="w-full max-w-lg aspect-video bg-white rounded-3xl border border-brand-slate p-8 flex flex-col items-center justify-center text-center space-y-4">
              <p className="text-gray-400 font-sans text-sm">No cards match the selected criteria.</p>
              <button
                id="btn-clear-filters"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedLevel("All");
                  setCurrentIndex(0);
                }}
                className="px-4 py-2 bg-brand-slate text-brand-blue text-xs font-semibold rounded-lg hover:bg-brand-blue hover:text-white transition-all"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Navigation and indicators */}
          {filteredCards.length > 0 && (
            <div className="flex items-center gap-6">
              <button
                id="btn-prev-card"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="w-11  h-11 rounded-xl bg-white border border-brand-slate text-brand-blue hover:border-brand-gold flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <span className="font-mono text-sm text-gray-500 font-medium">
                {currentIndex + 1} of {filteredCards.length}
              </span>

              <button
                id="btn-next-card"
                onClick={handleNext}
                disabled={currentIndex === filteredCards.length - 1}
                className="w-11 h-11 rounded-xl bg-white border border-brand-slate text-brand-blue hover:border-brand-gold flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Interactive Generative Sidebar */}
        <div id="atelier-generator" className="lg:col-span-4 bg-white rounded-3xl p-6 border border-brand-slate shadow-sm space-y-5">
          <div className="space-y-1.5">
            <h3 className="font-display text-base font-bold text-brand-blue flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-gold" /> Draft Custom Atelier Card
            </h3>
            <p className="text-xs text-gray-450 text-gray-500 leading-relaxed font-sans">
              Provide an aesthetic theme to instantly draft targeted bilingual flashcards with conversational tips.
            </p>
          </div>

          <form id="form-generate-flashcard" onSubmit={handleGenerateCards} className="space-y-3.5">
            <div>
              <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5 font-semibold">
                Reflection Topic (Aesthetic Theme)
              </label>
              <input
                id="input-custom-topic"
                type="text"
                required
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder="e.g. Vintage Paris Metro, Louvre sculptures, Wine"
                className="w-full text-xs font-sans bg-brand-slate border border-brand-slate-pure rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold/70 focus:bg-white text-brand-blue transition-all"
                disabled={isGenerating}
              />
            </div>

            <button
              id="btn-trigger-generation"
              type="submit"
              disabled={isGenerating || !customTopic.trim()}
              className="w-full py-3 rounded-xl bg-brand-blue text-brand-gold text-xs font-semibold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-blue transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
            >
              {isGenerating ? (
                <>
                  <div className="w-4.5 h-4.5 rounded-full border-2 border-brand-gold border-t-transparent animate-spin"></div>
                  <span>Drill Generation in Progress...</span>
                </>
              ) : (
                <>
                  <PlusCircle className="w-4.5 h-4.5" />
                  <span>Generate with Stella AI</span>
                </>
              )}
            </button>
          </form>

          {generationMsg && (
            <div id="generation-status-box" className="p-3 bg-brand-slate/65 rounded-xl text-center">
              <p className="text-xs font-mono text-brand-blue/90 font-medium leading-relaxed">
                {generationMsg}
              </p>
            </div>
          )}

          <div className="p-4 bg-brand-slate/40 rounded-2xl border border-brand-slate/85">
            <h4 className="text-xs font-mono text-brand-blue uppercase font-bold mb-2 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-brand-gold" /> Flashcard Study Guides
            </h4>
            <ul className="text-[11px] text-gray-500 font-sans space-y-1.5 list-disc pl-4 leading-normal">
              <li>Click the card to reveal pronunciation tips and literary philosophy.</li>
              <li>Bookmark important idioms for rapid pre-salon reference.</li>
              <li>Toggle level difficulty to focus on specific vocabulary milestones.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
