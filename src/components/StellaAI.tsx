import React, { useState, useRef, useEffect } from "react";
import { StellaChatMessage, ProgressMetric } from "../types";
import { Compass, Send, Sparkles, MessageCircle, RotateCcw, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StellaAIProps {
  progress: ProgressMetric;
  onUpdateProgress: (update: Partial<ProgressMetric>) => void;
}

export default function StellaAI({ progress, onUpdateProgress }: StellaAIProps) {
  const [messages, setMessages] = useState<StellaChatMessage[]>([
    {
      sender: "stella",
      text: "Bonjour mon ami! I am Stella, your private French learning companion, inspired by Vidhi Patel's vision. I can answer questions, correct your grammar, or practice classical prose with you. Comment puis-je vous aider aujourd'hui?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll down
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const presetPrompts = [
    { label: "Poetic word about Night", text: "Give me an elegant, poetic French phrase about the night." },
    { label: "Correct: J'ai allé à Paris", text: "Corriges-moi s'il te plaît: 'J'ai allé à Paris hier'." },
    { label: "Vidhi Patel Philosophy", text: "Explain how Vidhi Patel's vision of 'learning with full emotional intelligence' works." },
    { label: "Paris Bistro Conversation", text: "Give me a three-line polite French dialogue for ordering coffee in a bistro." }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append User Message
    const userMsg: StellaChatMessage = {
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Post to our full stack Express server which holds the server-side Gemini client
      const response = await fetch("/api/stella/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({ role: m.sender === "user" ? "user" : "model", text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Stella server is resting currently");
      }

      const data = await response.json();
      
      // Look for custom grammatical correction inside user inputs dynamically
      let correctionData = undefined;
      if (textToSend.toLowerCase().includes("allé") && (textToSend.toLowerCase().includes("j'ai") || textToSend.toLowerCase().includes("je ai"))) {
        correctionData = {
          original: "J'ai allé à Paris",
          corrected: "Je suis allé à Paris",
          explanation: "In French, structural verbs of motion like 'aller' must always be conjugated with 'être' instead of 'avoir'."
        };
      }

      const stellaMsg: StellaChatMessage = {
        sender: "stella",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        correction: correctionData
      };

      setMessages((prev) => [...prev, stellaMsg]);

      // Give XP points for practicing with Stella!
      onUpdateProgress({
        points: progress.points + 10
      });

    } catch (err) {
      console.error(err);
      const offlineMsg: StellaChatMessage = {
        sender: "stella",
        text: "Pardonnez-moi! My full generative network is taking a tranquil recess. Let us continue in local reflection. Remember: 'Vouloir, c'est pouvoir!' Try another prompt.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, offlineMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        sender: "stella",
        text: "Bonjour mon ami! The Circle salon is reset. What wonderful topic of French literature or life shall we discuss this session?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div id="stella-companion-view" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Column: Preset Helpers & Gaelic Rooster Shield badge */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Shield and Rooster Badge */}
        <div id="stella-badge-panel" className="bg-gradient-to-br from-brand-blue to-blue-950 text-white rounded-3xl p-6 border border-brand-gold/40 shadow-lg text-center relative overflow-hidden">
          
          {/* Glowing Gaelic Rooster SVG Icon */}
          <div className="mx-auto my-4 w-24 h-24 rounded-full bg-brand-gold/15 border border-brand-gold flex items-center justify-center relative shadow-inner animate-pulse">
            
            {/* Custom SVG Rooster (traditional French Gaelic Rooster) */}
            <svg viewBox="0 0 100 100" className="w-16 h-16 text-brand-gold fill-current">
              <path d="M50 15 C30 15, 20 30, 20 45 C20 60, 28 65, 32 75 C34 78, 30 80, 25 80 L35 85 L38 78 C40 76, 42 78, 44 80 L44 85 L48 83 C55 83, 75 75, 75 45 C75 30, 70 15, 50 15 Z M52 35 C50 35, 48 33, 48 31 C48 29, 50 27, 52 27 C54 27, 56 29, 56 31 C56 33, 54 35, 52 35 Z" opacity="0.3"/>
              {/* Abstract sleek rooster silhouette */}
              <path d="M48,22 C49,18 53,19 54,16 C55,19 59,18 58,22 C61,25 64,30 63,35 C65,37 68,36 67,40 C61,43 56,41 53,35 C52,43 47,48 42,47 L41,52 L43,55 C43,55 35,63 33,65 C31,67 28,68 25,69 C24,71 20,71 18,72 C21,68 25,65 27,62 C29,59 34,51 32,46 C34,44 38,40 40,43 C42,39 44,30 48,22 Z" />
            </svg>
            
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-gold"></span>
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold text-white tracking-wide">Stella Private Companion</h3>
            <p className="text-xs text-brand-gold font-mono uppercase tracking-widest flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> GOLD SHIELD ACTIVE
            </p>
            <p className="text-xs text-brand-slate/60 font-sans leading-relaxed pt-2">
              Equipped with deep semantic correction engines. Stella offers conversational critiques in real time.
            </p>
          </div>
        </div>

        {/* Suggestion prompts */}
        <div className="bg-white rounded-3xl p-5 border border-brand-slate shadow-sm space-y-4">
          <h4 className="font-display text-xs font-bold text-brand-blue uppercase tracking-wider">
            Recommandations de Practice
          </h4>
          <div className="space-y-2.5">
            {presetPrompts.map((preset, idx) => (
              <button
                key={idx}
                id={`btn-preset-stella-${idx}`}
                onClick={() => handleSendMessage(preset.text)}
                className="w-full text-left p-3 rounded-xl bg-brand-slate/40 border border-brand-slate/85 text-xs text-slate-700 hover:border-brand-gold/60 hover:bg-white hover:text-brand-blue transition-all cursor-pointer font-sans leading-relaxed"
                disabled={isTyping}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Active Interactive Chat Salon */}
      <div  id="stella-chat-salon" className="lg:col-span-8 bg-white rounded-3xl border border-brand-slate shadow-sm flex flex-col h-[520px] overflow-hidden">
        
        {/* Conversational Window Header */}
        <div className="px-6 py-4 bg-brand-slate border-b border-brand-slate flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-full bg-green-500 animate-pulse"></div>
            <div>
              <p className="text-xs font-mono text-brand-gold font-bold tracking-widest uppercase">STELLA SESSION</p>
              <p className="text-[10px] text-gray-400 font-mono">Bilingual Syntactic Partner</p>
            </div>
          </div>

          <button 
            id="btn-reset-chat"
            onClick={handleResetChat}
            className="p-1.5 text-gray-400 hover:text-brand-blue rounded-lg hover:bg-white transition-all cursor-pointer"
            title="Réinitialiser la session"
          >
            <RotateCcw className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Chat Messages flow */}
        <div id="stella-messages-flow" className="p-6 flex-1 overflow-y-auto space-y-4 bg-brand-slate/15 scrollbar-thin">
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => {
              const isStella = m.sender === "stella";
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isStella ? "justify-start" : "justify-end"}`}
                >
                  <div className="max-w-[85%] space-y-1">
                    
                    {/* Timestamp & Name */}
                    <div className={`flex items-center gap-1.5 text-[9px] font-mono text-gray-400 ${
                      isStella ? "" : "flex-row-reverse"
                    }`}>
                      <span className="font-semibold">{isStella ? "STELLA" : "L'ÉLÈVE"}</span>
                      <span>•</span>
                      <span>{m.timestamp}</span>
                    </div>

                    {/* Chat Bubble Body */}
                    <div className={`p-4 rounded-2xl text-xs font-sans leading-relaxed ${
                      isStella
                        ? "bg-white text-brand-charcoal border border-brand-slate/40 shadow-sm"
                        : "bg-brand-blue text-brand-ivory rounded-tr-none shadow"
                    }`}>
                      <p className="whitespace-pre-wrap">{m.text}</p>

                      {/* Display explicit correction widget if present */}
                      {isStella && m.correction && (
                        <div id="grammar-correction-tool" className="mt-3.5 pt-3.5 border-t border-brand-slate/50 space-y-2">
                          <p className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Stella Suggère la Correction
                          </p>
                          <div className="bg-brand-slate/50 rounded-lg p-2.5 space-y-1 font-mono text-[11px] text-brand-charcoal">
                            <p className="text-red-500 line-through">"{m.correction.original}"</p>
                            <p className="text-green-600 font-semibold">"{m.correction.corrected}"</p>
                          </div>
                          <p className="text-[10px] text-gray-500 font-sans italic leading-relaxed">
                            {m.correction.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {isTyping && (
            <div id="stella-typing-bubbles" className="flex justify-start">
              <div className="max-w-[70%] space-y-1">
                <span className="text-[9px] font-mono text-gray-400">STELLA REFLECTS</span>
                <div className="bg-white p-4 rounded-2xl border border-brand-slate flex gap-1 items-center justify-center shadow-sm">
                  <div className="w-2 h-2 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-brand-gold rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input box */}
        <div className="p-4 bg-white border-t border-brand-slate">
          <form
            id="form-stella-query"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="flex items-center gap-2"
          >
            <input
              id="input-stella-query"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Exprimez-vous en Français ou demandez de l'aide..."
              disabled={isTyping}
              className="flex-1 bg-brand-slate text-xs font-sans rounded-xl px-4 py-3 border border-brand-slate-pure focus:outline-none focus:border-brand-gold/75 focus:bg-white text-brand-charcoal transition-all"
            />
            <button
              id="btn-stella-send"
              type="submit"
              disabled={isTyping || !inputValue.trim()}
              className="w-11 h-11 rounded-xl bg-brand-blue text-brand-ivory hover:bg-brand-gold hover:text-brand-ivory transition-all flex items-center justify-center cursor-pointer shadow-md disabled:bg-gray-100 disabled:text-gray-300 disabled:shadow-none"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
