import { RoadmapTier, LibraryBook, Flashcard } from "../types";

export const ROADMADS_DATA: RoadmapTier[] = [
  {
    id: "echauffement",
    title: "L'Échauffement",
    subtitle: "The Warmup & Foundational Resonances",
    level: "Tier I (Débutant)",
    themeColor: "indigo",
    description: "Align your posture, master French vocalization, and unlock elegant introductory scripts designed to establish trust and presence.",
    modules: [
      {
        id: "m1",
        title: "La Phonétique Initiale",
        description: "The physics of the French acoustic space. Shaping vowels and understanding silent endings.",
        duration: "45 mins",
        vocabulary: [
          { fr: "Enchanté", en: "Delighted", pronunciation: "ahn-shahn-tay" },
          { fr: "S'il vous plaît", en: "Please (formal)", pronunciation: "seel-voo-play" },
          { fr: "La lune", en: "The moon (practicing the tight 'u')", pronunciation: "lah luhn" }
        ],
        keyConcept: "The French lips-forward projection: contrast the 'u' sound in 'lune' with the 'ou' sound in 'loup'."
      },
      {
        id: "m2",
        title: "Les Salutations Nobles",
        description: "Authentic, respectful greetings. Move beyond 'Ça va' into professional Parisian reception.",
        duration: "60 mins",
        vocabulary: [
          { fr: "Comment allez-vous ?", en: "How are you doing? (formal)", pronunciation: "koh-mahn-tah-lay-voo" },
          { fr: "Je me porte à merveille", en: "I am doing wonderfully", pronunciation: "zhuh muh port ah mair-vay" },
          { fr: "Au plaisir de vous revoir", en: "To the pleasure of seeing you again", pronunciation: "oh play-zeer duh voo ruh-vwahr" }
        ],
        keyConcept: "Liaisons and flow: linking silent trailing consonants to the next starting vowel."
      }
    ]
  },
  {
    id: "cafe_conv",
    title: "Café Conversations",
    subtitle: "Fluid Spontaneous Rhetoric",
    level: "Tier II (Intermédiaire)",
    themeColor: "amber",
    description: "Emerge into active cultural discussions. Speak comfortably about art, literature, and the Parisian way of living with wit and appropriate tempo.",
    modules: [
      {
        id: "m3",
        title: "L'Art de Flâner",
        description: "To wander aimlessly taking in the city. Discussing urban layouts, preferences, and aesthetic appreciation.",
        duration: "75 mins",
        vocabulary: [
          { fr: "Un flâneur", en: "A passionate, aimless urban explorer", pronunciation: "uhn flah-nœr" },
          { fr: "Émerveillé", en: "Filled with wonder / amazed", pronunciation: "ay-mair-vay-yay" },
          { fr: "Le bistrot du coin", en: "The local neighborhood bistro", pronunciation: "luh bees-tro doo kwahn" }
        ],
        keyConcept: "Using 'Subjonctif Présent' to express desire or appreciation when talking about artistic views."
      },
      {
        id: "m4",
        title: "La Table et l'Esprit",
        description: "Master culinary conversational etiquette. Expressing elegant sensory descriptions and gastronomy dialogue.",
        duration: "90 mins",
        vocabulary: [
          { fr: "C'est un régal !", en: "It's an ultimate delight!", pronunciation: "say tuhn ray-gahl" },
          { fr: "La haute cuisine", en: "Gourmet master gastronomy", pronunciation: "lah oht kwee-zeen" },
          { fr: "Savourer", en: "To savor with contemplation", pronunciation: "sah-voo-ray" }
        ],
        keyConcept: "Partitive articles (du, de la, des) and their correct deployment in sophisticated culinary discussions."
      }
    ]
  },
  {
    id: "grammaire_vivante",
    title: "La Grammaire Vivante",
    subtitle: "Living Architecture of Expression",
    level: "Tier III (Avancé)",
    themeColor: "emerald",
    description: "Treat grammar not as dry rules, but as dynamic architecture that forms the elegant spine of your ideas.",
    modules: [
      {
        id: "m5",
        title: "Le Passé Simple & L'Imparfait",
        description: "The delicate interplay between historic action and atmospheric background description.",
        duration: "105 mins",
        vocabulary: [
          { fr: "Soudain, il s'en alla", en: "Suddenly, he left (Passé Simple)", pronunciation: "soo-dahn, eel sah-nah-lah" },
          { fr: "C'était un soir d'été", en: "It was a summer evening (Imparfait)", pronunciation: "say-tay tuhn swahr day-tay" }
        ],
        keyConcept: "Deploying the Imparfait for long-term emotional status and Passé Simple for precise historical pivot strokes."
      },
      {
        id: "m6",
        title: "Les Nuances du Subjonctif",
        description: "Entering the subjunctive state of mind: expressing doubts, wishes, orders, and emotional necessity.",
        duration: "120 mins",
        vocabulary: [
          { fr: "Bien qu'il soit tard", en: "Even though it is late (Subjunctive 'soit')", pronunciation: "byahn keel swah tahr" },
          { fr: "Il convient que vous sachiez", en: "It is appropriate that you know", pronunciation: "eel cohn-vyahn kuh voo sah-shee-ay" }
        ],
        keyConcept: "Triggering subjunctive immediately after key concessive conjunctions like 'bien que' or 'quoique'."
      }
    ]
  },
  {
    id: "cercle_litteraire",
    title: "Le Cercle Littéraire",
    subtitle: "La Retraite Philosophique & Classical Poetry",
    level: "Tier IV (Maître)",
    themeColor: "rose",
    description: "Analyze and debate classic works of French literature. Write and speak in high academic prose, exploring philosophy, poetry, and tragedy.",
    modules: [
      {
        id: "m7",
        title: "Le Romantisme de Victor Hugo",
        description: "Deep dive into 'Les Misérables'. Navigating high human suffering and social critique in premium sentence flows.",
        duration: "150 mins",
        vocabulary: [
          { fr: "La rédemption", en: "The redemption", pronunciation: "lah ray-dahmp-syohn" },
          { fr: "L'abîme de l'âme", en: "The abyss of the soul", pronunciation: "lah-beem duh lah-m" }
        ],
        keyConcept: "Anaphoric rhetoric styling: how Victor Hugo repeats word sequences to construct poetic gravity."
      },
      {
        id: "m8",
        title: "La Prose Existentialiste",
        description: "Existential exploration with Albert Camus and Jean-Paul Sartre. Formulating absolute freedom structures, choice, and absurdity.",
        duration: "180 mins",
        vocabulary: [
          { fr: "L'absurdité du destin", en: "The absurdity of destiny", pronunciation: "lahb-soor-dee-tay doo des-tahn" },
          { fr: "La liberté absolue", en: "Absolute, untamed freedom", pronunciation: "lah lee-bair-tay ahb-so-loo" }
        ],
        keyConcept: "Using passive-reflexive verbs ('se faire', 'se trouver') to capture detachment in modern philosophy debates."
      }
    ]
  }
];

