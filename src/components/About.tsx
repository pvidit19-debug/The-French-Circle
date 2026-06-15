import React, { useState } from "react";
import { Sparkles, Heart, School, Award, MapPin, CheckCircle2, ChevronRight, Play, Eye, BookOpen, Globe, PenTool, Plus, Trash2, X, Video } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FactCard {
  title: string;
  source: string;
  desc: string;
  wikipediaLink: string;
}

interface EducationalVideo {
  id: string;
  title: string;
  desc: string;
  embedUrl: string;
  isDefault?: boolean;
}

const DEFAULT_VIDEOS: Record<string, EducationalVideo> = {
  video1: {
    id: "video1",
    title: "French Phonetics and Mouth Posture Masterclass",
    desc: "A brief instructional guide demonstrating the forward lip projection and vowel release necessary to sound like a native Parisian speaker.",
    embedUrl: "https://www.youtube.com/embed/F6kPZ4N9tUY",
    isDefault: true
  },
  video2: {
    id: "video2",
    title: "Introduction to Baudelaire's Prose Poetry",
    desc: "An educational overview discussing the dark aesthetic and structural poetry writing style behind 'Les Fleurs du Mal' and modern existentialist thoughts.",
    embedUrl: "https://www.youtube.com/embed/S433fXclq4c",
    isDefault: true
  },
  video3: {
    id: "video3",
    title: "Versailles: Architectural Power & Sovereignty",
    desc: "A short documentary exploration of King Louis XIV's symmetrical palace layout, symbolisms, and classical French court protocols.",
    embedUrl: "https://www.youtube.com/embed/chLby-9AeeU",
    isDefault: true
  }
};

function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  if (url.includes("youtube.com/embed/")) {
    return url;
  }
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return null;
}

