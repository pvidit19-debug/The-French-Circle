import React, { useState, useEffect } from "react";
import { 
  Sparkles, Heart, MessageSquare, Plus, Trash2, Edit2, Award, 
  BookOpen, Mic, Flame, Compass, Send, Check, Shield, CircleHelp, AlertCircle, X
} from "lucide-react";
import { User as FirebaseUser } from "firebase/auth";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db, createMilestoneInDB, updateMilestoneLikesInDB, updateMilestoneCommentsInDB, deleteMilestoneInDB, editMilestoneInDB } from "../lib/firebase";
import { Milestone, MilestoneComment, ProgressMetric } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CommunityWallProps {
  user: FirebaseUser | null;
  progress: ProgressMetric;
  onSetView?: (viewId: string) => void;
}

const PRESET_TEMPLATES = [
  {
    title: "Syllabus Unlocked • L'Échauffement",
    descEn: "Just completed the foundational conjugation syllabus! The forward lip projection rules are finally clicking.",
    descFr: "Je viens de terminer le programme fondamental de conjugaison ! Les règles de projection labiale fonctionnent enfin.",
    category: "course",
    badge: "laurel"
  },
  {
    title: "Phonetic Breakthrough",
    descEn: "Finished a 15-minute prose reading session in Baudelaire's Les Fleurs du Mal with beautiful phonetic flow.",
    descFr: "J'ai terminé une séance de lecture de 15 minutes des Fleurs du Mal avec un magnifique flux phonétique.",
    category: "pronunciation",
    badge: "crest"
  },
  {
    title: "Double Digit Streak",
    descEn: "Daily learning streak has hit an elite milestone! Parisian French is starting to feel second nature.",
    descFr: "Ma série d'apprentissage quotidienne a franchi un cap d'élite ! Le français parisien commence à devenir naturel.",
    category: "streak",
    badge: "torch"
  },
  {
    title: "Academic Vocabulary Master",
    descEn: "Fully memorized 25 advanced literary idioms in L'Atelier Suite flashcards catalog.",
    descFr: "J'ai entièrement mémorisé 25 expressions littéraires avancées dans le catalogue de cartes de l'Atelier.",
    category: "vocabulary",
    badge: "compass"
  }
];

