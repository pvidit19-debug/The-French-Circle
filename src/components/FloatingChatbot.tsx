import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([
    { sender: "assistant", text: "Bonjour! I am the French Circle Concierge. Ask me anything about French grammar, literature, or travel! I can fetch real-time info from Google to guide you." }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMessage = inputVal;
    setInputVal("");
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setIsTyping(true);

    try {
      // Call the search-grounded floating chatbot backend route
      const response = await fetch("/api/chatbot/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: messages.slice(-5) // Maintain small conversational context
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with the concierge.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: "assistant", text: data.text }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "assistant", text: "Pardon, mon ami. An intellectual signal delay occurred. Try practicing another beautiful sentence!" }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="floating-chatbot-container">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="w-80 sm:w-85 bg-white border border-brand-slate rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[400px]"
          >
            {/* Header */}
            <div className="bg-brand-blue p-4 text-white flex justify-between items-center border-b border-brand-gold/20">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-brand-gold flex items-center justify-center text-brand-blue">
                  <Compass className="w-4 h-4 text-brand-ivory" />
                </div>
                <div>
                  <h4 className="font-display text-xs font-bold leading-none text-white italic">
                    Concierge de L'Institut
                  </h4>
                  <span className="text-[8px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                    Search Grounded AI Companion
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-brand-slate hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-brand-slate/10"
            >
              {messages.map((m, idx) => {
                const isUser = m.sender === "user";
                return (
                  <div
                    key={idx}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] text-xs rounded-xl p-3 leading-relaxed ${
                        isUser
                          ? "bg-brand-blue text-brand-ivory rounded-tr-none border border-brand-blue"
                          : "bg-white text-gray-700 rounded-tl-none border border-brand-slate shadow-sm"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-500 rounded-xl rounded-tl-none p-3 border border-brand-slate shadow-sm text-xs flex items-center gap-1.5 font-mono italic">
                    <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-spin" />
                    <span>Stylizing response...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-brand-slate bg-white flex gap-2">
              <input
                type="text"
                placeholder="Ask me about Paris, grammar, tips..."
                className="flex-1 text-xs px-3 py-2 bg-brand-slate/40 outline-none border border-brand-slate rounded-lg focus:border-brand-gold"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
              />
              <button
                type="submit"
                disabled={!inputVal.trim() || isTyping}
                className="p-2 bg-brand-blue hover:bg-brand-gold text-white hover:text-brand-ivory rounded-lg transition-all disabled:bg-gray-100 disabled:text-gray-300 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </motion.div>
        ) : (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setIsOpen(true)}
            className="w-12 h-12 rounded-full bg-brand-blue border border-brand-gold/30 text-brand-ivory flex items-center justify-center shadow-xl hover:bg-brand-gold hover:text-brand-ivory cursor-pointer transition-all"
            id="floating-widget-trigger"
          >
            <MessageSquare className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
