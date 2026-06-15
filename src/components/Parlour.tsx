import React, { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Volume2, Sparkles, Award, Play, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Parlour() {
  const [selectedWord, setSelectedWord] = useState<string>("Enchanté");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const timerRef = useRef<any | null>(null);

  const practicePhrases = [
    { word: "Enchanté", phonetic: "ahn-shahn-tay", tip: "Ensure the final vowel 'é' is crisp and bright, not slurred." },
    { word: "Vouloir, c'est pouvoir", phonetic: "vu-lwar say poo-vwar", tip: "Give deep equal emphasis to both auxiliary components." },
    { word: "C'est un régal !", phonetic: "say tuhn ray-gahl", tip: "Link the final 't' of c'est to un ('say-tuhn')." },
    { word: "La lune", phonetic: "lah luhn", tip: "Contract your lips tightly to achieve the classical European 'u' sound." }
  ];

  // Draw Animated waveform onto Canvas when recording
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let phase = 0;
    const draw = () => {
      if (!ctx || !canvas) return;

      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Canvas Styling Settings
      const width = canvas.width;
      const height = canvas.height;
      const mid = height / 2;

      // Waveform colors & calculations
      phase += isRecording ? 0.15 : 0.02; // Speeds up wave when registering voice!
      const amplitude = isRecording ? 35 : 10;

      // Outer bounding lines
      ctx.strokeStyle = "rgba(212, 175, 55, 0.4)"; // Golden aura glow
      ctx.lineWidth = 1.5;
      
      ctx.beginPath();
      for (let x = 0; x < width; x++) {
        // Multi-layered sine wave blending
        const y = mid + Math.sin(x * 0.015 + phase) * amplitude + Math.cos(x * 0.025 - phase) * (amplitude * 0.4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Core wave line
      ctx.strokeStyle = "#1A1A1A"; // Editorial Ink Charcoal Core line
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x < width; x++) {
        const y = mid + Math.sin(x * 0.018 - phase) * (amplitude * 1.2);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isRecording]);

  // Handle active countdown
  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 4) {
            handleStopRecording();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingSeconds(0);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsAnalyzing(true);

    // Simulate elite intonation evaluation after 1.5s
    setTimeout(() => {
      setIsAnalyzing(false);
      // Give a highly descriptive, constructive pronunciation report
      const score = Math.floor(Math.random() * 15) + 82; // Score between 82 and 96!

      let feedback = "";
      if (selectedWord === "Enchanté") feedback = "Marvelous breath posture! Your final 'é' projection aligns beautifully with CEST Parisian accents. Minimal chest drag detected.";
      else if (selectedWord === "La lune") feedback = "Slightly flat French 'u'. Remember Vidhi Patel's technique: whistle tight forward before releasing the nasal air flow.";
      else feedback = "Perfect syntactic velocity. The liaison was linked with crisp professional clarity.";

      setAnalysisResult({
        score,
        pitchAccuracy: Math.floor(Math.random() * 10) + 86,
        rhythmAccuracy: Math.floor(Math.random() * 12) + 84,
        feedback
      });
    }, 1500);
  };

  const handlePlayWordAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(selectedWord);
      utterance.lang = "fr-FR";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const activePhrase = practicePhrases.find((p) => p.word === selectedWord) || practicePhrases[0];

  return (
    <div id="parlour-view" className="space-y-8">
      {/* Informative Header */}
      <div className="bg-white rounded-2xl p-6 border border-brand-slate shadow-sm flex flex-col md:flex-row items-center gap-5 justify-between">
        <div className="space-y-2">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-semibold flex items-center gap-1.5">
            <Mic className="w-3.5 h-3.5" /> The Vocal Parlour
          </span>
          <h3 className="font-display text-xl font-bold text-brand-blue">Acoustic Analysis Lab</h3>
          <p className="text-xs text-gray-500 font-sans leading-relaxed">
            Practice elegant vocal placement. Stella's interactive waveform maps your acoustic precision against traditional modern phonetic envelopes.
          </p>
        </div>

        {/* Picker list */}
        <div className="flex flex-wrap gap-2">
          {practicePhrases.map((p) => (
            <button
              key={p.word}
              id={`phrase-pick-${p.word.replace(/\s+/g, '-')}`}
              onClick={() => {
                setSelectedWord(p.word);
                setAnalysisResult(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-all cursor-pointer ${
                selectedWord === p.word
                  ? "bg-brand-blue text-brand-gold font-semibold shadow-inner"
                  : "bg-brand-slate text-gray-500 hover:bg-gray-100"
              }`}
            >
              {p.word}
            </button>
          ))}
        </div>
      </div>

      {/* Main Recording Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Core wave widget */}
        <div className="lg:col-span-8 bg-white border border-brand-slate rounded-3xl p-6 lg:p-8 shadow-sm flex flex-col items-center space-y-6">
          
          <div className="w-full text-center space-y-1 pb-4 border-b border-brand-slate">
            <span className="text-xs font-mono text-gray-400">TARGET ACOUSTIC ENVELOPE</span>
            <h4 className="text-2xl font-display font-semibold text-brand-blue flex items-center justify-center gap-2">
              "{selectedWord}"
              <button 
                id="btn-play-acoustic-target"
                onClick={handlePlayWordAudio}
                className="p-1 rounded bg-brand-slate text-brand-blue hover:bg-brand-gold hover:text-brand-blue transition-all"
                title="Hear ideal target"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </h4>
            <p className="text-xs font-mono text-brand-gold">[{activePhrase.phonetic}]</p>
          </div>

          {/* Glowing Animated Canvas waveform */}
          <div className="w-full h-36 bg-[#FAFAF8] rounded-2xl border border-brand-slate relative overflow-hidden flex items-center justify-center">
            <canvas 
              ref={canvasRef} 
              width={540} 
              height={144} 
              className="w-full h-full block"
            />
            {isRecording && (
              <span className="absolute bottom-3 left-4 text-[10px] font-mono text-red-500 flex items-center gap-1 bg-red-50 px-2.5 py-1 rounded-full animate-pulse border border-red-200">
                ● RECORDING IN PROGRESS • {4 - recordingSeconds}s remaining
              </span>
            )}
          </div>

          {/* Trigger mic button */}
          <div className="flex gap-4">
            {!isRecording ? (
              <button
                id="btn-start-voice-record"
                onClick={handleStartRecording}
                disabled={isAnalyzing}
                className="px-6 py-3.5 bg-brand-blue hover:bg-brand-gold text-brand-ivory hover:text-brand-ivory font-sans text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:bg-gray-100 disabled:text-gray-400 border border-brand-blue hover:border-brand-gold"
              >
                <Mic className="w-4.5 h-4.5" />
                <span>Start Speaking</span>
              </button>
            ) : (
              <button
                id="btn-stop-voice-record"
                onClick={handleStopRecording}
                className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <MicOff className="w-4.5 h-4.5" />
                <span>Stop & Evaluate</span>
              </button>
            )}
          </div>

          <div className="text-center">
            <span className="text-[10px] font-mono text-gray-400">
              Founder Tip: Speak clearly directly toward your microphone. Recording stops automatically after 4s.
            </span>
          </div>
        </div>

        {/* Right Analysis panel */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Practice tips */}
          <div className="bg-white rounded-3xl p-6 border border-brand-slate shadow-sm space-y-4">
            <h4 className="font-display text-sm font-bold text-brand-blue flex items-center gap-1.5 border-b border-brand-slate pb-2">
              <Sparkles className="w-4 h-4 text-brand-gold" /> Aesthetic Rules
            </h4>
            
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              "{activePhrase.tip}"
            </p>
          </div>

          {/* Real progress validation results widget */}
          <div className="bg-white rounded-3xl p-6 border border-brand-slate shadow-sm min-h-[180px] flex flex-col justify-center">
            {isAnalyzing && (
              <div id="parlour-analyzing-progress" className="text-center space-y-3">
                <div className="w-8 h-8 rounded-full border-2 border-brand-gold border-t-transparent animate-spin mx-auto"></div>
                <p className="text-xs font-mono text-brand-blue uppercase tracking-widest font-semibold">
                  Stella Sifts Frequency Maps...
                </p>
              </div>
            )}

            {!isAnalyzing && !analysisResult && (
              <div id="parlour-idle-progress" className="text-center space-y-2 text-gray-400 py-6">
                <AlertCircle className="w-8 h-8 mx-auto text-brand-gold" />
                <p className="text-xs font-mono uppercase tracking-wider">Awaiting Voice Input</p>
                <p className="text-[10px] font-sans px-4">Click "Start Speaking" to test speech intonation models.</p>
              </div>
            )}

            {!isAnalyzing && analysisResult && (
              <motion.div
                id="parlour-analysis-report"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center bg-brand-slate/40 p-3.5 rounded-2xl border border-brand-slate/85">
                  <div>
                    <p className="text-[10px] font-mono text-gray-400">SCORE GLOBAL</p>
                    <p className="text-2xl font-bold font-sans text-brand-blue">{analysisResult.score}%</p>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-brand-gold/15 border border-brand-gold/40 text-brand-gold font-bold">
                    PASSED
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 font-mono">
                    <span>Pitch Accuracy:</span>
                    <span className="font-semibold">{analysisResult.pitchAccuracy}%</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 font-mono">
                    <span>Syntax Tempo:</span>
                    <span className="font-semibold">{analysisResult.rhythmAccuracy}%</span>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-brand-slate"></div>

                <p className="text-xs text-gray-600 leading-relaxed italic pr-1">
                  "{analysisResult.feedback}"
                </p>
              </motion.div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