export default function CommunityWall({ user, progress, onSetView }: CommunityWallProps) {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Create Milestone form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("vocabulary");
  const [badge, setBadge] = useState("crest");
  const [isPublishing, setIsPublishing] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

  // Edit Milestone state
  const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editBadge, setEditBadge] = useState("");

  // Comment input state dictionary mapped by MilestoneId
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  // Expanded comments dictionary
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});

  // Subscription for real-time live synchronization
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMsg("");

    const colRef = collection(db, "milestones");
    const q = query(colRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Milestone[] = [];
      snapshot.forEach((doc) => {
        list.push(doc.data() as Milestone);
      });
      setMilestones(list);
      setLoading(false);
    }, (error) => {
      console.error("onSnapshot error:", error);
      setErrorMsg("Unable to sync milestones in real-time. Please double check credentials.");
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  // Translate assistance dictionary helper
  const handleFrenchTranslateAssist = () => {
    if (!title.trim() && !description.trim()) {
      setErrorMsg("Please type a title or description first before using translation assistance.");
      return;
    }
    setErrorMsg("");
    
    // Simple mock translation assistant that generates elegant French translation suffixes
    // specifically matching milestones structures. 
    const lowerTitle = title.toLowerCase();
    let translatedTitle = title;
    let translatedDesc = description;

    if (lowerTitle.includes("points") || lowerTitle.includes("xp")) {
      translatedTitle = `Nouveau record de ${progress.points} XP 🏆`;
    } else if (lowerTitle.includes("streak") || lowerTitle.includes("day")) {
      translatedTitle = `Série de ${progress.streakDays} jours consécutifs 🔥`;
    } else if (lowerTitle.includes("vocabulary") || lowerTitle.includes("cards")) {
      translatedTitle = `${progress.cardsStudiedCount} cartes étudiées dans l'Atelier 📖`;
    } else {
      translatedTitle = `${title} • Réussite Académique`;
    }

    if (description.trim()) {
      translatedDesc = `${description}\n\n[Version Française]\nHeureux de partager mes progrès avec la communauté de l'élite de Vidhi Patel !`;
    }

    setTitle(translatedTitle);
    setDescription(translatedDesc);
  };

  // Pre-fill fields using student's actual dashboard stats
  const handleLoadActualStats = () => {
    setSelectedPreset(null);
    setErrorMsg("");
    setCategory("streak");
    setBadge("torch");
    setTitle(`Completed ${progress.cardsStudiedCount} Cards & Unlocked ${progress.points} XP!`);
    setDescription(
      `Excited to share my live study stats in Le Cercle Français. Curretly holding a clean ${progress.streakDays}-day streak! Grateful for Vidhi Patel's linguistic guidance.`
    );
  };

  const selectPreset = (index: number) => {
    setSelectedPreset(index);
    const preset = PRESET_TEMPLATES[index];
    setTitle(preset.title);
    setDescription(`${preset.descEn}\n\n${preset.descFr}`);
    setCategory(preset.category);
    setBadge(preset.badge);
    setErrorMsg("");
  };

  // Submit Milestone
  const handleSubmitMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!title.trim()) {
      setErrorMsg("Le titre est requis.");
      return;
    }
    if (!description.trim()) {
      setErrorMsg("La description est requise.");
      return;
    }

    setIsPublishing(true);
    setErrorMsg("");

    try {
      await createMilestoneInDB({
        userId: user.uid,
        userName: user.displayName || "Cher Elève",
        userPhoto: user.photoURL || "",
        title: title.trim(),
        description: description.trim(),
        category,
        badge
      });

      // Reset form
      setTitle("");
      setDescription("");
      setCategory("vocabulary");
      setBadge("crest");
      setSelectedPreset(null);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Failed to broadcast milestone. Feel free to retry.");
    } finally {
      setIsPublishing(false);
    }
  };

  // Toggle Like Action with proper state integrity
  const handleToggleLike = async (milestone: Milestone) => {
    if (!user) return;
    const isLiked = milestone.likes.includes(user.uid);
    let updatedLikes: string[];

    if (isLiked) {
      updatedLikes = milestone.likes.filter(id => id !== user.uid);
    } else {
      updatedLikes = [...milestone.likes, user.uid];
    }

    // Optimistic Update UI
    setMilestones(prev => 
      prev.map(m => m.id === milestone.id ? { ...m, likes: updatedLikes } : m)
    );

    try {
      await updateMilestoneLikesInDB(milestone.id, updatedLikes);
    } catch (err) {
      console.error(err);
    }
  };

  // Add Comment Action
  const handleAddComment = async (milestoneId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const text = commentInputs[milestoneId] || "";
    if (!text.trim()) return;

    const originalMilestone = milestones.find(m => m.id === milestoneId);
    if (!originalMilestone) return;

    const newComment: MilestoneComment = {
      id: "comment_" + Date.now(),
      userId: user.uid,
      userName: user.displayName || "Cher Elève",
      userPhoto: user.photoURL || "",
      text: text.trim(),
      createdAt: new Date().toISOString()
    };

    const updatedComments = [...originalMilestone.comments, newComment];

    // Optimistic Update list
    setMilestones(prev => 
      prev.map(m => m.id === milestoneId ? { ...m, comments: updatedComments } : m)
    );

    // Clear comment input
    setCommentInputs(prev => ({ ...prev, [milestoneId]: "" }));

    // Keep expanded open
    setExpandedComments(prev => ({ ...prev, [milestoneId]: true }));

    try {
      await updateMilestoneCommentsInDB(milestoneId, updatedComments);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteMilestone = async (milestoneId: string) => {
    if (!user) return;
    if (!window.confirm("Voulez-vous vraiment supprimer cette publication ?")) return;

    // Optimistic delete
    setMilestones(prev => prev.filter(m => m.id !== milestoneId));

    try {
      await deleteMilestoneInDB(milestoneId);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartEdit = (m: Milestone) => {
    setEditingMilestoneId(m.id);
    setEditTitle(m.title);
    setEditDesc(m.description);
    setEditCategory(m.category);
    setEditBadge(m.badge);
  };

  const handleSaveEdit = async (milestoneId: string) => {
    if (!editTitle.trim() || !editDesc.trim()) return;

    // Optimistic Save
    setMilestones(prev => 
      prev.map(m => m.id === milestoneId ? { ...m, title: editTitle, description: editDesc, category: editCategory, badge: editBadge } : m)
    );
    setEditingMilestoneId(null);

    try {
      await editMilestoneInDB(milestoneId, editTitle, editDesc, editCategory, editBadge);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComments = (id: string) => {
    setExpandedComments(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Helper selectors for Category and Badge styling
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "streak":
        return { label: "Série Consécutive", bg: "bg-red-50 text-red-700 border-red-200", icon: Flame };
      case "pronunciation":
        return { label: "Prononciation Art", bg: "bg-purple-50 text-purple-700 border-purple-200", icon: Mic };
      case "course":
        return { label: "Certificat Tiers", bg: "bg-amber-50 text-amber-700 border-amber-200", icon: Award };
      case "vocabulary":
        return { label: "Matière Vocabulaire", bg: "bg-blue-50 text-blue-700 border-blue-200", icon: BookOpen };
      default:
        return { label: "Réussite Académique", bg: "bg-slate-50 text-slate-700 border-slate-200", icon: Sparkles };
    }
  };

  // Render Premium seal badge overlay SVG of royal seal
  const renderBadgeIcon = (badgeName: string) => {
    switch (badgeName) {
      case "crest":
        return (
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/30 p-2.5 flex items-center justify-center text-brand-gold relative" title="Royal Crest Seal">
            <Shield className="w-full h-full stroke-[1.5]" />
            <span className="absolute text-[8px] font-display font-bold italic leading-none top-4">C</span>
          </div>
        );
      case "laurel":
        return (
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/30 p-2.5 flex items-center justify-center text-brand-gold" title="Academic Laurel Seal">
            <Award className="w-full h-full stroke-[1.5]" />
          </div>
        );
      case "torch":
        return (
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/30 p-2.5 flex items-center justify-center text-brand-gold" title="Academic Illuminative Torch">
            <Flame className="w-full h-full stroke-[1.5]" />
          </div>
        );
      case "compass":
        return (
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/30 p-2.5 flex items-center justify-center text-brand-gold" title="Parisian Guild Compass Seal">
            <Compass className="w-full h-full stroke-[1.5]" />
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/30 p-2.5 flex items-center justify-center text-brand-gold animate-pulse">
            <Sparkles className="w-full h-full stroke-[1.5]" />
          </div>
        );
    }
  };

  return (
    <div className="space-y-10" id="community-wall-root">
      
      {/* Editorial Decorative Title Card */}
      <div className="bg-brand-blue text-brand-ivory rounded-3xl p-8 sm:p-10 relative overflow-hidden border border-brand-blue/30 shadow-md">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none w-56 h-56 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full text-brand-gold fill-none stroke-current stroke-[1.5]" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="50" cy="50" r="45" strokeDasharray="3 3" className="opacity-60" />
            <path d="M50,15 L78,25 L70,68 C64,80 50,85 50,85 C50,85 36,80 30,68 L22,25 Z" />
            <path d="M50,22 L50,78 M28,50 L72,50" className="opacity-40" />
          </svg>
        </div>

        <div className="space-y-4 max-w-2xl z-10 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-gold/20 text-brand-gold border border-brand-gold/30 text-[10px] font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" /> LE SALON DES MILIEUX ET PROGRÈS
          </div>
          
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-brand-ivory italic leading-none">
            The Community Wall
          </h1>
          <p className="text-brand-slate font-sans text-sm leading-relaxed font-light">
            Welcome to the academic circle's public salon. Post your milestone records, share bilingual insights, and interact with colleagues' daily progress streams. 
            All reports sync instantaneously with our secure centralized academic register.
          </p>
        </div>
      </div>

      {/* Main split grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Create Milestone Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-slate shadow-sm space-y-6">
            <div>
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                PROCLAIM RECLAMATION
              </span>
              <h3 className="font-display text-xl font-bold text-brand-blue italic">
                Share Your Milestone
              </h3>
              <p className="text-xs text-gray-400">
                Seal your achievements with a high-end French prestige stamp.
              </p>
            </div>

            {/* Verification Warning if Signed Out */}
            {!user ? (
              <div className="p-4 bg-brand-slate/40 border border-brand-slate rounded-2xl text-center space-y-3">
                <AlertCircle className="w-8 h-8 text-brand-gold mx-auto" />
                <h4 className="font-display font-bold text-xs text-brand-blue">Authentication Required</h4>
                <p className="text-[11px] text-gray-500 leading-normal">
                  You must be a registered member with a signed-in Google Student account to publish or interact on the interactive community wall.
                </p>
                {onSetView && (
                  <button
                    onClick={() => onSetView("pricing")}
                    className="py-1.5 px-4 bg-brand-blue text-brand-ivory hover:bg-brand-gold rounded-lg font-mono text-[9px] uppercase font-bold tracking-widest block w-full transition-all cursor-pointer"
                  >
                    Enroll / Sign In Tiers
                  </button>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmitMilestone} className="space-y-4">
                {errorMsg && (
                  <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 text-xs font-mono rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> {errorMsg}
                  </div>
                )}

                {/* Pre-made template suggestions */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                    🎓 Academic Presets Selector
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESET_TEMPLATES.map((tmpl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => selectPreset(idx)}
                        className={`p-2.5 text-left rounded-xl border transition-all cursor-pointer text-xs flex flex-col justify-between ${
                          selectedPreset === idx
                            ? "bg-brand-blue text-brand-ivory border-brand-blue"
                            : "bg-brand-slate/20 hover:bg-white border-brand-slate text-brand-blue"
                        }`}
                      >
                        <span className="font-display font-bold text-[10px] leading-tight truncate w-full">
                          {tmpl.title}
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono mt-1 uppercase text-right w-full block">
                          Select →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actual metrics generation */}
                <button
                  type="button"
                  onClick={handleLoadActualStats}
                  className="w-full py-2 bg-brand-slate/60 hover:bg-brand-slate text-brand-blue font-mono text-[9px] uppercase font-bold tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-brand-slate"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brand-gold fill-brand-gold/15" /> Use My Actual Portal Metrics
                </button>

                <div className="border-t border-brand-slate my-4" />

                {/* Input fields */}
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                    Milestone Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Just read my first prose book!"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      setSelectedPreset(null);
                    }}
                    className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans focus:bg-white transition-all text-brand-blue"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                      Milestone Description
                    </label>
                    <button
                      type="button"
                      onClick={handleFrenchTranslateAssist}
                      className="text-[9px] font-mono text-brand-gold hover:text-brand-blue cursor-pointer underline font-bold"
                    >
                      French Post Assist 🇫🇷
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type details in English or French. Hit translation assist for classical phrasing advice."
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      setSelectedPreset(null);
                    }}
                    className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans focus:bg-white transition-all text-brand-blue resize-none"
                  />
                </div>

                {/* Categorization & Badge seal */}
                <div className="grid grid-cols-2 gap-3 pb-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                      Syllabus Concept
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold focus:bg-white transition-all text-brand-blue font-sans cursor-pointer"
                    >
                      <option value="vocabulary">Vocabulaire</option>
                      <option value="streak">Série / Streaks</option>
                      <option value="course">Cours / Tiers</option>
                      <option value="pronunciation">Prononciation</option>
                      <option value="other">Autre Sujet</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider block">
                      Prestige Seal Icon
                    </label>
                    <select
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                      className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold focus:bg-white transition-all text-brand-blue font-sans cursor-pointer"
                    >
                      <option value="crest">Royal Crest</option>
                      <option value="laurel">Laurel Wreath</option>
                      <option value="torch">Enlightened Torch</option>
                      <option value="compass">Guild Compass</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isPublishing}
                  className="w-full py-2.5 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-xs font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 shadow-md"
                >
                  {isPublishing ? "TRANSMITTING..." : "PUBLISH MILESTONE"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Public Milestone Feed */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center border-b border-brand-slate pb-3">
            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">
                CENTRAL LIVE REGISTER
              </p>
              <h2 className="font-display text-xl font-bold text-brand-blue italic">
                Active Student Milestones
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] font-mono text-green-600 font-bold uppercase tracking-wider">
                LIVE INTERACTION
              </span>
            </div>
          </div>

          {/* Loading state */}
          {loading ? (
            <div className="p-12 text-center space-y-3 bg-white rounded-3xl border border-brand-slate">
              <div className="w-10 h-10 border-2 border-brand-gold border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-mono text-gray-400 font-bold uppercase">Synthesizing live logs...</p>
            </div>
          ) : !user ? (
            <div className="bg-white p-8 rounded-3xl border border-brand-slate shadow-sm text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-brand-slate/50 flex items-center justify-center mx-auto text-brand-gold">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-blue italic">Secure Workspace Shield</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                The Community Wall features live interaction containing real student display profiles. For security and anti-exploitation protocols, please authenticate to view the logs.
              </p>
              <button
                onClick={() => onSetView && onSetView("pricing")}
                className="py-2.5 px-6 bg-brand-blue hover:bg-brand-gold text-white rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer border border-brand-blue"
              >
                Sign In with Google Account
              </button>
            </div>
          ) : milestones.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-brand-slate text-center space-y-4 shadow-sm">
              <Award className="w-12 h-12 text-brand-gold/35 mx-auto" />
              <div>
                <h4 className="font-display font-medium text-brand-blue italic text-lg">Le Cercle is Silent</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed mt-1">
                  Be the very first elite academic in Vidhi Patel's student catalog to publish your progress profile milestone to the world!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <AnimatePresence>
                {milestones.map((milestone) => {
                  const isOwner = milestone.userId === user?.uid;
                  const isEditing = editingMilestoneId === milestone.id;
                  const isCurrentLiked = milestone.likes.includes(user?.uid || "");
                  const catTheme = getCategoryTheme(milestone.category);
                  const IconComponent = catTheme.icon;

                  return (
                    <motion.div
                      key={milestone.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-white rounded-3xl border border-brand-slate shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow relative"
                    >
                      {/* Premium Badge seal absolutely placed at the top right header */}
                      <div className="absolute top-4 right-4 pointer-events-none hidden sm:block">
                        {renderBadgeIcon(milestone.badge)}
                      </div>

                      {/* Header block with student identity and timestamp */}
                      <div className="p-5 border-b border-brand-slate/40 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {milestone.userPhoto ? (
                            <img
                              src={milestone.userPhoto}
                              alt="avatar"
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-full border border-brand-blue/10 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-ivory flex items-center justify-center font-display font-bold text-sm shrink-0">
                              {milestone.userName.substring(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <h4 className="text-xs font-bold font-sans text-brand-blue leading-tight">
                              {milestone.userName}
                            </h4>
                            <span className="text-[9px] font-mono text-gray-400 block mt-0.5 uppercase">
                              {new Date(milestone.createdAt).toLocaleString(undefined, {
                                dateStyle: "short",
                                timeStyle: "short"
                              })}
                            </span>
                          </div>
                        </div>

                        {/* Top controls: Category badge or Owner Controls */}
                        <div className="flex items-center gap-2 pr-0 sm:pr-12 md:pr-14">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[9px] font-mono uppercase font-bold border ${catTheme.bg}`}>
                            <IconComponent className="w-3 h-3" />
                            {catTheme.label}
                          </span>

                          {isOwner && (
                            <div className="flex items-center gap-1 border-l border-brand-slate/50 pl-2">
                              {!isEditing && (
                                <button
                                  onClick={() => handleStartEdit(milestone)}
                                  className="p-1 text-gray-400 hover:text-brand-blue rounded transition-colors cursor-pointer"
                                  title="Edit Post"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteMilestone(milestone.id)}
                                className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors cursor-pointer"
                                title="Delete Post"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Editing View */}
                      {isEditing ? (
                        <div className="p-5 bg-brand-slate/20 space-y-3.5">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-brand-blue uppercase font-bold block">Edit Title</label>
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="w-full text-xs p-2 bg-white border border-brand-slate rounded-lg outline-none focus:border-brand-gold text-brand-blue"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-brand-blue uppercase font-bold block">Edit Description</label>
                            <textarea
                              rows={3}
                              value={editDesc}
                              onChange={(e) => setEditDesc(e.target.value)}
                              className="w-full text-xs p-2 bg-white border border-brand-slate rounded-lg outline-none focus:border-brand-gold text-brand-blue resize-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-brand-blue uppercase font-bold block">Edit Concept</label>
                              <select
                                value={editCategory}
                                onChange={(e) => setEditCategory(e.target.value)}
                                className="w-full text-xs p-2 bg-white border border-brand-slate rounded-lg text-brand-blue"
                              >
                                <option value="vocabulary">Vocabulaire</option>
                                <option value="streak">Série / Streaks</option>
                                <option value="course">Cours / Tiers</option>
                                <option value="pronunciation">Prononciation</option>
                                <option value="other">Autre Sujet</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-brand-blue uppercase font-bold block">Edit Seal</label>
                              <select
                                value={editBadge}
                                onChange={(e) => setEditBadge(e.target.value)}
                                className="w-full text-xs p-2 bg-white border border-brand-slate rounded-lg text-brand-blue"
                              >
                                <option value="crest">Royal Crest</option>
                                <option value="laurel">Laurel Wreath</option>
                                <option value="torch">Enlightened Torch</option>
                                <option value="compass">Guild Compass</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex gap-2 justify-end pt-1">
                            <button
                              onClick={() => setEditingMilestoneId(null)}
                              className="px-3 py-1.5 bg-gray-200 text-gray-700 font-mono text-[9px] uppercase font-bold rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveEdit(milestone.id)}
                              className="px-4 py-1.5 bg-brand-blue hover:bg-brand-gold text-white font-mono text-[9px] uppercase font-bold rounded-lg transition-colors cursor-pointer"
                            >
                              Save modifications
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Standard View Content */
                        <div className="p-5 sm:p-6 space-y-4">
                          <div className="space-y-1.5">
                            <h3 className="font-display text-lg font-bold text-brand-blue leading-snug">
                              {milestone.title}
                            </h3>
                            <p className="text-xs text-gray-600 font-sans leading-relaxed whitespace-pre-wrap">
                              {milestone.description}
                            </p>
                          </div>

                          {/* Footer Actions Row */}
                          <div className="flex items-center gap-4 border-t border-brand-slate/40 pt-4 text-xs font-mono">
                            <button
                              onClick={() => handleToggleLike(milestone)}
                              className={`flex items-center gap-1.5 cursor-pointer leading-none px-2.5 py-1.5 rounded-lg border transition-all ${
                                isCurrentLiked 
                                  ? "bg-red-50 text-red-600 border-red-200 font-bold" 
                                  : "bg-brand-slate/20 text-gray-400 hover:text-red-500 border-brand-slate"
                              }`}
                            >
                              <Heart className={`w-3.5 h-3.5 ${isCurrentLiked ? "fill-red-500" : ""}`} />
                              <span>{milestone.likes.length} • Encourager</span>
                            </button>

                            <button
                              onClick={() => toggleComments(milestone.id)}
                              className={`flex items-center gap-1.5 cursor-pointer leading-none px-2.5 py-1.5 rounded-lg border transition-all ${
                                expandedComments[milestone.id] 
                                  ? "bg-brand-blue text-brand-ivory border-brand-blue" 
                                  : "bg-brand-slate/20 text-gray-500 hover:text-brand-blue border-brand-slate"
                              }`}
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>{milestone.comments.length} • Commentaires</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Comments Drawer Expansion Section */}
                      <AnimatePresence>
                        {expandedComments[milestone.id] && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden bg-brand-slate/20 border-t border-brand-slate"
                          >
                            <div className="p-5 space-y-4">
                              <h5 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">
                                Scholar Debates Thread ({milestone.comments.length})
                              </h5>

                              {/* Comments thread list */}
                              {milestone.comments.length === 0 ? (
                                <p className="text-[10px] text-gray-400 italic">No academic feedback recorded yet. Write the first response!</p>
                              ) : (
                                <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-thin pr-1">
                                  {milestone.comments.map((comment) => (
                                    <div key={comment.id} className="bg-white/80 border border-brand-slate p-3 rounded-2xl space-y-1 text-xs">
                                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-400">
                                        <div className="flex items-center gap-1.5">
                                          {comment.userPhoto && (
                                            <img
                                              src={comment.userPhoto}
                                              alt="avatar"
                                              referrerPolicy="no-referrer"
                                              className="w-4 h-4 rounded-full border border-gray-100"
                                            />
                                          )}
                                          <span className="font-bold text-brand-blue">{comment.userName}</span>
                                        </div>
                                        <span>
                                          {new Date(comment.createdAt).toLocaleDateString(undefined, {
                                            month: "short",
                                            day: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit"
                                          })}
                                        </span>
                                      </div>
                                      <p className="text-gray-600 font-sans font-normal leading-relaxed">{comment.text}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Form to append a comment */}
                              <form onSubmit={(e) => handleAddComment(milestone.id, e)} className="flex gap-2">
                                <input
                                  type="text"
                                  placeholder="Write a supportive comment of encouragement..."
                                  value={commentInputs[milestone.id] || ""}
                                  onChange={(e) => setCommentInputs(prev => ({ ...prev, [milestone.id]: e.target.value }))}
                                  className="flex-1 text-xs p-2.5 bg-white border border-brand-slate rounded-xl outline-none focus:border-brand-gold text-brand-blue"
                                />
                                <button
                                  type="submit"
                                  className="px-4 bg-brand-blue hover:bg-brand-gold text-white rounded-xl transition-all flex items-center justify-center cursor-pointer"
                                  title="Post comment"
                                >
                                  <Send className="w-3.5 h-3.5" />
                                </button>
                              </form>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
