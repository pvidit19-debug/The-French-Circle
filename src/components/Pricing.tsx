import React, { useState } from "react";
import { 
  Sparkles, CreditCard, Lock, CheckCircle2, GraduationCap, 
  Volume2, BookOpen, Clock, ArrowRight, HelpCircle, Award, Compass, Search, Tag, DollarSign, RefreshCw, Eye
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { enrollInCourse } from "../lib/firebase";
import { COURSES_DATA, CourseDetail } from "../data/coursesData";

interface PricingProps {
  progress: any;
  user: any;
  onEnrollSuccess: (courseId: string) => void;
}

export default function Pricing({ progress, user, onEnrollSuccess }: PricingProps) {
  const [selectedPlan, setSelectedPlan] = useState<CourseDetail | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "free" | "paid">("all");
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [selectedTutorFilter, setSelectedTutorFilter] = useState("all");
  const [selectedVideoCourse, setSelectedVideoCourse] = useState<CourseDetail | null>(null);

  // Dynamic status/error loggers
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Placement advisor state
  const [quizAnswers, setQuizAnswers] = useState({
    experience: "",
    goal: "",
    hours: "",
  });
  const [quizRecommendation, setQuizRecommendation] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Tutor Voice player feedback state
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  // Dual Currency & Checkout Billing State
  const [currency, setCurrency] = useState<"CAD" | "INR">("CAD");
  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "4000 1234 5678 9010",
    cardExpiry: "12/28",
    cardCvc: "385",
    phone: "",
    email: "",
    country: "Canada",
    cadProvince: "ON", // Ontario default
    inrState: "Maharashtra", // Maharashtra default
    panNumber: "",
    upiID: "vidhi@okhdfcbank",
    agreeToTerms: true,
  });

  const [paymentMethod, setPaymentMethod] = useState<"card" | "interac" | "upi">("card");
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [couponDiscountPercent, setCouponDiscountPercent] = useState(0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Filter courses based on user preferences
  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesTab = activeTab === "all" || course.type === activeTab;
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tutor.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesLevel = true;
    if (levelFilter !== "all") {
      matchesLevel = course.level.toLowerCase().includes(levelFilter.toLowerCase());
    }

    let matchesTutor = true;
    if (selectedTutorFilter !== "all") {
      matchesTutor = course.tutor.name === selectedTutorFilter;
    }

    return matchesTab && matchesSearch && matchesLevel && matchesTutor;
  });

  // Unique lists for selectors
  const tutors = ["all", ...Array.from(new Set(COURSES_DATA.map((c) => c.tutor.name)))];
  const levels = ["all", "Beginner", "Intermediate", "Advanced", "Master"];

  // Play synthesized voice greeting
  const handlePlayTutorVoice = (courseId: string, text: string) => {
    if (playingVoiceId === courseId) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingVoiceId(null);
      return;
    }

    setPlayingVoiceId(courseId);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = 0.88; // Sophisticated slow speed
      utterance.onend = () => setPlayingVoiceId(null);
      utterance.onerror = () => setPlayingVoiceId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setPlayingVoiceId(null), 1500);
    }
  };

  const handleOpenCheckout = (course: CourseDetail) => {
    setSelectedPlan(course);
    setFormData({
      cardName: user ? user.displayName : "",
      cardNumber: "4000 1234 5678 9010",
      cardExpiry: "12/28",
      cardCvc: "385",
      phone: "",
      email: user ? user.email : "",
      country: currency === "CAD" ? "Canada" : "India",
      cadProvince: "ON",
      inrState: "Maharashtra",
      panNumber: "",
      upiID: "vip@okicici",
      agreeToTerms: true,
    });
    setCouponCode("");
    setIsCouponApplied(false);
    setCouponDiscountPercent(0);
    setPaymentMethod("card");
    setIsSuccess(false);
    setIsFormOpen(true);
  };

  const handleApplyCoupon = (e: React.MouseEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase().trim() === "VIDHIPATEL") {
      setIsCouponApplied(true);
      setCouponDiscountPercent(15); // Enjoy 15% discount
    } else if (couponCode.toUpperCase().trim() === "PARIS") {
      setIsCouponApplied(true);
      setCouponDiscountPercent(10); // 10% discount
    } else {
      alert("Invalid Promo Coupon Code. Try 'VIDHIPATEL' to unlock a 15% VIP discount!");
    }
  };

  const calculateDetailedTuition = () => {
    if (!selectedPlan) return { subtotal: 0, discount: 0, taxRate: 0, taxAmount: 0, total: 0 };

    const basePrice = currency === "CAD" ? selectedPlan.priceCAD : selectedPlan.priceINR;
    
    // Apply Coupon Code
    const discountAmount = (basePrice * couponDiscountPercent) / 100;
    const priceAfterDiscount = basePrice - discountAmount;

    // Calculate Regional Taxes
    let taxRate = 0; // percentage
    if (currency === "CAD") {
      const provinceTaxes: Record<string, number> = {
        ON: 13, // 13% HST Ontario
        QC: 14.975, // GST+QST Quebec
        BC: 12, // GST+PST general
        AB: 5, // GST only
        NS: 15, // HST Nova Scotia
      };
      taxRate = provinceTaxes[formData.cadProvince] || 13;
    } else {
      const stateTaxes: Record<string, number> = {
        Maharashtra: 18, // 18% general GST
        Delhi: 18,
        Karnataka: 18,
        Gujarat: 18,
        TamilNadu: 18,
      };
      taxRate = stateTaxes[formData.inrState] || 18;
    }

    const taxAmount = (priceAfterDiscount * taxRate) / 100;
    const finalTotal = priceAfterDiscount + taxAmount;

    return {
      subtotal: basePrice,
      discount: discountAmount,
      taxRate,
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      total: parseFloat(finalTotal.toFixed(2)),
    };
  };

  const handleFreeEnroll = async (course: CourseDetail) => {
    setStatusMessage(`Enrolling you in ${course.title}...`);
    
    setTimeout(async () => {
      try {
        if (user) {
          // Sync directly to cloud Firestore database
          await enrollInCourse(user.uid, course.id, course.title);
        } else {
          // Sync to guest state
          const enrolledLocalStr = localStorage.getItem("enrolled_courses") || "";
          if (!enrolledLocalStr.includes(course.id)) {
            localStorage.setItem("enrolled_courses", enrolledLocalStr + "," + course.id);
          }
        }
        
        onEnrollSuccess(course.id);
        setStatusMessage(`Félicitations! "${course.title}" is now unlocked in your Roadmap rooms. +50 XP academic points awarded!`);
        
        // Auto clear message
        setTimeout(() => setStatusMessage(null), 5000);
      } catch (err) {
        console.error("Free enrollment database error: ", err);
        setStatusMessage("Error synchronizing academic records. Please try again.");
      }
    }, 1200);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setIsProcessing(true);
    
    // Simulate premium transaction routing delay
    setTimeout(async () => {
      try {
        if (user) {
          // Write to Firestore secure database
          await enrollInCourse(user.uid, selectedPlan.id, selectedPlan.title);
        } else {
          // Fallback to local storage for guest
          const enrolledLocalStr = localStorage.getItem("enrolled_courses") || "";
          if (!enrolledLocalStr.includes(selectedPlan.id)) {
            localStorage.setItem("enrolled_courses", enrolledLocalStr + "," + selectedPlan.id);
          }
        }
        
        // Notify parent to append progress and metrics
        onEnrollSuccess(selectedPlan.id);
        
        setIsSuccess(true);
        setIsProcessing(false);
      } catch (err) {
        console.error("Payment enrollment error:", err);
        setIsProcessing(false);
        alert("Transaction declined. Please check details or select Interac / UPI mocks.");
      }
    }, 2000);
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuizSubmitted(true);
    
    const { experience, goal } = quizAnswers;
    if (experience === "none" || experience === "A1") {
      setQuizRecommendation("course_amorce");
    } else if (experience === "A2" || goal === "conversation") {
      setQuizRecommendation("course_conversations");
    } else {
      setQuizRecommendation("course_elite_cercle");
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({ experience: "", goal: "", hours: "" });
    setQuizRecommendation(null);
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-12" id="pricing-workspace">
      
      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/15 border border-brand-gold/30 text-brand-gold rounded text-[10px] font-mono tracking-widest uppercase font-bold">
          <GraduationCap className="w-3.5 h-3.5" /> L'Elite Catalogue des Cours
        </div>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-brand-blue italic">
          Enroll in Our Académie Programs
        </h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto" />
        <p className="text-sm font-sans text-gray-500 leading-relaxed max-w-2xl mx-auto">
          We have expanded our programs catalog to support **25+ structured courses** matching every level. Search and filter through free lessons or enroll in premium certifications in **CAD ($) / INR (₹)** currencies.
        </p>
      </div>

      {/* Dynamic Status Banner */}
      {statusMessage && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-brand-blue text-brand-ivory text-xs border border-brand-gold rounded-xl flex items-center justify-between shadow-md"
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-ping shrink-0" />
            <span className="font-mono">{statusMessage}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-[10px] font-mono text-brand-gold font-bold uppercase ml-4">
            Hide
          </button>
        </motion.div>
      )}

      {/* Modern Search & Course filter bar */}
      <div className="bg-white p-6 rounded-2xl border border-brand-slate shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row items-center gap-4 justify-between">
          
          {/* Quick Tab filtering */}
          <div className="flex flex-wrap gap-1 bg-brand-slate/40 p-1 rounded-xl border border-brand-slate">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-brand-blue text-brand-ivory"
                  : "text-brand-blue/70 hover:text-brand-blue"
              }`}
            >
              All Program Tiers ({COURSES_DATA.length})
            </button>
            <button
              onClick={() => setActiveTab("free")}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                activeTab === "free"
                  ? "bg-brand-blue text-brand-ivory"
                  : "text-brand-blue/70 hover:text-brand-blue"
              }`}
            >
              Free Programs ({COURSES_DATA.filter(c => c.type === "free").length})
            </button>
            <button
              onClick={() => setActiveTab("paid")}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                activeTab === "paid"
                  ? "bg-brand-blue text-brand-ivory"
                  : "text-brand-blue/70 hover:text-brand-blue"
              }`}
            >
              Premium Programs ({COURSES_DATA.filter(c => c.type === "paid").length})
            </button>
          </div>

          {/* Text query input */}
          <div className="relative w-full lg:max-w-xs">
            <input
              type="text"
              placeholder="Search course title, tutor, keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-4 py-2 bg-brand-slate/30 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </div>

        </div>

        {/* Detailed Select Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-brand-slate/50">
          <div>
            <label className="block text-[9px] font-mono text-gray-400 uppercase tracking-wider mb-1 font-bold">
              Filter by Difficulty Level
            </label>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="w-full text-xs p-2 bg-brand-slate/40 border border-brand-slate rounded outline-none font-sans"
            >
              {levels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "all" ? "All Skill Levels" : `${lvl} Target`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[9px] font-mono text-gray-400 uppercase tracking-wider mb-1 font-bold">
              Filter by Distinguished Tutor
            </label>
            <select
              value={selectedTutorFilter}
              onChange={(e) => setSelectedTutorFilter(e.target.value)}
              className="w-full text-xs p-2 bg-brand-slate/40 border border-brand-slate rounded outline-none font-sans"
            >
              {tutors.map((tut) => (
                <option key={tut} value={tut}>
                  {tut === "all" ? "All Academy Tutors" : `Professor: ${tut}`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of highly detailed program packages */}
      <h3 className="font-display text-lg font-bold text-brand-blue uppercase tracking-wider text-left border-b border-brand-slate pb-2">
        Programs catalog ({filteredCourses.length} matches)
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredCourses.map((course) => {
          const isEnrolled = progress.completedModuleIds.includes(course.id) || 
                             (localStorage.getItem("enrolled_courses")?.includes(course.id));
          const isExpanded = expandedCourseId === course.id;

          return (
            <motion.div
              layout
              key={course.id}
              className={`bg-white rounded-3xl border border-brand-slate overflow-hidden flex flex-col justify-between transition-all relative hover:shadow-md ${
                course.type === "paid" && course.id === "course_conversations"
                  ? "border-brand-gold outline outline-1 outline-brand-gold"
                  : "hover:border-brand-blue/30"
              }`}
            >
              
              {/* Cover Unsplash architectural elements */}
              <div className="h-44 w-full relative overflow-hidden bg-brand-charcoal">
                <img 
                  src={course.imageUrl} 
                  alt={course.title} 
                  className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                
                {course.badge && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 bg-brand-gold text-brand-ivory text-[8px] font-mono uppercase tracking-widest font-bold rounded-full shadow">
                    {course.badge}
                  </span>
                )}

                {/* Overlaid minimal tag */}
                <span className={`absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider bg-white font-semibold text-brand-blue`}>
                  {course.type === "free" ? "Free Audit" : "Premium Tier"}
                </span>

                {/* Overlaid Title */}
                <div className="absolute bottom-3 left-4 right-4 text-white space-y-0.5">
                  <p className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-semibold">{course.level}</p>
                  <h4 className="font-display text-lg font-bold italic pr-12">{course.title}</h4>
                </div>
              </div>

              {/* Course body content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                
                <div className="space-y-3">
                  <p className="text-[11px] font-sans text-gray-400 italic font-light">{course.subtitle}</p>
                  <p className="text-xs text-gray-600 font-sans leading-relaxed">{course.desc}</p>
                  
                  {/* Tutor box */}
                  <div className="bg-brand-slate/40 p-3 rounded-xl border border-brand-slate/80 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-brand-blue text-brand-ivory text-[10px] font-bold border border-brand-gold flex items-center justify-center shrink-0">
                        {course.tutor.avatarInitials}
                      </div>
                      <div className="leading-tight">
                        <p className="text-xs font-bold text-brand-blue">{course.tutor.name}</p>
                        <p className="text-[8px] font-mono text-brand-gold uppercase">{course.tutor.title}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handlePlayTutorVoice(course.id, course.tutor.voiceText)}
                      className={`px-2 py-1 rounded text-[9px] font-mono tracking-wide uppercase font-bold transition-all ${
                        playingVoiceId === course.id
                          ? "bg-brand-gold text-white"
                          : "bg-brand-blue/10 text-brand-blue hover:bg-brand-blue hover:text-white"
                      }`}
                    >
                      {playingVoiceId === course.id ? "Speaking..." : "Voice Greeting"}
                    </button>
                  </div>

                  {/* Course stats pill rows */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-[9px] font-mono text-gray-500 rounded flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-gold" /> {course.duration}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-[9px] font-mono text-gray-500 rounded flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-brand-gold" /> {course.lessonsCount} lessons
                    </span>
                    {course.videoUrl && (
                      <button
                        onClick={() => setSelectedVideoCourse(course)}
                        className="px-2 py-0.5 bg-red-50 border border-red-200 text-[9px] font-mono text-red-600 rounded flex items-center gap-1 font-bold hover:bg-red-100 transition-all cursor-pointer"
                      >
                        <Eye className="w-3 h-3 animate-pulse" /> Play Overview Video
                      </button>
                    )}
                  </div>

                  {/* Syllabus button toggler */}
                  <div className="pt-2">
                    <button
                      onClick={() => setExpandedCourseId(isExpanded ? null : course.id)}
                      className="text-[10px] font-mono text-brand-blue hover:text-brand-gold flex items-center gap-1 font-bold outline-none"
                    >
                      <span>{isExpanded ? "▼ Hide Syllabus milestones" : "▶ View Syllabus milestones"}</span>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-brand-slate/20 rounded-xl border border-brand-slate p-3 mt-2 space-y-2.5 text-[11px]"
                        >
                          {course.syllabus.map((s, sIdx) => (
                            <div key={sIdx} className="border-l-2 border-brand-gold/60 pl-2">
                              <p className="font-mono text-brand-gold font-bold uppercase text-[8px]">{s.week}</p>
                              <p className="font-sans font-bold text-brand-blue leading-none py-0.5">{s.topic}</p>
                              <p className="text-gray-500 font-sans leading-tight mt-0.5">{s.detail}</p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Footer price & purchase block */}
                <div className="pt-4 border-t border-brand-slate/40 flex items-center justify-between mt-2">
                  <div>
                    <p className="text-[8px] font-mono text-gray-400 uppercase">Enrollment Tuition</p>
                    <p className="text-lg font-display font-light text-brand-blue leading-tight">
                      {course.type === "free" ? (
                        <span className="text-emerald-600 font-bold font-mono text-sm">FREE AUDIT</span>
                      ) : (
                        <span>
                          ${course.priceCAD} CAD <span className="text-[10px] text-gray-400 font-sans block">or ₹{course.priceINR} INR</span>
                        </span>
                      )}
                    </p>
                  </div>

                  <div>
                    {isEnrolled ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-lg text-[10px] font-mono uppercase font-bold">
                        ✓ Enrolled
                      </span>
                    ) : course.type === "free" ? (
                      <button
                        onClick={() => handleFreeEnroll(course)}
                        className="px-4 py-2 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-[10px] uppercase font-bold rounded-lg transition-all cursor-pointer shadow"
                      >
                        Enroll Free
                      </button>
                    ) : (
                      <button
                        onClick={() => handleOpenCheckout(course)}
                        className="px-4 py-2 bg-brand-gold hover:bg-brand-blue text-brand-ivory font-mono text-[10px] uppercase font-bold rounded-lg transition-all cursor-pointer shadow"
                      >
                        Buy Course
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-brand-slate text-gray-400">
          <RefreshCw className="w-8 h-8 text-brand-gold animate-spin mx-auto mb-2" />
          <p className="font-mono text-xs uppercase tracking-wider">No matching classes found</p>
          <button 
            onClick={() => { setSearchQuery(""); setLevelFilter("all"); setSelectedTutorFilter("all"); }}
            className="text-[10px] font-mono text-brand-blue font-bold tracking-wide underline mt-1 block mx-auto uppercase"
          >
            Clear current filters
          </button>
        </div>
      )}

      {/* Dynamic YouTube Video Modal Dialog */}
      <AnimatePresence>
        {selectedVideoCourse && (
          <div className="fixed inset-0 z-50 bg-brand-charcoal/80 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-brand-slate"
            >
              <div className="bg-brand-blue px-6 py-4 text-brand-ivory flex justify-between items-center">
                <div>
                  <span className="text-[8px] font-mono text-brand-gold uppercase tracking-widest font-bold">EDUCATIONAL STREAM OVERVIEW</span>
                  <p className="font-display text-base font-bold italic text-white leading-none mt-1">{selectedVideoCourse.title}</p>
                </div>
                <button
                  onClick={() => setSelectedVideoCourse(null)}
                  className="px-3 py-1 bg-brand-charcoal/50 hover:bg-red-500 rounded text-xs font-mono font-bold text-white transition-all"
                >
                  ✕ Close
                </button>
              </div>

              {/* YouTube video streaming area */}
              <div className="aspect-video bg-black w-full relative">
                {selectedVideoCourse.videoUrl ? (
                  <iframe 
                    src={selectedVideoCourse.videoUrl} 
                    title={selectedVideoCourse.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 text-xs font-mono">
                    <p>No external archive stream available</p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-brand-slate/30 text-xs font-sans text-gray-600 leading-normal">
                Course overviews are streamed from official French vocal guidelines. Perfect for training auditory context in pre-session spaces.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Placement Adviser Section */}
      <div className="bg-brand-slate/30 p-6 sm:p-8 rounded-3xl border border-brand-slate space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-xs text-brand-gold tracking-[0.2em] uppercase font-bold">
            ACADEMIC PLACEMENT ADVISER
          </span>
          <h3 className="font-display text-2xl font-bold text-brand-blue italic">
            Not sure where to begin your transition?
          </h3>
          <p className="text-xs text-gray-500 leading-normal">
            Take our micro conversational assessment below to get a custom recommended learning tier tailored to your daily scheduling constraint and ultimate goals!
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl border border-brand-slate shadow-sm">
          {!quizSubmitted ? (
            <form onSubmit={handleQuizSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-brand-blue uppercase font-bold block">
                  1. Which sentence describes your comfort with French?
                </label>
                <select
                  required
                  value={quizAnswers.experience}
                  onChange={(e) => setQuizAnswers({ ...quizAnswers, experience: e.target.value })}
                  className="w-full text-xs p-2.5 bg-brand-slate/40 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans"
                >
                  <option value="">Choose profile experience...</option>
                  <option value="none">"I am starting from absolute scratch. Bonjour, that is all."</option>
                  <option value="A1">"I memorized basic greetings, but fast conversation scares me."</option>
                  <option value="A2">"I can write basic email letters but my native phonetics needs posture training."</option>
                  <option value="B1">"I want to debate fine art and analyze classic literature."</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-brand-blue uppercase font-bold block">
                  2. What is your ultimate goal at the Academy?
                </label>
                <select
                  required
                  value={quizAnswers.goal}
                  onChange={(e) => setQuizAnswers({ ...quizAnswers, goal: e.target.value })}
                  className="w-full text-xs p-2.5 bg-brand-slate/40 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans"
                >
                  <option value="">Select learning target...</option>
                  <option value="vocal">Achieve flawless native Parisian pacing & accents</option>
                  <option value="conversation">Have fun talking comfortable French on Paris tours</option>
                  <option value="academic">Philosophical analysis and advanced written debate</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-brand-blue uppercase font-bold block">
                  3. Daily studying time target:
                </label>
                <select
                  required
                  value={quizAnswers.hours}
                  onChange={(e) => setQuizAnswers({ ...quizAnswers, hours: e.target.value })}
                  className="w-full text-xs p-2.5 bg-brand-slate/40 border border-brand-slate rounded-lg outline-none focus:border-brand-gold font-sans"
                >
                  <option value="">Select dedication...</option>
                  <option value="10">10-15 minutes (Micro learning cards only)</option>
                  <option value="30">30 minutes (Standard active training)</option>
                  <option value="60">60+ minutes (Immersive speech & literature analysis)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full pt-3 pb-3 bg-brand-gold hover:bg-brand-blue text-brand-ivory text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
              >
                Determine Recommended Program
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <span className="w-10 h-10 rounded-full bg-brand-gold/10 inline-flex items-center justify-center text-brand-gold">
                <Award className="w-5 h-5 animate-bounce" />
              </span>
              
              <div className="space-y-1">
                <h4 className="font-display text-lg font-bold text-brand-blue">
                  Votre Parcours Conseillé (Recommended Curriculum)
                </h4>
                <p className="text-xs text-gray-500">
                  Based on your comfort parameters and conversational dedications, our adviser suggests commencing with:
                </p>
              </div>

              {/* Recommended Course detail card preview */}
              {(() => {
                const recommendedCourse = COURSES_DATA.find((c) => c.id === quizRecommendation) || COURSES_DATA[0];
                return (
                  <div className="p-4 bg-brand-slate/40 border border-brand-slate rounded-xl text-left">
                    <p className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                      RECOMMANDATION DE L'ACADÉMIE
                    </p>
                    <p className="text-sm font-display font-medium text-brand-blue mt-1">
                      {recommendedCourse.title} ({recommendedCourse.level})
                    </p>
                    <p className="text-xs text-gray-500 font-sans mt-1">
                      {recommendedCourse.desc}
                    </p>
                  </div>
                );
              })()}

              <div className="flex gap-2">
                <button
                  onClick={handleResetQuiz}
                  className="flex-1 py-2 bg-brand-slate/40 hover:bg-brand-slate text-brand-blue font-mono text-[10px] uppercase font-bold rounded-lg transition-all"
                >
                  Retake Advice
                </button>
                <button
                  onClick={() => {
                    const recommendedCourse = COURSES_DATA.find((c) => c.id === quizRecommendation) || COURSES_DATA[0];
                    const isPaid = recommendedCourse.type === "paid";
                    if (isPaid) {
                      handleOpenCheckout(recommendedCourse);
                    } else {
                      handleFreeEnroll(recommendedCourse);
                    }
                  }}
                  className="flex-[2] py-2 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-[10px] uppercase font-bold rounded-lg transition-all"
                >
                  Enroll in Recommended Arc
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Refined Checkout Dialog supporting CAD/INR selection, Promo codes and taxes dynamically */}
      <AnimatePresence>
        {isFormOpen && selectedPlan && (
          <div className="fixed inset-0 z-50 bg-brand-charcoal/80 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-brand-slate flex flex-col my-8"
            >
              
              {/* Checkout header */}
              <div className="bg-brand-blue p-6 text-brand-ivory relative shrink-0">
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="absolute top-4 right-4 text-brand-slate hover:text-white transition-all text-xs font-mono font-bold"
                >
                  ✕ Close
                </button>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                    SECURE TUITION AUTHORIZATION FORM
                  </span>
                  <h4 className="font-display text-xl font-bold italic text-white flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-brand-gold" /> Student Enroller Checkout
                  </h4>
                </div>
              </div>

              {/* Form Content / Success Screen */}
              <div className="p-6 overflow-y-auto max-h-[75vh] space-y-4">
                {!isSuccess ? (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    
                    {/* Currency Switcher Tab */}
                    <div>
                      <label className="text-[10px] font-mono text-brand-blue uppercase font-bold block mb-1">
                        Select Preferred Payment Currency
                      </label>
                      <div className="grid grid-cols-2 gap-2 bg-brand-slate/40 p-1 rounded-xl border border-brand-slate">
                        <button
                          type="button"
                          onClick={() => {
                            setCurrency("CAD");
                            setFormData(f => ({ ...f, country: "Canada" }));
                          }}
                          className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all uppercase ${
                            currency === "CAD"
                              ? "bg-brand-blue text-brand-ivory block"
                              : "text-brand-blue/70 hover:text-brand-blue"
                          }`}
                        >
                          🇨🇦 Paying in CAD
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCurrency("INR");
                            setFormData(f => ({ ...f, country: "India" }));
                          }}
                          className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all uppercase ${
                            currency === "INR"
                              ? "bg-brand-blue text-brand-ivory block"
                              : "text-brand-blue/70 hover:text-brand-blue"
                          }`}
                        >
                          🇮🇳 Paying in INR
                        </button>
                      </div>
                    </div>

                    {/* Selected package review overview */}
                    <div className="bg-brand-slate/30 p-3.5 rounded-xl border border-brand-slate/80 text-xs space-y-1">
                      <div className="flex justify-between items-center font-semibold text-brand-blue">
                        <span>Selected package:</span>
                        <span className="text-xs font-mono text-brand-gold uppercase tracking-wider">{selectedPlan.level}</span>
                      </div>
                      <p className="font-display text-sm font-bold text-gray-800 leading-none">{selectedPlan.title}</p>
                      
                      {/* Price breakdown block */}
                      <div className="border-t border-brand-slate/60 mt-2.5 pt-2 space-y-1 text-xs text-gray-500 font-sans">
                        <div className="flex justify-between">
                          <span>Base Syllabus Price:</span>
                          <span className="font-mono text-brand-blue">
                            {currency === "CAD" ? `$${selectedPlan.priceCAD}.00 CAD` : `₹${selectedPlan.priceINR}.00 INR`}
                          </span>
                        </div>

                        {isCouponApplied && (
                          <div className="flex justify-between text-emerald-600 font-bold">
                            <span>Promo discount ({couponDiscountPercent}%):</span>
                            <span className="font-mono">
                              -{currency === "CAD" ? `$${calculateDetailedTuition().discount.toFixed(2)} CAD` : `₹${calculateDetailedTuition().discount.toFixed(2)} INR`}
                            </span>
                          </div>
                        )}

                        <div className="flex justify-between mt-1 text-[11px]">
                          <span>
                            Local Taxes ({calculateDetailedTuition().taxRate}% {currency === "CAD" ? "GST/HST" : "IGST"}):
                          </span>
                          <span className="font-mono">
                            {currency === "CAD" ? `$${calculateDetailedTuition().taxAmount} CAD` : `₹${calculateDetailedTuition().taxAmount} INR`}
                          </span>
                        </div>

                        <div className="flex justify-between text-brand-blue font-bold border-t border-dashed border-brand-slate pt-2 text-sm">
                          <span>Total Payable Tuition:</span>
                          <span className="font-mono text-brand-gold text-base font-extrabold">
                            {currency === "CAD" ? `$${calculateDetailedTuition().total} CAD` : `₹${calculateDetailedTuition().total} INR`}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Promo Coupon panel */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-brand-blue uppercase font-semibold block">
                        Do you have a Corporate Promo Coupon?
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="e.g. 'VIDHIPATEL'"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 text-xs p-2 bg-brand-slate/40 outline-none border border-brand-slate rounded font-mono"
                        />
                        <button
                          type="button"
                          onClick={handleApplyCoupon}
                          className="px-4 py-2 bg-brand-slate text-brand-blue text-[10px] font-mono uppercase font-bold rounded hover:bg-brand-blue hover:text-white transition-all cursor-pointer border border-brand-slate"
                        >
                          Apply Coupon
                        </button>
                      </div>
                      {isCouponApplied && (
                        <p className="text-[10px] text-emerald-600 font-mono font-medium">✓ Coupon applied successfully! Saved {couponDiscountPercent}%!</p>
                      )}
                    </div>

                    {/* Personal Billing Info */}
                    <div className="space-y-3.5 border-t border-brand-slate/50 pt-3">
                      <p className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-wider">Student Contact Details</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">
                            Student Name *
                          </label>
                          <input
                            type="text"
                            required
                            className="w-full text-xs p-2 bg-white border border-brand-slate rounded outline-none focus:border-brand-gold"
                            value={formData.cardName}
                            onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                            placeholder="e.g. Vidhi Patel"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">
                            Student Email *
                          </label>
                          <input
                            type="email"
                            required
                            className="w-full text-xs p-2 bg-white border border-brand-slate rounded outline-none focus:border-brand-gold"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="student@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            className="w-full text-xs p-2 bg-white border border-brand-slate rounded outline-none focus:border-brand-gold"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder={currency === "CAD" ? "+1 (613) 555-0199" : "+91 98765 43210"}
                          />
                        </div>

                        {/* State/Province local logic */}
                        {currency === "CAD" ? (
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">
                              Canada Province for HST Audit *
                            </label>
                            <select
                              value={formData.cadProvince}
                              onChange={(e) => setFormData({ ...formData, cadProvince: e.target.value })}
                              className="w-full text-xs p-2 bg-white border border-brand-slate rounded outline-none"
                            >
                              <option value="ON">Ontario (13% HST)</option>
                              <option value="QC">Quebec (14.975% GST/QST)</option>
                              <option value="BC">British Columbia (12% PST/GST)</option>
                              <option value="AB">Alberta (5% GST)</option>
                              <option value="NS">Nova Scotia (15% HST)</option>
                            </select>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">
                              India State for GST System *
                            </label>
                            <select
                              value={formData.inrState}
                              onChange={(e) => setFormData({ ...formData, inrState: e.target.value })}
                              className="w-full text-xs p-2 bg-white border border-brand-slate rounded outline-none"
                            >
                              <option value="Maharashtra">Maharashtra (18% GST)</option>
                              <option value="Delhi">Delhi (18% GST)</option>
                              <option value="Karnataka">Karnataka (18% GST)</option>
                              <option value="Gujarat">Gujarat (18% GST)</option>
                              <option value="TamilNadu">Tamil Nadu (18% GST)</option>
                            </select>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Payment methods selector */}
                    <div className="space-y-3 border-t border-brand-slate/50 pt-3">
                      <div className="flex justify-between items-center">
                        <p className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-wider">Method of Tuition Payment</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("card")}
                          className={`p-2 rounded-xl text-xs border flex items-center justify-center gap-1.5 font-bold transition-all ${
                            paymentMethod === "card"
                              ? "bg-brand-blue text-brand-ivory border-brand-blue"
                              : "bg-white text-gray-500 border-brand-slate hover:bg-slate-50"
                          }`}
                        >
                          <CreditCard className="w-4 h-4" /> Secure Card
                        </button>

                        {/* Local alternative options */}
                        {currency === "CAD" ? (
                          <button
                            type="button"
                            onClick={() => setPaymentMethod("interac")}
                            className={`p-2 rounded-xl text-xs border flex items-center justify-center gap-1.5 font-bold transition-all ${
                              paymentMethod === "interac"
                                ? "bg-brand-blue text-brand-ivory border-brand-blue"
                                : "bg-white text-gray-500 border-brand-slate hover:bg-slate-50"
                            }`}
                          >
                            🇨🇦 Interac Mock
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPaymentMethod("upi")}
                            className={`p-2 rounded-xl text-xs border flex items-center justify-center gap-1.5 font-bold transition-all ${
                              paymentMethod === "upi"
                                ? "bg-brand-blue text-brand-ivory border-brand-blue"
                                : "bg-white text-gray-500 border-brand-slate hover:bg-slate-50"
                            }`}
                          >
                            🇮🇳 UPI Simulator
                          </button>
                        )}
                      </div>

                      {/* Display custom inputs depending on payment style */}
                      {paymentMethod === "card" && (
                        <div className="space-y-2.5 p-3.5 bg-brand-slate/30 border border-brand-slate/80 rounded-xl">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">Credit Card Token Number</label>
                            <div className="relative">
                              <input
                                type="text"
                                required
                                value={formData.cardNumber}
                                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                                className="w-full text-xs p-2 pl-8 outline-none border border-brand-slate rounded font-mono"
                              />
                              <CreditCard className="w-3.5 h-3.5 text-brand-gold absolute left-2.5 top-2.5" />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3.5">
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">Expiry Date</label>
                              <input
                                type="text"
                                required
                                value={formData.cardExpiry}
                                onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                                className="w-full text-xs p-2 border border-brand-slate rounded font-mono"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">CVC Code</label>
                              <input
                                type="password"
                                required
                                maxLength={4}
                                value={formData.cardCvc}
                                onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                                className="w-full text-xs p-2 border border-brand-slate rounded font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === "interac" && (
                        <div className="p-3.5 bg-brand-slate/30 border border-brand-slate/80 rounded-xl text-xs space-y-2">
                          <span className="text-[9px] font-mono uppercase bg-brand-gold text-brand-ivory px-2 py-0.5 rounded font-bold">🇨🇦 Canadian Interac Simulation</span>
                          <p className="text-[11px] text-gray-600">Send an electronic Interac transfer to our registered deposit account once submitted:</p>
                          <div className="bg-white p-2 border border-dashed rounded font-mono text-[10px] text-brand-blue">
                            <strong>Deposit Email:</strong> billing@thefrenchcircle.ca<br />
                            <strong>Required Question:</strong> Academy Founder Name?<br />
                            <strong>Required Answer:</strong> vidhipatel
                          </div>
                        </div>
                      )}

                      {paymentMethod === "upi" && (
                        <div className="p-3.5 bg-brand-slate/30 border border-brand-slate/80 rounded-xl text-xs space-y-3">
                          <span className="text-[9px] font-mono uppercase bg-brand-gold text-brand-ivory px-2 py-0.5 rounded font-bold">🇮🇳 Unified Payments Interface Simulator</span>
                          
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-gray-500 uppercase font-bold block">Your UPI VPA / Address ID *</label>
                            <input
                              type="text"
                              required
                              value={formData.upiID}
                              onChange={(e) => setFormData({ ...formData, upiID: e.target.value })}
                              className="w-full text-xs p-2 outline-none border border-brand-slate rounded font-mono"
                            />
                          </div>

                          <div className="bg-white p-2 border border-dashed rounded text-[10px] leading-tight text-brand-blue">
                            UPI ID matches standard VPAs (e.g., student@okaxis, patron@paytm). Transaction will trigger a simulated push validation to your mobile banking workspace.
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Terms Checklist */}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        id="agreeTermsModalCheck"
                        required
                        checked={formData.agreeToTerms}
                        onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                      />
                      <label htmlFor="agreeTermsModalCheck" className="text-[10px] text-gray-500 font-sans">
                        I authorize Tuition Fees of {currency === "CAD" ? `$${calculateDetailedTuition().total} CAD` : `₹${calculateDetailedTuition().total} INR`} of L'Institut French Circle.
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full mt-4 bg-brand-gold hover:bg-brand-blue text-brand-ivory py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-widest transition-all disabled:bg-gray-200 disabled:text-gray-400 cursor-pointer shadow-md"
                    >
                      {isProcessing ? "PROCESSING SECURE TRANSACTION..." : `CONFIRM PAY & ENROLL TICKET`}
                    </button>

                  </form>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display text-lg font-bold text-brand-blue italic">
                        L'Inscription est Complétée!
                      </h4>
                      <p className="text-xs text-gray-500">
                        Merci beaucoup! Your tuition fee of **{currency === "CAD" ? `$${calculateDetailedTuition().total} CAD` : `₹${calculateDetailedTuition().total} INR`}** has been secured. Your digital enrollment token is synchronized live on l'Académie database.
                      </p>
                    </div>
                    <div className="bg-brand-slate/30 p-3.5 rounded-xl text-[10px] font-mono text-brand-blue border border-brand-slate">
                      SECURE TICKET ACCESS • ID: {Math.floor(Math.random() * 900000 + 100000)}<br />
                      CURRENCY LOGGED: {currency} • TYPE: {paymentMethod.toUpperCase()}
                    </div>
                    <button
                      onClick={() => setIsFormOpen(false)}
                      className="px-6 py-2 bg-brand-blue text-white rounded text-xs font-sans font-bold shadow hover:bg-brand-gold transition-all"
                    >
                      Enter Study Room
                    </button>
                  </div>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