export default function About() {
  const [customVideos, setCustomVideos] = useState<Record<string, EducationalVideo>>(() => {
    try {
      const saved = localStorage.getItem("french_circle_custom_videos");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const allVideos = { ...DEFAULT_VIDEOS, ...customVideos };
  const [activeMediaTab, setActiveMediaTab] = useState<string>("video1");

  // Add custom video modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!newTitle.trim()) {
      setErrorMsg("S'il vous plaît provide a title.");
      return;
    }
    if (!newUrl.trim()) {
      setErrorMsg("Please provide a YouTube video URL.");
      return;
    }

    const embedUrl = getYouTubeEmbedUrl(newUrl);
    if (!embedUrl) {
      setErrorMsg("Invalid YouTube Link. Please use a valid YouTube watch URL, share URL or Embed ID.");
      return;
    }

    const videoId = "video_custom_" + Date.now();
    const updatedCustom = {
      ...customVideos,
      [videoId]: {
        id: videoId,
        title: newTitle.trim(),
        desc: newDesc.trim() || "Custom student learning stream archive.",
        embedUrl,
        isDefault: false
      }
    };

    setCustomVideos(updatedCustom);
    localStorage.setItem("french_circle_custom_videos", JSON.stringify(updatedCustom));
    setActiveMediaTab(videoId);

    // Reset Form
    setNewTitle("");
    setNewDesc("");
    setNewUrl("");
    setIsModalOpen(false);
  };

  const handleDeleteVideo = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedCustom = { ...customVideos };
    delete updatedCustom[id];
    setCustomVideos(updatedCustom);
    localStorage.setItem("french_circle_custom_videos", JSON.stringify(updatedCustom));
    if (activeMediaTab === id) {
      setActiveMediaTab("video1");
    }
  };

  const historicalFacts: FactCard[] = [
    {
      title: "The Classical French Salons",
      source: "Wikipedia",
      desc: "During the Enlightenment (17th & 18th Century), prestigious salons led by visionary French intellects served as centers for philosophical debate, sophisticated poetry, and social transitions, shaping modern human rights discourse.",
      wikipediaLink: "https://en.wikipedia.org/wiki/Salon_(gathering)"
    },
    {
      title: "Molière & Classical French Theatre",
      source: "Wikipedia",
      desc: "Jean-Baptiste Poquelin (known as Molière) redefined tragedy and comedic satire at the court of King Louis XIV. His rhythmic verse remains the gold standard of modern French vocal delivery, breathing patterns, and posture.",
      wikipediaLink: "https://en.wikipedia.org/wiki/Moli%C3%A8re"
    },
    {
      title: "Charles Baudelaire's Spleen de Paris",
      source: "Wikipedia",
      desc: "Baudelaire established the modern prose poetry genre. By studying his sentence alignment and cadences, students develop refined literary phrasing, natural vowel stretching, and advanced written connectors.",
      wikipediaLink: "https://en.wikipedia.org/wiki/Le_Spleen_de_Paris"
    }
  ];

  const facultyTutors = [
    {
      name: "Vidhi Patel",
      role: "Founder & Academic Director",
      biography: "A lifelong scholar of Parisian philosophy, Vidhi Patel established The French Circle to restore depth and resonance to French language education. Her signature 'vocal posture' curriculum merges linguistics with emotional architecture.",
      specialization: "C1-C2 Classical Prose, Cognitive Speech Mechanics, Baudelaire recitations.",
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Amélie Rousseau",
      role: "Senior Literature Advisor",
      biography: "Formerly a lyric prose researcher at the Sorbonne, Amélie leads our bilingual manuscript readings. She specializes in deconstructing complex relative clauses and rhythmic Alexandrine metronomes.",
      specialization: "A1-B2 Rhetoric architecture, Romantic poetry translation, Victor Hugo archives.",
      avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Sylvain Dubois",
      role: "Director of Phonetics & Acoustics",
      biography: "With advanced degrees in physics and acoustical engineering, Sylvain designed our Le Parlour audio analysis platform. He trains students to shape vowels with precise larynx and tongue placements.",
      specialization: "French 'R' throat release, liquid liaisons, nasal vowel wave modeling.",
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <div id="about-workspace" className="space-y-12">
      
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="font-mono text-xs text-brand-gold tracking-[0.2em] uppercase font-bold">
          L'HISTOIRE DU CERCLE
        </span>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-brand-blue italic">
          Philosophy & Academic Foundations
        </h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto" />
        <p className="text-sm font-sans text-gray-500 leading-relaxed max-w-2xl">
          Founded by visionary educator <span className="text-brand-blue font-semibold">Vidhi Patel</span>, The French Circle approach transcends rote memorization. Linguistic mastery is studied as dynamic physical posture, elegant cultural architecture, and fine art.
        </p>
      </div>

      {/* Hero Banner with Unsplash Parisian bookstore cover */}
      <div className="h-64 sm:h-96 w-full rounded-2xl overflow-hidden relative shadow-sm border border-brand-slate">
        <img 
          src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1600&q=80" 
          alt="Parisian antique library bookshelf" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/40 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
          <span className="px-3 py-1 bg-brand-gold text-brand-ivory text-[10px] font-mono uppercase tracking-widest font-bold rounded">
            THE PARISIAN ATMOSPHERE
          </span>
          <h3 className="font-display text-2xl sm:text-4xl font-bold italic leading-tight">
            "To speak French is to perform a linguistic concerto."
          </h3>
          <p className="text-brand-slate text-xs sm:text-sm font-light max-w-2xl font-sans">
            Every syllable in the French lexicon carries physical weight. We train the chest mechanics, the larynx, the cognitive translations, and the heart.
          </p>
        </div>
      </div>

      {/* Core Foundational Dialogue & Manifesto */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Col: Founding Manifesto */}
        <div className="lg:col-span-7 bg-brand-blue text-brand-ivory p-8 rounded-2xl border border-brand-blue shadow-sm relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
            <School className="w-56 h-56 text-brand-gold" />
          </div>

          <div className="space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/15 border border-brand-gold/35 text-brand-gold rounded text-[10px] font-mono tracking-widest uppercase font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Founder's Mission
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
              Chaque mot est une architecture de l'esprit
            </h3>

            <p className="text-brand-slate font-sans text-sm leading-relaxed font-light">
              Vidhi Patel established The French Circle to restore aesthetic beauty and visual rhythm to French education. We noticed standard lessons were focused too heavily on flat grammar drills, completely stripping the language of its physical posture and classical literary depth.
            </p>

            <p className="text-brand-slate font-sans text-sm leading-relaxed font-light">
              Within our interactive rooms, students don't just solve quizzes—they absorb physical phonetic alignments, study sentence-aligned bilingual manuscripts, and explore live archives. Whether you seek survival dialogs in cafes or wish to dissect Baudelaire's melancholy prose, you are welcomed in our circles.
            </p>
          </div>

          <blockquote className="border-l-2 border-brand-gold pl-4 py-1 italic font-display text-xs text-brand-gold relative z-10 pt-4">
            "To speak French is to perform a linguistic concerto. The tongue, the breath, the intellect, and the heart must align in beautiful harmony."
            <cite className="block text-[10px] font-mono tracking-wider uppercase font-bold not-italic mt-2 text-brand-slate">
              — Vidhi Patel, Founder & Director
            </cite>
          </blockquote>
        </div>

        {/* Right Col: Pillars of Excellence */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
          <h4 className="font-mono text-xs text-brand-blue tracking-widest font-bold uppercase border-b border-brand-slate pb-2">
            OUR THREE PILLARS OF MASTERY
          </h4>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-white rounded-xl border border-brand-slate shadow-sm hover:border-brand-blue/20 transition-all">
              <div className="w-10 h-10 rounded bg-brand-slate flex items-center justify-center text-brand-blue shrink-0">
                <Award className="w-5 h-5 text-brand-gold" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-brand-gold font-bold uppercase tracking-wider">01. PHONETIC PRECISION</p>
                <p className="text-sm font-semibold font-sans text-brand-blue leading-none py-0.5">Resonant Vocal Posture</p>
                <p className="text-xs text-gray-500 leading-normal">
                  Training vocal mechanics in Le Parlour Voice Lab to achieve flawless Parisienne intonations rather than mindless vocabulary recitation.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-white rounded-xl border border-brand-slate shadow-sm hover:border-brand-blue/20 transition-all">
              <div className="w-10 h-10 rounded bg-brand-slate flex items-center justify-center text-brand-blue shrink-0">
                <Heart className="w-5 h-5 text-brand-gold" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-brand-gold font-bold uppercase tracking-wider">02. PHILOSOPHICAL ENGAGEMENT</p>
                <p className="text-sm font-semibold font-sans text-brand-blue leading-none py-0.5">Cultural & Literary Depth</p>
                <p className="text-xs text-gray-500 leading-normal">
                  Delving into classical bilingual libraries from Hugo to Baudelaire to experience French as a medium of exquisite analytical thought.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-white rounded-xl border border-brand-slate shadow-sm hover:border-brand-blue/20 transition-all">
              <div className="w-10 h-10 rounded bg-brand-slate flex items-center justify-center text-brand-blue shrink-0">
                <MapPin className="w-5 h-5 text-brand-gold" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-brand-gold font-bold uppercase tracking-wider">03. STRUCTURAL PROGRESSION</p>
                <p className="text-sm font-semibold font-sans text-brand-blue leading-none py-0.5">Interactive Curricular Tiers</p>
                <p className="text-xs text-gray-500 leading-normal">
                  A carefully sequenced journey from absolute fundamentals (L’Échauffement) to elite critical literary salons.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Interactive Video Streaming Section */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-slate shadow-sm space-y-6">
        <div className="space-y-3 flex flex-col xl:flex-row xl:items-center justify-between gap-2 border-b border-brand-slate pb-4">
          <div>
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
              ACADÉMIE DIGITAL ARCHIVES
            </span>
            <h3 className="font-display text-xl font-bold text-brand-blue italic">
              Playable Interactive Tutorials
            </h3>
            <p className="text-xs text-gray-400">
              Listen to native analyses of pronunciation and cultural histories sourced from educational streams. Add your own custom YouTube videos!
            </p>
          </div>

          {/* Dynamic Tab buttons switcher supporting custom additions */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-brand-slate/40 border border-brand-slate rounded-xl text-xs items-center">
            {Object.keys(allVideos).map((key) => {
              const video = allVideos[key];
              const isActive = activeMediaTab === key;
              return (
                <div key={key} className="inline-flex items-center gap-1 bg-white/50 px-1 py-0.5 rounded-lg border border-brand-slate/60 hover:bg-white transition-colors duration-150">
                  <button
                    onClick={() => setActiveMediaTab(key)}
                    className={`py-1.5 px-3 rounded-md font-mono font-semibold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive ? "bg-brand-blue text-white" : "text-brand-blue/70 hover:text-brand-blue"
                    }`}
                  >
                    <Video className="w-3.5 h-3.5 shrink-0" />
                    <span className="max-w-[120px] truncate">
                      {video.title}
                    </span>
                  </button>
                  {!video.isDefault && (
                    <button
                      onClick={(e) => handleDeleteVideo(key, e)}
                      className="p-1 hover:bg-red-50 text-red-500 hover:text-red-700 rounded transition-colors mr-1 cursor-pointer"
                      title="Remove custom video"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}

            <button
              onClick={() => setIsModalOpen(true)}
              className="py-1.5 px-3 bg-brand-gold hover:bg-brand-blue text-white rounded-lg font-mono font-bold uppercase transition-all cursor-pointer flex items-center gap-1 shadow-sm whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" /> ADD VIDEO
            </button>
          </div>
        </div>

        {/* Big play module with iframe embedding */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 aspect-video bg-black rounded-2xl overflow-hidden border border-brand-slate shadow relative">
            <iframe
              src={allVideos[activeMediaTab]?.embedUrl || DEFAULT_VIDEOS["video1"].embedUrl}
              title={allVideos[activeMediaTab]?.title || DEFAULT_VIDEOS["video1"].title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-bold font-semibold flex items-center gap-1">
                <Play className="w-3 h-3 text-brand-gold" /> Streaming Now
              </span>
              <h4 className="font-display text-lg font-bold text-brand-blue">
                {allVideos[activeMediaTab]?.title || DEFAULT_VIDEOS["video1"].title}
              </h4>
              <p className="text-xs text-gray-600 font-sans leading-relaxed">
                {allVideos[activeMediaTab]?.desc || DEFAULT_VIDEOS["video1"].desc}
              </p>
            </div>

            <div className="p-3.5 bg-brand-slate/40 border border-brand-slate/80 rounded-xl space-y-1 text-[11px] text-brand-blue font-mono">
              <p className="font-bold flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-brand-gold" /> Suggested study exercise:
              </p>
              <p className="text-gray-500 font-sans">
                Watch the stream, take notes, and then discuss the core concepts with Stella AI in the Private Room to test vocabulary retrieval!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal overlay to Add Custom Video stream */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-brand-charcoal/80 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-brand-slate"
            >
              <div className="bg-brand-blue px-6 py-4 text-brand-ivory flex justify-between items-center border-b border-brand-slate">
                <div>
                  <span className="text-[8px] font-mono text-brand-gold uppercase tracking-widest font-bold">AJOUTER UN FLUX VIDÉO</span>
                  <h4 className="font-display text-base font-bold italic text-white flex items-center gap-1.5 mt-0.5">
                    <Video className="w-4 h-4 text-brand-gold" /> Add Educational Video
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-full bg-brand-charcoal/50 hover:bg-red-500 hover:text-white transition-all outline-none"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              <form onSubmit={handleAddVideo} className="p-6 space-y-4">
                {errorMsg && (
                  <p className="p-2.5 bg-red-50 border border-red-200 text-red-600 text-xs font-mono rounded">
                    ⚠️ {errorMsg}
                  </p>
                )}

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                    Video Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Molière Classical Verse Recitation"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans focus:bg-white transition-all text-brand-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                    YouTube URL or Embed Link *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. https://www.youtube.com/watch?v=..."
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-mono focus:bg-white transition-all text-brand-blue"
                  />
                  <span className="text-[9px] text-gray-400 font-sans block mt-0.5">
                    Supports watch links, shorts, sharing links or frame URLs.
                  </span>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                    Syllabus Concept / Description (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Specify fine literary contexts or phonetic focal points..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans focus:bg-white transition-all text-brand-blue resize-none"
                  />
                </div>

                {/* Quick Suggestion buttons */}
                <div className="space-y-1 pt-1">
                  <span className="text-[9px] font-mono text-gray-400 uppercase font-bold block">
                    🎓 Quick Learn Suggestions:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setNewTitle("Learn French in 30 Hours (Full Course)");
                        setNewUrl("https://www.youtube.com/watch?v=J8f6Z70J-G0");
                        setNewDesc("Complete structured beginner course detailing essential conversation mechanics.");
                      }}
                      className="px-2 py-1 bg-brand-slate/40 hover:bg-brand-slate text-[9px] text-brand-blue font-mono uppercase rounded transition-colors"
                    >
                      30hr Course
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNewTitle("French Liaison Rules Explainer");
                        setNewUrl("https://www.youtube.com/watch?v=uK1XWclq7Jk");
                        setNewDesc("A rigorous academic breakdown of required, forbidden, and optional French liaisons.");
                      }}
                      className="px-2 py-1 bg-brand-slate/40 hover:bg-brand-slate text-[9px] text-brand-blue font-mono uppercase rounded transition-colors"
                    >
                      Liaison Posture
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-2 bg-brand-slate text-brand-blue font-mono text-[10px] uppercase font-bold rounded-lg hover:bg-brand-slate/70 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-2 py-2 bg-brand-gold hover:bg-brand-blue text-white font-mono text-[10px] uppercase font-bold rounded-lg transition-all cursor-pointer"
                  >
                    Save Stream
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Structured Faculty Board */}
      <div className="space-y-6">
        <div className="border-b border-brand-slate pb-2">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
            THE FACULTY BOARD
          </span>
          <h3 className="font-display text-2xl font-bold text-brand-blue italic">
            Meet the Distinguished Professors of the Circle
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facultyTutors.map((fac, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-brand-slate overflow-hidden hover:shadow shadow-sm flex flex-col justify-between">
              <div className="relative h-48 w-full object-cover bg-brand-slate">
                <img 
                  src={fac.avatarUrl} 
                  alt={fac.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <p className="font-display text-lg font-bold leading-none">{fac.name}</p>
                  <p className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-medium mt-0.5">{fac.role}</p>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-gray-600 font-sans leading-relaxed">{fac.biography}</p>
                </div>
                
                <div className="pt-2 border-t border-brand-slate/80">
                  <p className="text-[8px] font-mono text-brand-blue uppercase font-bold tracking-wider">ACADEMIC METIER:</p>
                  <p className="text-[10px] text-gray-500 font-sans italic">{fac.specialization}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wikipedia Archival Knowledge Feed */}
      <div className="bg-brand-slate/20 p-6 sm:p-8 rounded-3xl border border-brand-slate space-y-6">
        <div className="text-left max-w-xl">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
            EXTERNAL HISTORICAL FEEDS
          </span>
          <h3 className="font-display text-xl font-bold text-brand-blue italic">
            Classical French Literature Wikipedia Guides
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Read direct references regarding French culture from educational internet sources. Expand your intellectual horizons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {historicalFacts.map((fact, fIdx) => (
            <div key={fIdx} className="bg-white p-5 rounded-xl border border-brand-slate shadow-sm hover:border-brand-blue/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[9px] font-mono text-brand-gold font-bold uppercase">
                  <span>HISTORICAL FACTS</span>
                  <span className="bg-slate-100 px-1.5 py-0.5 rounded text-gray-400">{fact.source}</span>
                </div>
                <h4 className="font-display text-sm font-bold text-brand-blue">{fact.title}</h4>
                <p className="text-xs text-gray-500 leading-normal font-sans">{fact.desc}</p>
              </div>

              <a
                href={fact.wikipediaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-brand-blue hover:text-brand-gold transition-all uppercase"
              >
                <span>Read Full Wiki Article</span>
                <ChevronRight className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Physical Circle Branches with Detailed Quarters */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-slate text-center space-y-6">
        <div className="space-y-1">
          <span className="font-mono text-xs text-brand-blue tracking-[0.15em] font-bold uppercase">
            THE DIGITAL AND PHYSICAL BRANCHES
          </span>
          <h3 className="font-display text-xl font-bold text-brand-blue">
            Premium Academic Quarters in France & Beyond
          </h3>
          <p className="text-xs text-gray-400 max-w-lg mx-auto">
            Our student circles have open study doors in key historical sectors. Private members receive physical invites to our monthly candlelight literary recitations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-left">
          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate space-y-1.5">
            <p className="text-sm font-bold text-brand-blue flex items-center gap-1">
              <MapPin className="w-4 h-4 text-brand-gold" /> Paris Arr. 6
            </p>
            <p className="text-[10px] font-mono text-gray-500 leading-normal">
              Boulevard Saint-Germain quarters. Houses the manuscript archives and our private lounge rooms.
            </p>
          </div>

          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate space-y-1.5">
            <p className="text-sm font-bold text-brand-blue flex items-center gap-1">
              <MapPin className="w-4 h-4 text-brand-gold" /> Lyon Presqu'île
            </p>
            <p className="text-[10px] font-mono text-gray-500 leading-normal">
              Rue de la République building. Specialized rooms for acoustical posture and DELF certification exams.
            </p>
          </div>

          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate space-y-1.5">
            <p className="text-sm font-bold text-brand-blue flex items-center gap-1">
              <MapPin className="w-4 h-4 text-brand-gold" /> Bordeaux
            </p>
            <p className="text-[10px] font-mono text-gray-500 leading-normal">
              Chartrons district salons. Houses our sommelier winepairing dialects classes and classical prose debate quarters.
            </p>
          </div>

          <div className="p-4 bg-brand-slate/40 rounded-xl border border-brand-slate space-y-1.5">
            <p className="text-sm font-bold text-brand-blue flex items-center gap-1">
              <Globe className="w-4 h-4 text-brand-gold" /> Digital Rooms
            </p>
            <p className="text-[10px] font-mono text-gray-500 leading-normal">
              Worldwide premium circle, connected 24/7 with Stella AI companion nodes and online study roadmaps.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
