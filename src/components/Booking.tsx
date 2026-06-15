import React, { useState, useEffect } from "react";
import { Calendar, Clock, CheckCircle2, User, FileText, Trash2, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { createBooking, getUserBookings, cancelBookingInDB, handleFirestoreError, OperationType } from "../lib/firebase";

interface BookingProps {
  user: any;
}

export default function Booking({ user }: BookingProps) {
  const [tutorName, setTutorName] = useState<string>("Vidhi Patel");
  const [sessionDate, setSessionDate] = useState<string>("2026-06-20");
  const [sessionTime, setSessionTime] = useState<string>("14:30");
  const [notes, setNotes] = useState<string>("");
  const [bookings, setBookings] = useState<any[]>([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const timeSlots = ["09:00", "10:30", "11:30", "14:00", "15:30", "17:00", "18:30"];
  const tutors = [
    { name: "Vidhi Patel", title: "Founder & Academic Director", desc: "For elite intonation, accent posturing, and high literary analysis." },
    { name: "Sylvain Dubois", title: "Senior Phonetic Engineer", desc: "Expert in phonology, vocal waveforms, and French grammar laws." },
    { name: "Amélie Rousseau", title: "Classical Prose Specialist", desc: "Teaches immersive conversations, history of Paris, and Baudelaire poetry." }
  ];

  // Fetch local or database bookings
  const loadBookings = async () => {
    if (user) {
      try {
        const fetched = await getUserBookings(user.uid);
        if (fetched) setBookings(fetched);
      } catch (err) {
        console.error("Error loading user bookings:", err);
      }
    } else {
      const saved = localStorage.getItem("guest_bookings");
      if (saved) {
        try {
          setBookings(JSON.parse(saved));
        } catch (e) {
          setBookings([]);
        }
      }
    }
  };

  useEffect(() => {
    loadBookings();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg("");

    const newBooking = {
      tutorName,
      sessionDate,
      sessionTime,
      notes,
    };

    setTimeout(async () => {
      try {
        if (user) {
          // Real database commit
          await createBooking(user.uid, newBooking);
        } else {
          // Guest mode fallback
          const localBookings = [...bookings, { 
            id: String(Date.now()), 
            userId: "guest", 
            status: "booked", 
            createdAt: new Date().toISOString(),
            ...newBooking 
          }];
          localStorage.setItem("guest_bookings", JSON.stringify(localBookings));
        }

        setSuccessMsg(`Votre cours a été réservé avec succès! Tutorship confirmed.`);
        setNotes("");
        await loadBookings();
        setIsSubmitting(false);
      } catch (err) {
        console.error("Booking error:", err);
        setIsSubmitting(false);
      }
    }, 1500);
  };

  const handleDeleteBooking = async (bookingId: string) => {
    try {
      if (user) {
        await cancelBookingInDB(bookingId);
      } else {
        const updated = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem("guest_bookings", JSON.stringify(updated));
      }
      await loadBookings();
    } catch (err) {
      console.error("Cancel booking error:", err);
    }
  };

  return (
    <div id="booking-workspace" className="space-y-10">
      
      {/* Upper Information */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="font-mono text-xs text-brand-gold tracking-[0.2em] uppercase font-bold">
          CONCIERGE ACADEMIC SCHEDULE
        </span>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-brand-blue italic">
          Private Tutorship Booking
        </h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto" />
        <p className="text-sm font-sans text-gray-500 leading-relaxed">
          Reserve an exclusive 1-to-1 session with Vidhi Patel herself or our senior professors. Conduct intonation reviews, literary translation, or prepare for advanced admissions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: Booking parameters */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-brand-slate shadow-sm space-y-6">
          <h3 className="font-display text-lg font-bold text-brand-blue italic border-b border-brand-slate pb-3">
            Demander un Cours Particulier
          </h3>

          {successMsg && (
            <div className="p-4 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs space-y-1">
              <p className="font-bold">Succès!</p>
              <p>{successMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Tutor choosing block */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-brand-blue font-bold uppercase tracking-wider block">
                1. SÉLECTIONNER VOTRE PROFESSEUR (TUTOR)
              </label>
              <div className="grid grid-cols-1 gap-3.5">
                {tutors.map((t) => (
                  <div
                    key={t.name}
                    onClick={() => setTutorName(t.name)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                      tutorName === t.name
                        ? "border-brand-gold bg-brand-gold/5"
                        : "border-brand-slate hover:border-brand-blue/30"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-bold text-brand-blue">{t.name}</p>
                      <span className="text-[9px] font-mono bg-brand-slate text-brand-gold px-2 py-0.5 rounded uppercase font-bold">
                        {t.name === "Vidhi Patel" ? "Founder" : "Expert"}
                      </span>
                    </div>
                    <p className="text-[10px] text-brand-gold font-mono uppercase tracking-widest">{t.title}</p>
                    <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* DateTime selection row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-brand-blue font-bold uppercase tracking-wider block">
                  2. CHOISIR LA DATE
                </label>
                <input
                  type="date"
                  required
                  min="2026-06-15"
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate/80 rounded outline-none focus:border-brand-gold font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-brand-blue font-bold uppercase tracking-wider block">
                  3. CRENEAU HORAIRE (CENTRAL EUR TIME)
                </label>
                <select
                  value={sessionTime}
                  onChange={(e) => setSessionTime(e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-slate/30 border border-brand-slate/80 rounded outline-none focus:border-brand-gold font-mono"
                >
                  {timeSlots.map(st => (
                    <option key={st} value={st}>{st} (CEST)</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Notes */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-brand-blue font-bold uppercase tracking-wider block">
                4. OBJECTIF DU COURS (NOTES)
              </label>
              <textarea
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Examples: 'Checking phonology of chapter 4', 'Admissions interview practice', 'Baudelaire poetic cadence critique'..."
                className="w-full text-xs p-3 bg-brand-slate/30 border border-brand-slate/80 rounded outline-none focus:border-brand-gold font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-blue hover:bg-brand-gold text-brand-ivory hover:text-brand-ivory py-3.5 rounded text-xs font-mono font-bold uppercase tracking-widest transition-all disabled:bg-gray-200 disabled:text-gray-400 cursor-pointer"
            >
              {isSubmitting ? "TRANSMITTING ENROLLMENT DEED..." : "RÉSERVER MA PLACE DIRECTE"}
            </button>

          </form>
        </div>

        {/* Right Panel: Active reservations list */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-brand-blue text-brand-ivory p-6 rounded-2xl border border-brand-blue shadow-sm">
            <h4 className="font-display text-base font-bold text-white tracking-tight flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-gold" />
              <span>Votre Agenda Académique</span>
            </h4>
            <p className="text-[11px] text-brand-slate mt-1 italic">
              Dynamic bookings compiled below. Any cancellations should be done 24h prior.
            </p>

            <div className="h-px bg-brand-gold/20 my-4" />

            {bookings.length === 0 ? (
              <div className="text-center py-8 text-brand-slate border-2 border-dashed border-brand-slate/20 rounded-xl">
                <Clock className="w-8 h-8 text-brand-slate/40 mx-auto mb-2" />
                <p className="text-xs">No active private tutorials booked yet.</p>
                <p className="text-[9px] text-brand-slate/60 mt-0.5">Use the form to secure your slot.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-2 flex justify-between items-start"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-white uppercase tracking-wider">{b.tutorName}</p>
                      <div className="flex gap-2 text-[10px] text-brand-slate font-mono">
                        <span className="bg-white/10 px-1.5 py-0.5 rounded">{b.sessionDate}</span>
                        <span className="bg-white/10 px-1.5 py-0.5 rounded">{b.sessionTime} CEST</span>
                      </div>
                      <p className="text-[11px] text-gray-300 italic font-sans max-w-xs block truncate" title={b.notes}>
                        "{b.notes}"
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteBooking(b.id)}
                      className="p-1 px-2 text-[10px] font-mono border border-red-500/30 text-red-300 rounded hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                      title="Annuler"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Guidelines Block */}
          <div className="bg-brand-slate/30 p-5 rounded-2xl border border-brand-slate space-y-3 text-xs text-gray-500">
            <h5 className="font-bold text-brand-blue font-mono text-[10px] uppercase tracking-wider">
              STUDENT EXPECTATIONS
            </h5>
            <p className="leading-relaxed">
              We insist pupils prepare by completing at least 15 daily flashcard exercises in L'Atelier before private consultations. This guarantees our sessions remain productive and targeted towards advanced phonology.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
