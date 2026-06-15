import React, { useState } from "react";
import { BIBLIOTHEQUE_BOOKS } from "../data/curriculum";
import { BookOpen, Volume2, Sparkles, Sliders, Play, Pause, BookmarkCheck, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function Bibliotheque() {
  const [selectedBookId, setSelectedBookId] = useState<string>("petit_prince");
  const [activeSpeechIndex, setActiveSpeechIndex] = useState<number | null>(null);
  const [speechPace, setSpeechPace] = useState<number>(0.8); // Elegant pacing default
  const [isReadingAll, setIsReadingAll] = useState<boolean>(false);

  const currentBook = BIBLIOTHEQUE_BOOKS.find((b) => b.id === selectedBookId) || BIBLIOTHEQUE_BOOKS[0];
  const activeChapter = currentBook.chapters[0]; // Display the main seeded excerpt

  const handleSpeakSentence = (text: string, index: number) => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    setActiveSpeechIndex(index);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = speechPace;

    utterance.onend = () => {
      setActiveSpeechIndex(null);
    };

    utterance.onerror = () => {
      setActiveSpeechIndex(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePace = () => {
    setSpeechPace((prev) => (prev === 0.85 ? 0.65 : prev === 0.65 ? 1.0 : 0.85));
  };

  const handleStopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setActiveSpeechIndex(null);
    }
  };

  const getPaceLabel = () => {
    if (speechPace <= 0.65) return "Very Slow (Practice)";
    if (speechPace >= 1.0) return "Natural Parisian";
    return "Refined Aesthetic";
  };

  return (
    <div id="bibliotheque-view" className="space-y-8">
      {/* Book Picker panel */}
      <div id="library-book-picker" className="flex flex-col sm:flex-row items-center justify-between p-6 bg-white rounded-2xl border border-brand-slate shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-slate text-brand-blue flex items-center justify-center">
            <BookOpen className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-brand-blue">The Aligned Library</h3>
            <p className="text-[10px] text-gray-400 font-mono">Sentence-Aligned Classical Prose Mastery</p>
          </div>
        </div>

        {/* Picker Buttons */}
        <div className="flex gap-2">
          {BIBLIOTHEQUE_BOOKS.map((book) => (
            <button
              key={book.id}
              id={`book-select-${book.id}`}
              onClick={() => {
                handleStopSpeech();
                setSelectedBookId(book.id);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                selectedBookId === book.id
                  ? "bg-brand-blue text-brand-ivory border-brand-blue shadow"
                  : "bg-white text-gray-500 border-brand-slate hover:bg-brand-slate"
              }`}
            >
              {book.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Literature aligned rows layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Books details sidebar metadata */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-brand-slate shadow-sm space-y-6">
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest bg-brand-slate px-2.5 py-1 rounded-full font-semibold">
              Difficulty: {currentBook.difficulty}
            </span>
            <h3 className="font-display text-2xl font-bold text-brand-blue">{currentBook.title}</h3>
            <p className="text-xs text-gray-400 font-mono italic">Par {currentBook.author}</p>
            <div className="w-12 h-[1px] bg-brand-gold"></div>
          </div>

          {/* Control parameters widget */}
          <div className="space-y-4">
            <p className="text-xs font-mono text-brand-blue uppercase font-bold flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-brand-gold" /> Pronunciation Speeds
            </p>

            <button
              id="btn-toggle-speech-pace"
              onClick={handleTogglePace}
              className="w-full py-3 rounded-xl bg-brand-slate/40 hover:bg-brand-slate/80 border border-brand-slate-pure transition-all text-xs text-brand-blue font-mono uppercase tracking-wider font-semibold flex items-center justify-between px-4 cursor-pointer"
            >
              <span>TEMPO STYLE:</span>
              <span className="text-brand-gold">{getPaceLabel()}</span>
            </button>

            {activeSpeechIndex !== null && (
              <button
                id="btn-stop-speech-meta"
                onClick={handleStopSpeech}
                className="w-full py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all"
              >
                Stop Speaking (Mute)
              </button>
            )}
          </div>

          <div className="bg-brand-slate/35 p-4 rounded-2xl border border-brand-slate-pure">
            <h4 className="text-xs font-mono text-brand-blue uppercase font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-gold" /> Side-by-Side Reading
            </h4>
            <p className="text-[11px] text-gray-500 font-sans leading-relaxed pt-2">
              Our sensory side-by-side design links authentic translations exactly inline. Tap any sentence to trigger premium French text-to-speech to master correct emphasis.
            </p>
          </div>
        </div>

        {/* Sentence-Aligned Reading Workspace */}
        <div id="literature-reading-workspace" className="lg:col-span-8 bg-white rounded-3xl p-6 lg:p-8 border border-brand-slate shadow-sm space-y-6">
          <div className="border-b border-brand-slate pb-3">
            <h4 className="font-display text-lg font-bold text-brand-blue">
              {activeChapter.title}
            </h4>
            <p className="text-xs text-gray-400 font-mono mt-0.5">Classic prose text aligned</p>
          </div>

          {/* Side by side alignment rows */}
          <div className="space-y-6">
            {activeChapter.fr.map((sentenceFr, index) => {
              const isCurrentlyPlaying = activeSpeechIndex === index;
              const sentenceEn = activeChapter.en[index] || "";

              return (
                <div
                  key={index}
                  id={`reading-row-${index}`}
                  onClick={() => handleSpeakSentence(sentenceFr, index)}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border transition-all cursor-pointer group ${
                    isCurrentlyPlaying
                      ? "bg-brand-blue/5 border-brand-gold"
                      : "bg-white border-brand-slate/40 hover:border-brand-gold/40 hover:shadow-sm"
                  }`}
                >
                  {/* French cell */}
                  <div className="space-y-2 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-brand-slate text-brand-blue text-[9px] font-mono flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1">
                        <Volume2 className="w-3 h-3" /> Voice
                      </span>
                      {isCurrentlyPlaying && (
                        <div className="flex gap-0.5 items-center justify-center">
                          <span className="w-1 h-3.5 bg-brand-gold animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="w-1 h-4.5 bg-brand-gold animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="w-1 h-3 bg-brand-gold animate-bounce"></span>
                        </div>
                      )}
                    </div>
                    <p className={`text-sm tracking-wide leading-relaxed font-sans ${
                      isCurrentlyPlaying 
                        ? "text-brand-blue font-semibold scale-[1.01]" 
                        : "text-brand-charcoal group-hover:text-brand-blue"
                    }`}>
                      {sentenceFr}
                    </p>
                  </div>

                  {/* English companion cell */}
                  <div className="space-y-2 border-t md:border-t-0 md:border-l border-brand-slate/50 pt-2 md:pt-0 md:pl-4">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                      ENGLISH INTERPRETATION
                    </span>
                    <p className="text-xs sm:text-sm text-gray-500 font-sans leading-relaxed italic pr-2">
                      "{sentenceEn}"
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-brand-slate text-center text-xs font-mono text-gray-400">
            Click French sentences to speak. Designed to support phonetic absorption.
          </div>
        </div>

      </div>
    </div>
  );
}