export const GENERAL_FLASHCARDS: Flashcard[] = [
  {
    id: "f1",
    french: "Vouloir, c'est pouvoir",
    english: "Where there is a will, there is a way",
    phonetic: "/vu.lwaʁ sɛ pu.vwaʁ/",
    tip: "A crisp call to human agency. Pitch both verbs with equal prominence.",
    category: "Philosophy",
    level: "Débutant"
  },
  {
    id: "f2",
    french: "Le cœur a ses raisons que la raison ne connaît point",
    english: "The heart has its reasons which reason knows nothing of",
    phonetic: "/lə kœʁ a se ʁɛ.zɔ̃ kə la ʁɛ.zɔ̃ nə kɔ.nɛ pwɛ̃/",
    tip: "By Blaise Pascal. Note the negation 'ne connaissez ... point' as an elegant alternative to 'pas'.",
    category: "Literature",
    level: "Avancé"
  },
  {
    id: "f3",
    french: "Faire la grasse matinée",
    english: "To sleep in late / stay in bed",
    phonetic: "/fɛʁ la ɡʁas ma.ti.ne/",
    tip: "Literally 'to do the fat morning'. Warm conversational phrase.",
    category: "Everyday French",
    level: "Intermédiaire"
  },
  {
    id: "f4",
    french: "Un coup de foudre",
    english: "Love at first sight (or a strike of lightning)",
    phonetic: "/œ̃ ku də fudʁ/",
    tip: "Maintain a sharp, clean sound of 'cou' followed by the fast roll of the 'r' in foudre.",
    category: "Everyday French",
    level: "Débutant"
  },
  {
    id: "f5",
    french: "Il faut cultiver notre jardin",
    english: "We must cultivate our garden",
    phonetic: "/il fo kyl.ti.ve nɔtʁ ʒaʁ.dɛ̃/",
    tip: "By Voltaire in Candide. The gold standard for self-cultivation and personal presence.",
    category: "Philosophy",
    level: "Avancé"
  },
  {
    id: "f6",
    french: "Petit à petit, l'oiseau fait son nid",
    english: "Little by little, the bird builds its nest",
    phonetic: "/pə.ti t‿a pə.ti l‿wa.zo fɛ sɔ̃ ni/",
    tip: "Perfect for language learners. Notice the liaison between petit and à.",
    category: "Idioms",
    level: "Débutant"
  },
  {
    id: "f7",
    french: "Être sur son trente-et-un",
    english: "To be dressed to the nines / dressed exquisitely",
    phonetic: "/ɛtʁ syʁ sɔ̃ tʁɑ̃t.e.œ̃/",
    tip: "Elegant expression. Perfect for our dress code at 'The French Circle' salons.",
    category: "Style & Culture",
    level: "Intermédiaire"
  }
];

