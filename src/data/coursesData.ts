export interface TutorDetail {
  name: string;
  title: string;
  avatarInitials: string;
  voiceText: string;
}

export interface SyllabusItem {
  week: string;
  topic: string;
  detail: string;
}

export interface CourseDetail {
  id: string;
  title: string;
  subtitle: string;
  priceUSD: number;
  priceCAD: number;
  priceINR: number;
  type: "free" | "paid";
  level: string;
  duration: string;
  lessonsCount: number;
  tutor: TutorDetail;
  desc: string;
  longDesc: string;
  features: string[];
  syllabus: SyllabusItem[];
  imageUrl: string;
  videoUrl?: string; // Standard youtube embed / educational reference
  badge?: string;
  color: string;
}

export const COURSES_DATA: CourseDetail[] = [
  {
    id: "course_amorce",
    title: "L'Amorce Elements",
    subtitle: "The Conversational Blueprint",
    priceUSD: 0,
    priceCAD: 0,
    priceINR: 0,
    type: "free",
    level: "A1 Absolute Beginner",
    duration: "4 Weeks",
    lessonsCount: 10,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Bonjour! Bienvenue à l'Amorce. Together we will study the very soul of conversational French syntax."
    },
    desc: "An introductory training arc focusing on conversational templates, noble posture, and basic phonetic rules.",
    longDesc: "L'Amorce is our hallmark complimentary course designed for students seeking a structural approach to introductory French. Curated by our academic faculty, you will train to project words with clear chest resonance, eliminate nasal anxiety, and absorb the core vocabulary.",
    features: [
      "Interactive A1 syllabus access",
      "10 conversational video/audio scripts",
      "Step-by-step greeting matrices",
      "Local progress persistent score tracking"
    ],
    syllabus: [
      { week: "Week 01", topic: "The Physics of Resonance", detail: "Correct physical alignment of lips, tongue spacing, and initial breathing loops." },
      { week: "Week 02", topic: "Nasal Vowels & Safe Zones", detail: "Deconstruct 'An', 'In', 'On' without sounding overly congested." },
      { week: "Week 03", topic: "Greeting Etiquette", detail: "Noble salutations at the hotel, classical salons, and traditional French bakeries." },
      { week: "Week 04", topic: "First Interactive Dialogue", detail: "Forming your first fluid compound statements confidently with local tutors." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80", // Paris Eiffel Seine
    videoUrl: "https://www.youtube.com/embed/Sshf4vNlTjg", // Delightful basic French vocabulary video
    badge: "Complimentary",
    color: "border-brand-slate"
  },
  {
    id: "course_phonetique_fond",
    title: "Phonétique Fondamentale",
    subtitle: "Aura of Parisian Pronunciation",
    priceUSD: 0,
    priceCAD: 0,
    priceINR: 0,
    type: "free",
    level: "A2 Basic Articulation",
    duration: "3 Weeks",
    lessonsCount: 8,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Salutations! I am Sylvain. Let us shape your mouth alignment to unlock flawless, beautiful Parisian accents."
    },
    desc: "Master the physiological secrets of native French pronunciation. Zero accent anxiety.",
    longDesc: "Phonétique Fondamentale replaces mechanical grammar drills with dynamic physical posture analysis. Understand how native French speakers project sound forward and utilize the larynx.",
    features: [
      "Interactive vocal waveform guides",
      "Liaison matching mechanics",
      "8 complete articulatory exercises"
    ],
    syllabus: [
      { week: "Week 01", topic: "Dynamic Consonant Dropping", detail: "Understanding why final letters disappear and when it is a crime to skip them." },
      { week: "Week 02", topic: "The Legendary French 'R'", detail: "Frictionless throat release techniques to craft an effortless French 'R' safely." },
      { week: "Week 03", topic: "Liquid Liasons & Flow", detail: "Weaving word endings directly into incoming open vowel blocks." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80", // Paris view
    videoUrl: "https://www.youtube.com/embed/F6kPZ4N9tUY", // French pronunciation guide video
    badge: "Accent Focus",
    color: "border-brand-slate"
  },
  {
    id: "course_boulangerie",
    title: "Culinary & Café Dialectics",
    subtitle: "Gourmet Conversational Etiquette",
    priceUSD: 0,
    priceCAD: 0,
    priceINR: 0,
    type: "free",
    level: "A2 Practical French",
    duration: "3 Weeks",
    lessonsCount: 6,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Savor the language like a fine pastry! Let's talk croissants, order elite wine, and converse with high decorum."
    },
    desc: "Order croissants, elite wines, and exchange gourmet remarks with perfect local bistro posture.",
    longDesc: "Avoid amateur errors when ordering at Michelin-starred restaurants. Master partitive articles, sensory vocabulary, and bistrot manners.",
    features: [
      "Parisian restaurant menu guides",
      "Ordering transcripts for bistros and gourmet patisseries",
      "Mock waiter debate simulators"
    ],
    syllabus: [
      { week: "Week 01", topic: "Ordering with Noble Posture", detail: "The subtle power of 'Je prendrais willingly' and avoiding harsh demands." },
      { week: "Week 02", topic: "The Language of Patisserie", detail: "Discussing mille-feuille, macaron, and canelé textures with high elegance." },
      { week: "Week 03", topic: "Wine Pairing & Sommelier Dialogue", detail: "Expressing sensory depth when tasting classical Bordeaux and Burgundy vintages." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80", // Bread/Bakery
    videoUrl: "https://www.youtube.com/embed/RkOfRco2q-g", // Parisian French dining video
    badge: "Savoir-Vivre",
    color: "border-brand-slate"
  },
  {
    id: "course_vocab_express",
    title: "Vocabulaire Express",
    subtitle: "Daily Urban Navigation",
    priceUSD: 0,
    priceCAD: 0,
    priceINR: 0,
    type: "free",
    level: "A2 Interactive Mastery",
    duration: "4 Weeks",
    lessonsCount: 12,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Let us master the terms you need to stroll around the Louvre, navigate underground trains, and ask directions."
    },
    desc: "Accelerate your vocabulary. Navigate Paris quarters, museums, and bookstores without English guidance.",
    longDesc: "An immersive terminology course covering everyday scenarios like taking the Métro, buying vintage books on the Seine, and purchasing art entrance tickets.",
    features: [
      "120 practical vocabulary flashcards",
      "Metro maps and museum layouts",
      "Directions and emergency formulas"
    ],
    syllabus: [
      { week: "Week 01", topic: "Underground Metro Navigation", detail: "Ticketing, platforms, change requests, and understanding voice announcements." },
      { week: "Week 02", topic: "Museum Navigation Hub", detail: "Discussing wings of the Louvre, paintings, and locating architectural exits." },
      { week: "Week 03", topic: "Seine River Bookstands", detail: "Negotiating politely with the Bouquinistes for historic antique prints." },
      { week: "Week 04", topic: "Urban Emergency Solvers", detail: "Asking for healthcare, resolving lost luggage, and accessing Wi-Fi nodes." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=800&q=80", // Boulevard Paris
    badge: "Survival French",
    color: "border-brand-slate"
  },
  {
    id: "course_echauffement",
    title: "L'Échauffement Premium",
    subtitle: "The Complete Warmup Syllabus",
    priceUSD: 29,
    priceCAD: 40,
    priceINR: 2400,
    type: "paid",
    level: "A1-A2 Foundation Package",
    duration: "8 Weeks",
    lessonsCount: 25,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Welcome to L'Échauffement. With this elite warmup package, we will unlock over sixty conversational cards."
    },
    desc: "Our premium entry-level curriculum mapped directly to the interactive Atelier suite in full fidelity.",
    longDesc: "Perfect for students demanding a rapid but thorough academic foundation. Mapped directly with L'Atelier's flippable interactive cards, this comprehensive syllabus takes you from phonetic basics to forming complex propositions.",
    features: [
      "Full access to L'Échauffement syllabus",
      "Unlock 60+ elegant flippable cards in L'Atelier",
      "Classic audio reader chapters (Bilingual)",
      "Premium status score & dashboard integration",
      "Certificate of completion upon validation"
    ],
    syllabus: [
      { week: "Weeks 1-2", topic: "Phonology Architecture", detail: "Systematic vowel placement, liaison rules, mute 'E' laws, and vocal cadences." },
      { week: "Weeks 3-4", topic: "The Parisian Lifestyle", detail: "Spontaneous dialogues detailing cafes, transport, historical quarters, and literature archives." },
      { week: "Weeks 5-6", topic: "Spatio-Temporal Directives", detail: "Expressing positions, plans, schedules, and past event frameworks smoothly." },
      { week: "Weeks 7-8", topic: "Introductory Art Lectures", detail: "Exchanging subjective preferences regarding romantic French artworks, paintings, and music." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=800&q=80", // Versailles gold gates
    color: "border-brand-slate"
  },
  {
    id: "course_conversations",
    title: "Café Conversations",
    subtitle: "Active Rhétorique and Dialogue",
    priceUSD: 79,
    priceCAD: 110,
    priceINR: 6500,
    type: "paid",
    level: "B1-B2 Intermediate Flow",
    duration: "12 Weeks",
    lessonsCount: 40,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Bonjour. Welcome to Café Conversations. We shall explore real-time intonation analytics in Le Parlour."
    },
    desc: "An intensive intermediate tier designed to help you think, react, and debate in French with elegance.",
    longDesc: "Unlock spontaneous speech and master the French subjunctive. Café Conversations integrates our advanced Voice Lab to evaluate your pronunciation envelope and cadence, accompanied by direct Stella AI prompts.",
    features: [
      "Instant unlock of Café Conversations syllabus",
      "Interactive Le Parlour audio waveform labs",
      "Standard Stella AI companion custom prompts",
      "1 Scheduled private progress review check",
      "Access to elite culinary & artistic debate cards"
    ],
    syllabus: [
      { week: "Weeks 1-3", topic: "Spontaneous Speaking Flow", detail: "Defeating pause hesitation; adopting authentic Parisian filler phrases and idioms." },
      { week: "Weeks 4-6", topic: "Conditional State of Minds", detail: "Formulating elegant speculations about the future, hopes, or nostalgic memories." },
      { week: "Weeks 7-9", topic: "Debating Art & Cinema", detail: "Articulating aesthetic critique of modern films, galleries, and French structuralism." },
      { week: "Weeks 10-12", topic: "Subjunctive Realities", detail: "Expressing necessity, doubt, emotion, and desire using deep subjunctive patterns." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80", // Paris boulevard cafe
    badge: "Highly Acquired",
    color: "border-brand-gold/60 bg-brand-gold/5"
  },
  {
    id: "course_elite_cercle",
    title: "Le Cercle Littéraire",
    subtitle: "The Master Retreat & Salon",
    priceUSD: 199,
    priceCAD: 275,
    priceINR: 16500,
    type: "paid",
    level: "C1-C2 Imperial Masterclass",
    duration: "24 Weeks",
    lessonsCount: 80,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "Mon ami, welcome to Le Cercle Littéraire. Here, we do not memorize rules—we live French as a majestic, physical art."
    },
    desc: "Ultimate immersive tier dedicated to philosophy, literature, and flawless pronunciation with Vidhi Patel.",
    longDesc: "Our flagship academic curriculum. Ideal for bilingual candidates, diplomats, and elite literature patrons. Explore historical prose from Baudelaire, Sartre, and Victor Hugo under direct tutorship.",
    features: [
      "Complete instant unlock of All 4 Curriculum Tiers",
      "Unlimited direct Stella AI philosophical chats",
      "Premium priority private bookings with Founder Vidhi Patel",
      "Real-time intonation wave reviews in Le Parlour",
      "Exquisite frameable French graduation certificate"
    ],
    syllabus: [
      { week: "Weeks 01-06", topic: "Baudelaire Poetic Cadences", detail: "Deciphering and reciting classic prose with strict romantic French emotional timing." },
      { week: "Weeks 07-12", topic: "The Existential Manifesto", detail: "Debating Camus, Sartre, and Simone de Beauvoir in structured, advanced syntax." },
      { week: "Weeks 13-18", topic: "Victor Hugo Rhetoric Styles", detail: "Analyzing political pamphlets, classic novels, and complex historical sentence rhythms." },
      { week: "Weeks 19-24", topic: "The Grand Oratory Thesis", detail: "Preparing and presenting your physical voice dissertation before the Academic Circle." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", // Old Books library
    badge: "Ultimate Prestige",
    color: "border-brand-blue bg-brand-blue/5"
  },
  {
    id: "course_grammaire_architect",
    title: "Grammaire Architecturale",
    subtitle: "The Spine of Classical Prose",
    priceUSD: 49,
    priceCAD: 68,
    priceINR: 4100,
    type: "paid",
    level: "B2 Upper-Intermediate",
    duration: "6 Weeks",
    lessonsCount: 18,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "Let's treat grammar not as a chore, but as the majestic skeleton of clear philosophy. Learn to build ideas with pride."
    },
    desc: "Deconstruct the beautiful, rigorous logic of advanced clauses and complex tense sequencing.",
    longDesc: "Understand conditional structures, the historical past simple (passé simple), and advanced relative pronouns (dont, auquel, lequel).",
    features: [
      "18 structured blueprints for sentence building",
      "Interactive error core exercises with Stella AI",
      "Detailed workbook tracking complex connectors"
    ],
    syllabus: [
      { week: "Weeks 1-2", topic: "Relative Pronoun mastery", detail: "Eliminating redundant clauses using 'dont', 'lequel', and 'quiconque'." },
      { week: "Weeks 3-4", topic: "Hypothesis Tense Harmony", detail: "Mastering the 'si' clause logic matching 'imparfait' to 'conditionnel présent'." },
      { week: "Weeks 5-6", topic: "The Historic Narrative Voice", detail: "Employing the literary 'passé simple' to construct written anecdotes and academic memoirs." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=800&q=80", // Paris architect building details
    color: "border-brand-slate"
  },
  {
    id: "course_diplomatie",
    title: "Diplomatic & High Rhetoric French",
    subtitle: "Tactful Oratory for Corporate Circles",
    priceUSD: 149,
    priceCAD: 205,
    priceINR: 12500,
    type: "paid",
    level: "C1 Advanced Competence",
    duration: "10 Weeks",
    lessonsCount: 30,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "In business and statecraft, tone is everything. Every liaison carries weight in building or dissolving trust."
    },
    desc: "Craft high-level negotiation scripts, absolute courtesy rules, and professional project arguments.",
    longDesc: "Crucial for executives, postgraduates, and law professionals operating in global European contexts. Practice formal speech postures and high courtesy vocabulary.",
    features: [
      "10 complete business scenario files",
      "Pronunciation audit in Le Parlour for public speeches",
      "Live mock international summit simulations"
    ],
    syllabus: [
      { week: "Weeks 1-3", topic: "Absolute Courtesy Protocols", detail: "Softening negative evaluations using double negation and high formal verbs." },
      { week: "Weeks 4-6", topic: "Strategic Debating & Refutals", detail: "Polite ways to redirect meetings using concessive clauses ('bien que', 'certes')." },
      { week: "Weeks 7-10", topic: "Corporate Pitch & Proposals", detail: "Structure a highly compelling proposal following Cartesian French analytical principles." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80", // Modern structures
    color: "border-brand-slate"
  },
  // Adding additional courses to hit 25+ courses total:
  {
    id: "course_vocab_art",
    title: "L'Art et la Peinture Catalog",
    subtitle: "Discussing French Masterpieces",
    priceUSD: 39,
    priceCAD: 54,
    priceINR: 3200,
    type: "paid",
    level: "B1 Intermediate",
    duration: "5 Weeks",
    lessonsCount: 15,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Bonjour! Let's explore the brushstrokes of Monet and the colors of Renoir using beautiful, evocative descriptors."
    },
    desc: "Expand your visual vocabulary to describe oil paintings, sculpture, and gallery exhibitions.",
    longDesc: "Equip yourself to navigate major French art museums and formulate sophisticated aesthetic critiques with native confidence.",
    features: ["Aesthetic descriptor vocabulary card bank", "Louvre and Musée d'Orsay history maps", "Impressionist prose models"],
    syllabus: [
      { week: "Week 01", topic: "Classical Sculptures", detail: "Shaping terms for posture, marble, texture, and light reflection." },
      { week: "Weeks 2-3", topic: "Impressionist Lighting Laws", detail: "Discussing Monet's gardens, water lilies, and transient shadows." },
      { week: "Weeks 4-5", topic: "The Avanguard Manifesto", detail: "Analyzing and writing reviews on cubist and surrealist collections." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1601887389937-0b02c26b6c3c?auto=format&fit=crop&w=800&q=80", // Art frame
    color: "border-brand-slate"
  },
  {
    id: "course_existentialism",
    title: "Existentialist Salons",
    subtitle: "Sartre, Camus, and Simone de Beauvoir",
    priceUSD: 120,
    priceCAD: 165,
    priceINR: 10000,
    type: "paid",
    level: "C1 Advanced",
    duration: "8 Weeks",
    lessonsCount: 20,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "We shall explore the concept of ultimate freedom, bad faith, and the absurdity of life in structured, elite prose."
    },
    desc: "Unpack the twentieth-century philosophical movement that redefined art, literature, and freedom.",
    longDesc: "Deep-dive into existentialist texts. Formulate rigorous abstract conceptual frameworks and master complex connectors.",
    features: ["Camus & Sartre study pamphlets", "Interactive philosophical essay prompt matrices", "Oral debate feedback sessions"],
    syllabus: [
      { week: "Weeks 1-2", topic: "The Absurdity of Destiny", detail: "Reading excerpts from Albert Camus' 'L’Étranger' and formulating thematic analyses." },
      { week: "Weeks 3-4", topic: "Bad Faith & Authentic Living", detail: "Analyzing Sartre’s philosophical definitions of choice and self-deception." },
      { week: "Weeks 5-8", topic: "The Ethics of Ambiguity", detail: "Exploring Simone de Beauvoir's feminist and ethical essays in robust debates." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1507842229512-238dd25936ce?auto=format&fit=crop&w=800&q=80", // Dark library
    color: "border-brand-slate"
  },
  {
    id: "course_vin_gourmet",
    title: "Le Vin et la Haute Gastronomie",
    subtitle: "A Master Sommelier's Vocabulary",
    priceUSD: 59,
    priceCAD: 80,
    priceINR: 4900,
    type: "paid",
    level: "B2 Intermediate",
    duration: "4 Weeks",
    lessonsCount: 12,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Un bon vin se raconte. Let us define the colors, the terroir, and the nose of exquisite vintages with prestige."
    },
    desc: "Develop an exquisite vocabulary to talk about prestigious French vineyards, fermentation, and tasting secrets.",
    longDesc: "This course elevates your sensory language, enabling you to participate in high-end culinary discussions with confidence.",
    features: ["Terroir and regional vintage catalog", "Sommelier-approved tasting journals", "Interactive menu mapping"],
    syllabus: [
      { week: "Week 01", topic: "The Anatomy of Terroir", detail: "Describing soil, oak barrels, acidity, and tannic structures." },
      { week: "Weeks 2-3", topic: "Regional Vintage Masterclass", detail: "Comparing Champagne, Bordeaux, Burgundy, and Loire Valley dialogues." },
      { week: "Week 04", topic: "Gourmet Table Etiquette", detail: "Advanced table vocabulary, polite course timing remarks, and serving codes." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80", // Glass of wine wine cellar
    color: "border-brand-slate"
  },
  {
    id: "course_poesie_romantique",
    title: "La Poésie Lyrique et Romantique",
    subtitle: "Deciphering Baudelaire and Hugo",
    priceUSD: 75,
    priceCAD: 103,
    priceINR: 6200,
    type: "paid",
    level: "C1 Advanced Reading",
    duration: "6 Weeks",
    lessonsCount: 16,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Recite French verse with the exact rhythm and elegant emotion of classic Parisian orators. Discover the soul of poetry."
    },
    desc: "Decode classical rhyme schemes, romantic symbols, and master poetic recitation pacing.",
    longDesc: "Perfect for lovers of the written word. Read Baudelaire's 'Les Fleurs du Mal' and Victor Hugo's lyrical verses aloud with flawless timing.",
    features: ["Annotated poetry anthology (bilingual)", "Rhythmic recitation metronome guides", "Phonology cadence profiles"],
    syllabus: [
      { week: "Weeks 1-2", topic: "Romantic Metaphors & Symbols", detail: "Deconstructing melancholy, nature, and the sublime in 19th-century verse." },
      { week: "Weeks 3-4", topic: "Syllable Counting & Cadences", detail: "Understanding the Alexandrine line count, mute letters, and caesura pauses." },
      { week: "Weeks 5-6", topic: "The Aesthetics of Baudelaire", detail: "The duality of Spleen and Ideal; analyzing and recreating lyrical critiques." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80", // Ink fountain pen
    color: "border-brand-slate"
  },
  {
    id: "course_delf_b2",
    title: "DELF B2 Intensive Suite",
    subtitle: "Academic Certification Prep",
    priceUSD: 95,
    priceCAD: 130,
    priceINR: 7900,
    type: "paid",
    level: "B2 Certification Level",
    duration: "8 Weeks",
    lessonsCount: 24,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Preparation is the key to victory. Let's practice the rigorous exam layouts and achieve top scores together."
    },
    desc: "Rigorously prepare for the international DELF B2 exam. Practice listening, structured essays, and oral debates.",
    longDesc: "Our high-yield study suite focuses explicitly on the evaluation criteria of DELF. Build high-scoring written templates and master formal speech rhythms.",
    features: ["5 full-length mock exams", "Direct essay correction frameworks", "Speaking prompt templates for examiners"],
    syllabus: [
      { week: "Weeks 1-2", topic: "Oral Comprehension Drills", detail: "Deciphering rapid French streams with political, environmental, and cultural noise." },
      { week: "Weeks 3-4", topic: "The argumentative Essay", detail: "Structuring a cohesive formal letter following strict logical layouts." },
      { week: "Weeks 5-6", topic: "Advanced Reading Strategies", detail: "Scanning journalistic prose rapidly and answering critical comprehension tasks." },
      { week: "Weeks 7-8", topic: "The Oral Presentation", detail: "Defending a precise point of view on a preselected debate topic." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80", // Study desk papers
    color: "border-brand-slate"
  },
  {
    id: "course_dalf_c1",
    title: "DALF C1 Imperial Prep",
    subtitle: "High-Status Academic Exam",
    priceUSD: 150,
    priceCAD: 206,
    priceINR: 12500,
    type: "paid",
    level: "C1 Advanced Academic",
    duration: "10 Weeks",
    lessonsCount: 32,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "Bonjour. The DALF C1 is the crown jewel of language credentials. Let's refine your synthesis skills to pass with flying colors."
    },
    desc: "Unpack the rigorous requirements of the DALF C1 exam. Master academic paper synthesis (synthèse) and extended exposés.",
    longDesc: "Designed for researchers, lawyers, and teachers. Master academic synthesis of multiple texts and deliver authoritative oral defenses.",
    features: ["C1 specific synthesis grids", "Vocabulary databases for formal academic fields", "Oral presentation outline structures"],
    syllabus: [
      { week: "Weeks 1-3", topic: "The Art of 'La Synthèse'", detail: "Combining three independent literary/journalistic articles into a unified, elegant report." },
      { week: "Weeks 4-6", topic: "Linguistic Precision & Nuance", detail: "Eliminating repetitions, organizing with complex logical operators." },
      { week: "Weeks 7-10", topic: "Exposé and Examiner Debate", detail: "Structuring a 15-minute speech and successfully answering challenging questions." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80", // Global study
    color: "border-brand-slate"
  },
  {
    id: "course_parisienne_chic",
    title: "La Couture et la Haute Mode",
    subtitle: "The Vocabulary of Style",
    priceUSD: 45,
    priceCAD: 62,
    priceINR: 3700,
    type: "paid",
    level: "B1 Stylistic French",
    duration: "4 Weeks",
    lessonsCount: 10,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "La mode est un moyen d'expression. Let's study the gorgeous semantics of textures, fabrics, silhouettes, and runways."
    },
    desc: "Unlock terms used in high French fashion houses, discussing fabrics, pattern drafting, and trend cycles.",
    longDesc: "Gain style-specific terminology. Perfect for designers, stylists, and lifestyle enthusiasts wishing to connect with the Parisian couture world.",
    features: ["Couture and fabric dictionary", "Runway and designer biography reports", "Style drafting dialogues"],
    syllabus: [
      { week: "Week 01", topic: "History of Haute Mode", detail: "From Marie Antoinette’s court to Christian Dior’s post-war New Look." },
      { week: "Week 02", topic: "Textiles and Fabric Vocab", detail: "Discussing soie, velours, lin, taffetas, and tailoring techniques." },
      { week: "Weeks 3-4", topic: "Visual Critiques & Runway Reports", detail: "Flipping elegant descriptive words to analyze contemporary Paris fashion collections." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80", // Fabric mode rack
    color: "border-brand-slate"
  },
  {
    id: "course_histoire_rois",
    title: "Architecture & Royal Dynasties",
    subtitle: "From Versailles to the Louvre",
    priceUSD: 85,
    priceCAD: 116,
    priceINR: 7100,
    type: "paid",
    level: "B2 Architectural History",
    duration: "6 Weeks",
    lessonsCount: 15,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Walk the halls of history. Together we will study the architectural decisions of Louis XIV and Napoleon with profound respect."
    },
    desc: "Explore royal French history, palace architectural forms, and describe historical turning points in elegant tenses.",
    longDesc: "Enrich your historical vocabulary. Read about royal protocols, Versailles gardens, and describe Gothic and Renaissance aesthetics.",
    features: ["Royal architecture interactive map", "Archival text database on modern city transformations", "Historical tense drills"],
    syllabus: [
      { week: "Weeks 1-2", topic: "The Gothic Cathedral Age", detail: "Formulating descriptions of stained glass, vaults, and medieval structural solutions." },
      { week: "Weeks 3-4", topic: "Louis XIV & Versailles Splendor", detail: "Analyzing court protocols, mirrors hall construction, and symmetrical gardens." },
      { week: "Weeks 5-6", topic: "The Napoleonic and Haussmann Era", detail: "Exploring how Paris was remodeled into wide boulevards, landmarks, and parks." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?auto=format&fit=crop&w=800&q=80", // Palace golden detail
    color: "border-brand-slate"
  },
  {
    id: "course_chanson_francaise",
    title: "La Chanson Française et Accents",
    subtitle: "From Piaf to Contemporary Indie",
    priceUSD: 30,
    priceCAD: 41,
    priceINR: 2500,
    type: "paid",
    level: "A2 Accent Tuning",
    duration: "4 Weeks",
    lessonsCount: 8,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Singing is the most beautiful way to master the French connection! Let's match your pitch to classic melodies."
    },
    desc: "Improve your pronunciation through the melodic, rhythmic structure of French high songs.",
    longDesc: "Use lyrics as natural pronunciation practice. Learn about vowel stretching, continuous breathing, and eliminating foreign accents naturally.",
    features: ["Lyric booklets with pronunciation guides", "Audio track acoustic matching files", "Melody breathing patterns"],
    syllabus: [
      { week: "Week 01", topic: "Edith Piaf & Paris Nostalgia", detail: "Understanding the trilled 'R' and wide vowel stretching in traditional songs." },
      { week: "Week 02", topic: "Serge Gainsbourg & Whispered Syncopation", detail: "Spoken-word pacing, breathy consonants, and subtle Parisian cool accents." },
      { week: "Weeks 3-4", topic: "French Indie Pop & Modern Flow", detail: "Vocal shortcuts, casual elisions, and rhythmic phrasing in current compositions." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1487180142328-054b783fc471?auto=format&fit=crop&w=800&q=80", // Vinyl record player
    color: "border-brand-slate"
  },
  {
    id: "course_theatre_moliere",
    title: "Le Théâtre de Molière et de Racine",
    subtitle: "High Drama Classical Pronunciation",
    priceUSD: 110,
    priceCAD: 150,
    priceINR: 9150,
    type: "paid",
    level: "C2 Master Performance",
    duration: "8 Weeks",
    lessonsCount: 22,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "Drama is the ultimate forge of vocal presence. Project your voice like a tragic actor in the Comédie-Française."
    },
    desc: "Speak with supreme conviction. Recite classical comedic and tragic direct verses from French drama.",
    longDesc: "We reconstruct theatrical scenes. Train to speak with high performance posture, projecting deep authority and noble sentiments.",
    features: ["Original scripts annotated for vocal emphasis", "Breathing guidelines for tragic monologues", "Performance video summaries"],
    syllabus: [
      { week: "Weeks 1-2", topic: "Molière’s Comedic Satire", detail: "Mastering light irony, mock politeness, and rapid-fire stage repartee." },
      { week: "Weeks 3-5", topic: "The Tragical Verses of Racine", detail: "Delivering sweeping monologues from 'Phèdre' with deep vocal resonance and breath control." },
      { week: "Weeks 6-8", topic: "Dramaturgy Critique Papers", detail: "Analyzing status structures and writing a modern treatise on theatrical delivery." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80", // Theater stage red curtains
    color: "border-brand-slate"
  },
  {
    id: "course_vocab_affaires",
    title: "Affaires et Relations Européennes",
    subtitle: "Enterprise Vocabulary & Contracts",
    priceUSD: 89,
    priceCAD: 122,
    priceINR: 7400,
    type: "paid",
    level: "B2 Professional Focus",
    duration: "6 Weeks",
    lessonsCount: 16,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Let's align your corporate vocabulary. Write clean business correspondence, understand contracts, and lead summits."
    },
    desc: "Master the terminology of European finance, trade, business structures, and formal corporate agreements.",
    longDesc: "Crucial for specialists operating in Brussels, Geneva, and Paris. Learn standard templates for business documents and professional letters.",
    features: ["15 contract and business correspondence template records", "Key financial terminology booklet", "Meeting protocols"],
    syllabus: [
      { week: "Weeks 1-2", topic: "Corporate Correspondence", detail: "Writing elegant business letters with appropriate opening and closing formulas." },
      { week: "Weeks 3-4", topic: "Commercial Contracts Syntax", detail: "Understanding terms of liability, breach, compensation, and general provisions." },
      { week: "Weeks 5-6", topic: "Chairing Corporate Conferences", detail: "Directing discussions, presenting charts, and summarizing items with precision." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80", // Office business meeting
    color: "border-brand-slate"
  },
  {
    id: "course_cinema_nouvelle_vague",
    title: "Le Cinéma d'Auteur",
    subtitle: "From Godard to Sciamma",
    priceUSD: 40,
    priceCAD: 55,
    priceINR: 3300,
    type: "paid",
    level: "B1 Descriptive Dialogue",
    duration: "4 Weeks",
    lessonsCount: 10,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Bonjour! Let's explore the revolutionary camera angles of the French New Wave and express visual opinions with style."
    },
    desc: "Critique cinematic style, analyze screenplays, and discuss visual framing techniques.",
    longDesc: "Gain vocab to debate movie arcs, cinematic structures, and character designs with native Parisian style.",
    features: ["10 cinematic screenplay study models", "Modern critical review checklists", "Artistic interview recordings"],
    syllabus: [
      { week: "Week 01", topic: "The New Wave Revolution", detail: "Analyzing Godard's jump cuts, Truffaut's pacing, and independent cinema vocabulary." },
      { week: "Week 02", topic: "Poetic Realism Screenplays", detail: "Discussing character tragedy and 1930s dialogue models." },
      { week: "Weeks 3-4", topic: "Contemporary French Auteur Film", detail: "Analyzing themes, visual composition, and writing a comprehensive critique." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80", // Movie cinema
    color: "border-brand-slate"
  },
  {
    id: "course_contes_fables",
    title: "Contes de Fées & Fables Littéraires",
    subtitle: "Storytelling and Oral Flow",
    priceUSD: 39,
    priceCAD: 54,
    priceINR: 3200,
    type: "paid",
    level: "A2 Storytelling Frame",
    duration: "4 Weeks",
    lessonsCount: 10,
    tutor: {
      name: "Amélie Rousseau",
      title: "Classical Prose Specialist",
      avatarInitials: "AR",
      voiceText: "Enter the world of La Fontaine. Storytelling is the fastest way to master past tenses in a warm, comfortable voice."
    },
    desc: "Read classical French fables, improve narrative speech pacing, and practice past tense tenses seamlessly.",
    longDesc: "Examine Aesop-inspired fables by Jean de La Fontaine. Master the delicate balance of Imparfait and Passé Composé through narration.",
    features: ["Illustrated fables booklet (bilingual edition)", "Verb conjugation narrative charts", "Audio feedback reviews"],
    syllabus: [
      { week: "Week 01", topic: "The Art of 'Il était une fois'", detail: "Setting the scene utilizing rich narrative descriptions and atmospheric past tenses." },
      { week: "Week 02", topic: "The Anthropomorphic Animals of La Fontaine", detail: "Fables like 'Le Corbeau et le Renard'; memorizing descriptive adjectives." },
      { week: "Weeks 3-4", topic: "Moral Statements and Syntactical Piths", detail: "Formulating crisp, punchy moral conclusions in graceful compound sentences." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80", // Elegant magical book cover
    color: "border-brand-slate"
  },
  {
    id: "course_vocab_voyage",
    title: "Le Guide du Voyageur",
    subtitle: "Exquisite Touring and Hotels",
    priceUSD: 29,
    priceCAD: 40,
    priceINR: 2400,
    type: "paid",
    level: "A1 Survival Elements",
    duration: "3 Weeks",
    lessonsCount: 8,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Unlock the city of light with total ease. Master booking luxury hotels, traveling with style, and navigating boutiques."
    },
    desc: "Check-in at luxury Parisian hotels, request room configurations, and master shopping dialogue with absolute poise.",
    longDesc: "Train your ears to understand native French concierges and express precise, courteous needs without relying on English translators.",
    features: ["Interactive traveler scenario cards", "Luxury shopping and hotel phrases", "Audio guides for local markets"],
    syllabus: [
      { week: "Week 01", topic: "Luxury Hotel Check-In Protocols", detail: "Courteous request forms, specifying amenities, and resolving room details." },
      { week: "Week 02", topic: "Sartorial Shopping Etiquette", detail: "Browsing, requesting sizing, checking materials, and paying elegantly with Paris boutiques." },
      { week: "Week 03", topic: "Artisanal Market Interactions", detail: "Navigating local open-air food markets, asking for weights, and choosing perfect items." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80", // Hotel lobby
    color: "border-brand-slate"
  },
  {
    id: "course_revolutions",
    title: "The Physics of French Revolutions",
    subtitle: "Political Rhetoric & Manifestos",
    priceUSD: 115,
    priceCAD: 158,
    priceINR: 9600,
    type: "paid",
    level: "C1 Historical Rhetoric",
    duration: "6 Weeks",
    lessonsCount: 15,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "The written word shaped human rights. Together we will study the original texts of 1789 and absolute political debates."
    },
    desc: "Deconstruct the historic rhetoric of 1789, reading manifestos and studying political pamphlets of the Enlightenment.",
    longDesc: "Enrich your speaking with persuasive operators. Study speech models of Robespierre, Lafayette, and discuss historical changes in statehood.",
    features: ["Modern scans of historic declarations", "Argument construction guides", "Debate exercises on governance"],
    syllabus: [
      { week: "Weeks 1-2", topic: "Declaration of Human Rights", detail: "Linguistic analysis of original articles, semantic definitions of freedom and law." },
      { week: "Weeks 3-4", topic: "The Enlightenment Philosophers", detail: "Rousseau and Voltaire's political pamphlets; constructing complex logical links." },
      { week: "Weeks 5-6", topic: "Industrialization & Social Pamphlets", detail: "Understanding the evolution of modern French political discourse and debating social issues." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1546032994-380af74c5d0e?auto=format&fit=crop&w=800&q=80", // Old paper ink
    color: "border-brand-slate"
  },
  {
    id: "course_baudelaire_spleen",
    title: "Le Spleen de Paris",
    subtitle: "Deciphering Melancholy Prose",
    priceUSD: 79,
    priceCAD: 108,
    priceINR: 6500,
    type: "paid",
    level: "C2 Master Literature",
    duration: "5 Weeks",
    lessonsCount: 12,
    tutor: {
      name: "Vidhi Patel",
      title: "Founder & Academic Director",
      avatarInitials: "VP",
      voiceText: "Mon ami, we shall enter the atmospheric, dark streets of Baudelaire’s prose poetry. Speak with the weight of raw truth."
    },
    desc: "Read, translate, and analyze Charles Baudelaire's exquisite prose poetry collections.",
    longDesc: "For high-status poetry patrons. Study the absolute peak of modern prose style, exploring urban isolation and aesthetic transience.",
    features: ["Prose poetry bilingual annotated text corpus", "Baudelaire stylistic catalog", "Bilingual analytical feedback"],
    syllabus: [
      { week: "Week 01", topic: "Spleen and Urban Isolation", detail: "Reading 'Le Joujou du Pauvre' and analyzing sociological class divisions." },
      { week: "Weeks 2-3", topic: "The Flight of Time and Nostalgia", detail: "Stretches of beautiful, transient descriptions in 'L'Étranger' and 'L'Invitation au Voyage'." },
      { week: "Weeks 4-5", topic: "Metaphor Sequencing Masterclass", detail: "Synthetically replicating Baudelaire’s stylistic flows and presenting your oral thesis." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=800&q=80", // Paris lamp post rain
    color: "border-brand-slate"
  },
  {
    id: "course_argot_parisien",
    title: "L'Argot et la Culture Populaire",
    subtitle: "Street French & Conversational Slang",
    priceUSD: 35,
    priceCAD: 48,
    priceINR: 2900,
    type: "paid",
    level: "B1 Conversational",
    duration: "3 Weeks",
    lessonsCount: 9,
    tutor: {
      name: "Sylvain Dubois",
      title: "Senior Phonetic Engineer",
      avatarInitials: "SD",
      voiceText: "Speak like a real Parisian in the street! Let's decode Verlan, casual acronyms, and elegant colloquialisms."
    },
    desc: "Understand casual street French, master 'Verlan' slang, and speak comfortably in casual setups.",
    longDesc: "Ditch textbook rigidity. Gain practical understanding of casual contractions, everyday metaphors, and colloquial spoken formulas.",
    features: ["Modern urban jargon list", "Texting and social media chat transcripts", "Acoustic guides for casual pacing"],
    syllabus: [
      { week: "Week 01", topic: "The Rules of Verlan", detail: "Deconstructing syllables, back-slang matrices like 'meuf', 'keuf', 'ouf'." },
      { week: "Week 02", topic: "Everyday Urban Shortcuts", detail: "Omitting the 'ne' in negation, fast contractions, and Parisian rhythmic fillers." },
      { week: "Week 03", topic: "Idioms of the Modern Café", detail: "Casual conversation formulas for chatting with friends, planning outings, and street etiquette." }
    ],
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80", // Street paris cafe chairs
    color: "border-brand-slate"
  }
];