export const BIBLIOTHEQUE_BOOKS: LibraryBook[] = [
  {
    id: "petit_prince",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    difficulty: "Débutant",
    chapters: [
      {
        title: "Chapitre I: L'invisible Essentiel",
        fr: [
          "Lorsque j'avais six ans j'ai vu, une fois, une magnifique image, dans un livre sur la Forêt Vierge qui s'appelait 'Histoires Vécues'.",
          "Ça représentait un serpent boa qui avalait un fauve.",
          "J'ai beaucoup réfléchi ensuite sur les aventures de la jungle et, à mon tour, j'ai réussi, avec un crayon de couleur, à tracer mon premier dessin.",
          "Mon dessin numéro 1. Il était comme ça : un chapeau qui cachait en réalité un éléphant à l'intérieur."
        ],
        en: [
          "When I was six years old I saw, once, a magnificent picture in a book about the Virgin Forest called 'True Stories'.",
          "It showed a boa constrictor swallowing a wild beast.",
          "I thought deeply then about the adventures of the jungle and, in my turn, succeeded, with a colored pencil, in drawing my first sketch.",
          "My drawing number 1. It was like this: a hat that was in reality hiding an elephant inside."
        ]
      }
    ]
  },
  {
    id: "les_miserables",
    title: "Les Misérables",
    author: "Victor Hugo",
    difficulty: "Avancé",
    chapters: [
      {
        title: "Jean Valjean et l'Aube de la Conscience",
        fr: [
          "L'homme n'est pas fait pour être brisé par la loi sociale.",
          "Jean Valjean s'était couché sur la terre, les yeux fixés sur la nuit étoilée de Digne.",
          "Il revoyait sa dure peine de dix-neuf ans au bagne, souvenir lourd et glacial.",
          "Soudain, une clarté divine envahit son esprit fatigué par la colère.",
          "Monseigneur Bienvenu venait de lui offrir, avec deux chandeliers d'argent, l'entièreté de son âme rachetée."
        ],
        en: [
          "Man is not made to be broken by the social law.",
          "Jean Valjean lay on the earth, eyes fixed on the starry night of Digne.",
          "He saw again his harsh penalty of nineteen years in the galleys, a heavy and icy memory.",
          "He was suddenly seized by a divine clarity that invaded his anger-weary mind.",
          "Bishop Bienvenu had just offered him, with two silver candlesticks, the entirety of his redeemed soul."
        ]
      }
    ]
  }
];
