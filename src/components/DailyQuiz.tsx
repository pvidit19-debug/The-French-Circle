import React, { useState, useEffect } from "react";
import { 
  Sparkles, Award, Clock, ArrowRight, CheckCircle2, XCircle, 
  HelpCircle, RefreshCw, Volume2, Bookmark, Flame, Zap, Play, Trophy
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ProgressMetric } from "../types";
import { updatePointsInDB } from "../lib/firebase";

interface DailyQuizProps {
  progress: ProgressMetric;
  user: any;
  onUpdateProgress: (update: Partial<ProgressMetric>) => void;
  onSetView: (viewId: string) => void;
}

interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_DATA: Record<string, Question[]> = {
  "A1": [
    {
      id: 1,
      text: "What does the elegant greeting 'Enchanté' stand for in conversation?",
      options: [
        "Goodbye forever",
        "Delighted / Pleased to meet you",
        "How much does this cost?",
        "Please speak slower"
      ],
      correctIndex: 1,
      explanation: "Enchanté is a classical greeting spoken by the French to express absolute pleasure or delight upon meeting someone new."
    },
    {
      id: 2,
      text: "Which of the following describes the correct physical pronunciation stance for 'l'union'?",
      options: [
        "A wide open jaw, sounding like the English word 'onion'",
        "Lips pulled flat sideways, projecting a sharp 'ee' sound",
        "A tight, lips-forward projection forming a high-resonance 'u' sound",
        "Completely drop the entire first syllable in modern Paris speech"
      ],
      correctIndex: 2,
      explanation: "French vowels like 'u' require bringing the lips completely forward in a circular shape while placing the tongue forward."
    },
    {
      id: 3,
      text: "Which salutation is considered the most noble and respectful to use in an intellectual salon?",
      options: [
        "Heille, salut !",
        "Ça va ?",
        "Comment allez-vous ?",
        "Quoi de neuf ?"
      ],
      correctIndex: 2,
      explanation: "'Comment allez-vous ?' is the gold standard formal greeting, showing elegance and authentic phonetic respect."
    },
    {
      id: 4,
      text: "What is the polite translation of 'S'il vous plaît'?",
      options: [
        "Thank you very much",
        "Please (formal / noble)",
        "Excuse me, sir",
        "You're welcome"
      ],
      correctIndex: 1,
      explanation: "'S'il vous plaît' literally means 'If it pleases you,' expressing classical, high-regard politeness."
    },
    {
      id: 5,
      text: "Which final vowel is completely silent in vocalizing 'Je parle'?",
      options: [
        "The letter 'a'",
        "The letter 'p'",
        "The final letter 'e'",
        "The entire word is silent"
      ],
      correctIndex: 2,
      explanation: "In standard French conjugation, the final 'e' of first-person present verbs is not voiced. It is muted to rest the syllables."
    },
    {
      id: 6,
      text: "Translate the classical encouraging proverb: 'Petit à petit, l'oiseau fait son nid.'",
      options: [
        "Little by little, the bird builds its nest",
        "Birds of a feather flock together",
        "A bird in the hand is worth two in the bush",
        "To sleep late in the cozy morning"
      ],
      correctIndex: 0,
      explanation: "This beautiful classic proverb means 'Little by little, the bird makes its nest,' celebrating progressive learning consistency."
    },
    {
      id: 7,
      text: "What does 'Un coup de foudre' literally translate to, and what idiom does it represent?",
      options: [
        "A cup of soup; meaning a warm, hearty winter recipe",
        "A strike of lightning; meaning love at first sight",
        "A sudden blow; meaning an unexpected financial bill",
        "A gentle touch; meaning a poetic literary critique"
      ],
      correctIndex: 1,
      explanation: "L'éclair (lightning strikes) symbolises a sudden, overwhelming coup de foudre: love at first sight."
    },
    {
      id: 8,
      text: "In French grammar, all nouns possess a gender assignment. Is 'la lune' (the moon) feminine or masculine?",
      options: [
        "Masculine",
        "Feminine",
        "Neuter (does not exist in French)",
        "It changes based on the solar position"
      ],
      correctIndex: 1,
      explanation: "'La lune' is feminine, accompanied by the article 'la', in contrast with 'le soleil' which is masculine."
    },
    {
      id: 9,
      text: "Identify the infinitive form of the conjugation 'suis' (e.g., 'Je suis').",
      options: [
        "Suivre (to follow)",
        "Être (to be)",
        "Avoir (to have)",
        "Savoir (to know)"
      ],
      correctIndex: 1,
      explanation: "'Je suis', 'tu es', 'il est' are conjugations of the ultimate auxiliary verb 'Être' (to be)."
    },
    {
      id: 10,
      text: "Which of the following options means 'The book' formatted beautifully?",
      options: [
        "La livre",
        "Le livre",
        "Un livre",
        "L'écrivain"
      ],
      correctIndex: 1,
      explanation: "'Le livre' is masculine. Note that 'La livre' means a pound of weight or currency, so gender is essential!"
    },
    {
      id: 11,
      text: "What is an exceptionally elegant, formal response to 'Merci' (Thank you) from a customer?",
      options: [
        "De rien",
        "Je vous en prie",
        "Pas de problème",
        "Ouais, t'inquiète"
      ],
      correctIndex: 1,
      explanation: "'Je vous en prie' represents 'I beg you of it' or 'You are most welcome,' showing authentic Parisian elegance."
    },
    {
      id: 12,
      text: "What is the literal translation of the compound word 'Bonjour'?",
      options: [
        "Beautiful jour",
        "Good day / Good morning",
        "Welcome back",
        "Have a nice evening"
      ],
      correctIndex: 1,
      explanation: "Bonjour is formed from 'bon' (good) and 'jour' (day), standard greeting used from sunrise to dusk."
    },
    {
      id: 13,
      text: "How do you translate the question helper 'Where' into elegant French?",
      options: [
        "Qui",
        "Quand",
        "Où",
        "Pourquoi"
      ],
      correctIndex: 2,
      explanation: "'Où' with a grave accent means 'Where.' Note that 'ou' without an accent means 'or'."
    },
    {
      id: 14,
      text: "Which structure represents the correct classic negative sentence 'I do not speak'?",
      options: [
        "Je parle pas",
        "Je ne parle pas",
        "Je ne pas parle",
        "Ne parle pas je"
      ],
      correctIndex: 1,
      explanation: "Classic negation wraps around the conjugated verb with 'ne [verb] pas'."
    },
    {
      id: 15,
      text: "What is the philosophical meaning of 'Vouloir, c'est pouvoir'?",
      options: [
        "Voltaire is powerful",
        "To want is to be able to do (Where there is a will, there's a way)",
        "To power through classical books",
        "Learning French opens doors"
      ],
      correctIndex: 1,
      explanation: "This classic maxim motivates students that high dedication and 'vouloir' (wanting/willingness) inevitably yields 'pouvoir' (power/ability)."
    }
  ],
  "A2": [
    {
      id: 1,
      text: "What does the elegant everyday French idiom 'Faire la grasse matinée' represent?",
      options: [
        "To make a heavy Parisian butter pancake",
        "To sleep in late and stay cozy in bed during mornings",
        "To go for a rigorous morning walk along the Seine",
        "To speak French in a deep, gravelly voice"
      ],
      correctIndex: 1,
      explanation: "Literally 'to do the fat morning,' this idiom refers beautifully to dynamic relaxation, sleeping in, or resting in bed."
    },
    {
      id: 2,
      text: "In Parisian phonetics, how is the liaison pronounced in the plural 'Les amis'?",
      options: [
        "Keep a distinct pause between the two words, pronouncing neither 's' nor 'a'",
        "The trailing 's' is pronounced as a sharp 'z' sound flowing into 'amis'",
        "The trailing 's' turns into a silent mute nasal 'on' sound",
        "The 's' is pronounced exactly like a harsh English 's' hiss"
      ],
      correctIndex: 1,
      explanation: "When a plural article ending in a silent 's' meets a word starting with an open vowel, a soft vocal z-liaison is born."
    },
    {
      id: 3,
      text: "What is the feminine singular form of the irregular adjective 'beau' (beautiful)?",
      options: [
        "Beautée",
        "Belle",
        "Bel",
        "Beaux"
      ],
      correctIndex: 1,
      explanation: "'Beau' becomes 'belle' in the feminine singular, e.g. 'une belle lune'."
    },
    {
      id: 4,
      text: "Which of the following collections represents the classic 'Partitive Articles'?",
      options: [
        "Le, la, les",
        "Un, une, des",
        "Du, de la, des",
        "Ce, cette, ces"
      ],
      correctIndex: 2,
      explanation: "Partitive articles (du, de la, des) define an undefined or partial amount, such as 'du pain' (some bread)."
    },
    {
      id: 5,
      text: "What does are you doing when you are 'sur son trente-et-un'?",
      options: [
        "You are counting up to thirty-one items",
        "You are celebrating your thirty-first birthday",
        "You are dressed to the nines / wearing exquisite noble attire",
        "You are thirty-one minutes late to a literature salon"
      ],
      correctIndex: 2,
      explanation: "'Être sur son trente-et-un' is a delightful cultural idiom for being elegantly, formally, or impeccably dressed."
    },
    {
      id: 6,
      text: "Identify the irregular past participle for the common verb 'Prendre' (to take).",
      options: [
        "Prendu",
        "Pris",
        "Prené",
        "Prisat"
      ],
      correctIndex: 1,
      explanation: "The verb 'Prendre' is highly irregular, yielding the past participle 'pris' (e.g., 'J'ai pris un café')."
    },
    {
      id: 7,
      text: "If a French companion says 'Je me porte à merveille', how are they feeling?",
      options: [
        "They are carrying a heavy basket of apples",
        "They are doing absolutely wonderfully or marvelously",
        "They are feeling extremely lost in the Paris metro",
        "They want to buy an expensive gold painting"
      ],
      correctIndex: 1,
      explanation: "Literally 'I carry myself marvelously,' this is an exquisite, high-register alternative to saying 'Ça va bien'."
    },
    {
      id: 8,
      text: "What type of food or social local establishment is a traditional 'bistrot du coin'?",
      options: [
        "An elite Michelin-star restaurant requiring three months reservation",
        "A cozy, friendly local street-corner coffee/dining bistro",
        "A traditional ancient French castle's grand kitchen room",
        "A street food cart selling dynamic sweet crepes"
      ],
      correctIndex: 1,
      explanation: "'Le bistrot du coin' is the friendly neighborhood corner establishment where locals gather for simple meals."
    },
    {
      id: 9,
      text: "What is the fundamental stylistic distinction between the pronouns 'tu' and 'vous'?",
      options: [
        "'Tu' is used for animals, while 'vous' is reserved strictly for citizens",
        "'Tu' is for informal/intimate chats; 'vous' is for formal, noble, or plural addressing",
        "'Vous' is only voiced in Southern France provincial regions",
        "There is no difference in modern everyday French speech"
      ],
      correctIndex: 1,
      explanation: "French uses the active 'tu' for close friends/peers (tutoiement) and 'vous' for respect, hierarchy, and groups (vouvoiement)."
    },
    {
      id: 10,
      text: "How do you translate 'inexpensive' or 'cheap' into elegant, classic French?",
      options: [
        "Pas cher",
        "Bon marché",
        "Gratuit",
        "Faible prix"
      ],
      correctIndex: 1,
      explanation: "'Bon marché' (literally 'good market') is a timeless, polished expression to declare a reasonable or inexpensive price."
    },
    {
      id: 11,
      text: "Which of the following verbs represents 'to travel'?",
      options: [
        "Travailler",
        "Voyager",
        "Voler",
        "Vendre"
      ],
      correctIndex: 1,
      explanation: "'Voyager' is to travel. Be careful: 'Travailler' means 'to work'!"
    },
    {
      id: 12,
      text: "What does the expression 'Au plaisir de vous revoir' stand for?",
      options: [
        "I will see you tomorrow at nine",
        "To the pleasure of seeing you again (elegant sign-off)",
        "Please repeat that statement",
        "It was my mistake, I apologize"
      ],
      correctIndex: 1,
      explanation: "An extremely polite and graceful closing formula, indicating high-regard anticipation of a future meeting."
    },
    {
      id: 13,
      text: "Which phonetic rule matches standard accent reduction in classical French speech?",
      options: [
        "Force each syllable to trigger an explosive heavy stress",
        "Drop absolute silent final letters like 't', 's', 'd' unless bridged by z/t liaisons",
        "Vocalize every single ending letter with clear nasal breathing",
        "Speak as fast as possible to camouflage syntax errors"
      ],
      correctIndex: 1,
      explanation: "Classic French rhythm depends on dropping unpronounced final consonants while keeping smooth transitions between words."
    },
    {
      id: 14,
      text: "Translate the noun 'l'oiseau' which builds its nest 'petit à petit'.",
      options: [
        "The flower",
        "The bird",
        "The river",
        "The butterfly"
      ],
      correctIndex: 1,
      explanation: "'L'oiseau' is the bird. The spelling includes nearly all French vowels, making it a beautiful phonetic exercise."
    },
    {
      id: 15,
      text: "Understand the core meaning of the common verb 'Découvrir'.",
      options: [
        "To cover up completely",
        "To discover / uncover / find out",
        "To describe with painting brush strokes",
        "To decide without consultation"
      ],
      correctIndex: 1,
      explanation: "'Découvrir' means to discover, explore, or pull off a cover to reveal something magnificent."
    }
  ],
  "B1/B2": [
    {
      id: 1,
      text: "What is the core physical & intellectual practice of 'L'Art de Flâner'?",
      options: [
        "Writing formal administrative reports on town boundaries",
        "Wandering leisurely around the boulevards of Paris to observe life and art",
        "Running quickly through museum rooms to check off checklists",
        "Practicing classical operatic projection with deep chest resonance"
      ],
      correctIndex: 1,
      explanation: "Coined as a French culinary-literary art, 'flâner' is strolling aimlessly to experience, reflect, and enjoy the urban landscape."
    },
    {
      id: 2,
      text: "Under which syntactic condition must you explicitly invoke the 'Subjonctif Présent'?",
      options: [
        "When describing a single, objective completed historical event",
        "When expressing subjective necessity, doubt, intense emotion, or desire",
        "When stating an absolute mathematical static law or science constant",
        "Only when writing informal emails to family members"
      ],
      correctIndex: 1,
      explanation: "The subjunctive mood frames subjective states of mind—feelings, hypotheses, orders, desires, or doubts—typically after 'que'."
    },
    {
      id: 3,
      text: "Which of the following is the correct Subjunctive conjugation for 'Savoir' (nous form)?",
      options: [
        "Que nous savons",
        "Que nous sachions",
        "Que nous sussions",
        "Que nous savions"
      ],
      correctIndex: 1,
      explanation: "The stem of 'savoir' in subjunctive shifts to 'sach-', forming 'que nous sachions'. ('nous savions' is imparfait)."
    },
    {
      id: 4,
      text: "If Vidhi Patel serves an exquisite pastry and you say 'C'est un régal !', what are you stating?",
      options: [
        "It belongs to the local rules",
        "It is an absolute, ultimate gourmet delight!",
        "It is too sugary for my profile",
        "Please write down the exact recipe"
      ],
      correctIndex: 1,
      explanation: "'Un régal' means an exquisite culinary feast or treat, a beautiful way to compliment a gracious host."
    },
    {
      id: 5,
      text: "Complete using the correct subjunctive verb: 'Il convient que tu ___ la vérité.'",
      options: [
        "sais",
        "saches",
        "sait",
        "savait"
      ],
      correctIndex: 1,
      explanation: "'Il convient que' is an impersonal trigger of necessity, requiring the subjunctive 'tu saches' of the verb savoir."
    },
    {
      id: 6,
      text: "What is the primary function of partitive articles in elite dining conversation?",
      options: [
        "To designate exactly which specific chair to occupy",
        "To express variable or unspecified quantities of mass food/drink",
        "To count the exact numerical list of courses on a menu card",
        "To conjugate irregular reflexive verbs in future text formulas"
      ],
      correctIndex: 1,
      explanation: "Partitives indicate undefined amounts (e.g., 'Je veux de l'eau' vs. 'Je veux l'eau' which means 'I want the specific bottle of water')."
    },
    {
      id: 7,
      text: "What does are you studying when you explore 'la haute cuisine'?",
      options: [
        "The physics of hot air balloons",
        "Gourmet, artistic, and historically structured high-end master gastronomy",
        "Simple country farming techniques for harvesting grapes",
        "A set of informal kitchen cleaner manuals"
      ],
      correctIndex: 1,
      explanation: "La haute cuisine is the noble French artistic gastronomy system, characterized by extreme care, quality, and complex layouts."
    },
    {
      id: 8,
      text: "Which verbal mood is specifically crafted to express dynamic uncertainty, speculation, or conditional hopes?",
      options: [
        "L'indicatif",
        "Le conditionnel",
        "L'impératif",
        "Le gérondif"
      ],
      correctIndex: 1,
      explanation: "Le conditionnel structures ideas that depend on hypothetical parameters, such as 'Si j'avais du temps, je voyagerais' (If I had time I would travel)."
    },
    {
      id: 9,
      text: "Understand the sensory and mental definition of the verb 'Savourer'.",
      options: [
        "To quickly swallow without looking at the texture",
        "To contemplate and enjoy slowly with taste, awareness, and gratitude",
        "To cook with excessive burning temperature",
        "To criticize a dish in high-society journals"
      ],
      correctIndex: 1,
      explanation: "Savourer is the deliberate, slow, mindful act of tasting food or experiencing a poetic literary moment."
    },
    {
      id: 10,
      text: "What is the meaning of the beautiful French emotional word 'Époustouflant'?",
      options: [
        "Struggling to catch one's breath during a run",
        "Breathtaking, mind-boggling, or absolutely staggering",
        "Highly boring and repetitive administrative paperwork",
        "Extremely dusty older paper manuscripts"
      ],
      correctIndex: 1,
      explanation: "Époustouflant describes something so visually, intellectually, or acoustically marvelous that it leaves you astounded."
    },
    {
      id: 11,
      text: "Choose the correct relative pronoun for: 'La ville ___ j'habite est magnifique.'",
      options: [
        "que",
        "qui",
        "où",
        "dont"
      ],
      correctIndex: 2,
      explanation: "'Où' functions as a relative pronoun indicating place or time, coordinating 'the city in which / where I live'."
    },
    {
      id: 12,
      text: "Does the belief formulation 'croire que' (to believe that) require a subjunctive in the negative pattern?",
      options: [
        "No, it always sticks to indicatif",
        "Yes, expressing it in the negative (e.g. 'Je ne crois pas que') introduces doubt, triggering subjunctive",
        "Yes, but only in poetry classes",
        "It is prohibited to use 'croire' in negative structures"
      ],
      correctIndex: 1,
      explanation: "While positive belief ('Je crois qu'il est là') uses indicative, negative belief ('Je ne crois pas qu'il soit là') implies doubt, triggering the subjunctive."
    },
    {
      id: 13,
      text: "Which of the following is a very popular Parisian casual connector used to mean 'as a result' or 'consequently'?",
      options: [
        "Cependant",
        "Du coup",
        "Néanmoins",
        "Bref"
      ],
      correctIndex: 1,
      explanation: "'Du coup' is ubiquitous in conversational French, serving as a fluid linker for sudden or sequential consequences."
    },
    {
      id: 14,
      text: "If a student living in Lyon says they have 'le mal du pays', what are they describing?",
      options: [
        "They got food poisoning from a local cheese merchant",
        "They are experiencing homesickness / longing for their homeland",
        "They cannot stand the cold winter wind",
        "They are tired of studying irregular subjunctive verbs"
      ],
      correctIndex: 1,
      explanation: "Le mal du pays is homesickness. 'Mal' represents ache or pain, and 'pays' represents country/homeland."
    },
    {
      id: 15,
      text: "Complete using the correct subjunctive: 'Bien qu'il ___ tard, nous continuons à réciter Baudelaire.'",
      options: [
        "est",
        "soit",
        "sera",
        "était"
      ],
      correctIndex: 1,
      explanation: "'Bien que' (although) is a classic concessive conjunction that strictly requires the subjunctive mood ('soit')."
    }
  ],
  "C1/C2": [
    {
      id: 1,
      text: "Charles Baudelaire's poetry, specifically 'Les Fleurs du Mal', is the elegant bridge toward which movement?",
      options: [
        "Brutalist realism",
        "Symbolism & decadent aestheticism",
        "Modern hyper-minimalist telemetry",
        "Scientific materialism"
      ],
      correctIndex: 1,
      explanation: "Baudelaire pioneered Symbolist poetry, using rich synesthesia, decadent beauty, and complex psychological spaces."
    },
    {
      id: 2,
      text: "How does Victor Hugo deliberately construct rhetorical gravity in 'Les Misérables' prose chapters?",
      options: [
        "Adding continuous system metadata lists",
        "Anaphoric repetition, balanced sentence periods, and dramatic social contrasts",
        "Writing in extremely short, single-word telegrams",
        "Copying ancient medieval Latin grammar structures exactly"
      ],
      correctIndex: 1,
      explanation: "Victor Hugo deployed magnificent classical rhetorical templates, repeating initial phrases (anaphora) to create dramatic rhythm."
    },
    {
      id: 3,
      text: "Which prominent seventeenth-century philosopher wrote: 'Le cœur a ses raisons que la raison ne connaît point'?",
      options: [
        "Jean-Paul Sartre",
        "Blaise Pascal",
        "Albert Camus",
        "Michel Foucault"
      ],
      correctIndex: 1,
      explanation: "This celebrated quote is from Blaise Pascal in his work 'Pensées,' exploring the limits of pure rationalism."
    },
    {
      id: 4,
      text: "What does the romantic literary expression 'L'abîme de l'âme' stand for?",
      options: [
        "The deep forest pathway",
        "The abyss of the soul",
        "The physical throat resonance channel",
        "A traditional ancient Parisian well"
      ],
      correctIndex: 1,
      explanation: "'L'abîme de l'âme' represents the unfathomable depth, mystery, or profound torment within the human spirit."
    },
    {
      id: 5,
      text: "Sartre and Camus debated heavily in Parisian cafes over which fundamental concept of absurd existence?",
      options: [
        "The ideal structural size of the French baguette",
        "Existentialism, absolute personal choice, and the silence of the universe",
        "Implementing automated phonetic scoring scripts",
        "Medieval military fortification patterns along the Rhine"
      ],
      correctIndex: 1,
      explanation: "The mid-20th-century intellectual golden age focused on Existentialism and absurdity: how humans create meaning in a silent universe."
    },
    {
      id: 6,
      text: "What is the elegant, specific function of 'Le Passé Simple' in historic academic French literature?",
      options: [
        "To describe general, ongoing background weather parameters",
        "To convey completed, punctual, and highly structured narrative actions in written prose",
        "To speak casually with friends over a bistro cup of coffee",
        "To formulate present sub-surface commands for AI bots"
      ],
      correctIndex: 1,
      explanation: "Le Passé Simple is a specialized literary tense that locks completed historical events cleanly in written narrative form."
    },
    {
      id: 7,
      text: "In which towering classic of French literature does the noble convict Jean Valjean find redemption?",
      options: [
        "Madame Bovary",
        "Les Misérables",
        "La Peste",
        "Le Bourgeois Gentilhomme"
      ],
      correctIndex: 1,
      explanation: "Victor Hugo's 'Les Misérables' is the legendary story tracking Jean Valjean's spiritual ascension from convict to noble patron."
    },
    {
      id: 8,
      text: "Identify the tense and mood of the verb in: 'Il convient que vous sachiez.'",
      options: [
        "Indicatif Présent",
        "Subjonctif Présent",
        "Conditionnel Présent",
        "Subjonctif Imparfait"
      ],
      correctIndex: 1,
      explanation: "'Sachiez' is the Subjonctif Présent of the auxiliary/irregular verb 'savoir' (to know)."
    },
    {
      id: 9,
      text: "What does Voltaire's Candide ultimately symbolize when declaring 'Il faut cultiver notre jardin'?",
      options: [
        "Every citizen must buy a garden in Versailles",
        "We must avoid hopeless cosmic debates and diligently cultivate our own growth, work, and community",
        "Only farmers own the true rights to French literature",
        "To drink herbal tea every morning to cleanse the throat"
      ],
      correctIndex: 1,
      explanation: "Voltaire's masterpiece Candide concludes that instead of empty metaphysical speculation, we must focus on practical, local improvement."
    },
    {
      id: 10,
      text: "Which passive-reflexive phrase captures 'to find oneself' with sophisticated literary agency?",
      options: [
        "Je me trouve",
        "Se trouver",
        "Se faire voir",
        "S'avérer"
      ],
      correctIndex: 1,
      explanation: "'Se trouver' literally means 'to find oneself,' used elegantly to describe physical location or state of being."
    },
    {
      id: 11,
      text: "How does classical French Alexandrine poetry handle a silent 'e' at the end of a line (apocope)?",
      options: [
        "It must be heavily accented and forced in pronunciation",
        "It is systematically omitted from structural meter count (not counted as a syllable)",
        "It cancels the entire rhyme sequence of the stanza",
        "It requires a long dramatic pause of five seconds"
      ],
      correctIndex: 1,
      explanation: "In classical French verse, a mute 'e' at the hemistich or at the end of a line is not counted, maintaining syllable harmony."
    },
    {
      id: 12,
      text: "What does 'la rédemption' mean within Victor Hugo's prose style?",
      options: [
        "The financial payment of taxes",
        "The spiritual redemption and moral reclamation of a human soul",
        "The strict rules of the printing press",
        "An ancient military uniform worn by guards"
      ],
      correctIndex: 1,
      explanation: "'La rédemption' is the central theme of 'Les Misérables', describing how love, mercy and faith elevate human character."
    },
    {
      id: 13,
      text: "Which of the following describes the archetype of the nineteenth-century Parisian 'flâneur'?",
      options: [
        "A fast-paced messenger coordinating postal delivery",
        "An aimless, observant stroler who reflects on modern city life, architecture, and crowd psychology",
        "A local citizen advocating for military wall expansions",
        "A prominent chef designing sugar-paste display structures"
      ],
      correctIndex: 1,
      explanation: "The 'flâneur' was popularized by Baudelaire as an artistic, passionate spectator navigating the theater of Parisian expansion."
    },
    {
      id: 14,
      text: "How did Sartre and Camus fundamentally differ regarding the concept of the 'Absurd'?",
      options: [
        "Sartre believed it was a mathematical error; Camus believed it was an architectural grace",
        "Sartre focused on radical human freedom and raw action to forge essence; Camus focused on noble, quiet resistance without illusions",
        "Sartre completely rejected the absurd; Camus embraced it as a religious dogma",
        "They did not differ at all and wrote all treatises together"
      ],
      correctIndex: 1,
      explanation: "Camus rejected the label of existentialist, advocating for clear-eyed confrontation with the absurd, whereas Sartre built a system of radical freedom."
    },
    {
      id: 15,
      text: "In high classical rhetoric styling, what constitutes a 'Chiasme'?",
      options: [
        "An extremely long, continuous list of adjectives with commas",
        "A cross-wise, inverted syntactic alignment of terms (A-B-B-A pattern)",
        "Comparing a human to a metallic statue",
        "A sudden, dramatic break in the middle of a word"
      ],
      correctIndex: 1,
      explanation: "A chiasmus ('Chiasme') arranges concepts in ABBA order, e.g., 'Un roi pour la patrie, la patrie pour un roi' (A king for the homeland, the homeland for a king)."
    }
  ]
};

export default function DailyQuiz({ progress, user, onUpdateProgress, onSetView }: DailyQuizProps) {
  // Let's determine recommended level from points
  const getAutoLevel = () => {
    if (progress.points < 200) return "A1";
    if (progress.points < 500) return "A2";
    if (progress.points < 1000) return "B1/B2";
    return "C1/C2";
  };

  const [selectedLevel, setSelectedLevel] = useState<string>(getAutoLevel());
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>(QUIZ_DATA[getAutoLevel()]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [quizEnded, setQuizEnded] = useState<boolean>(false);
  
  // Custom speech feedback for question vocalization
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Claim points state
  const [pointsClaimed, setPointsClaimed] = useState<boolean>(false);

  // Sync questions list when level changes or on init
  useEffect(() => {
    setCurrentQuestions(QUIZ_DATA[selectedLevel]);
    // Reset index & score
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizEnded(false);
  }, [selectedLevel]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizEnded(false);
    setPointsClaimed(false);
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleVerifyAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    
    const correctIdx = currentQuestions[currentIndex].correctIndex;
    if (selectedOption === correctIdx) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < currentQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizEnded(true);
    }
  };

  // Speaks French explanation or option dynamically
  const handleHearSpeech = (text: string) => {
    if (isSpeaking) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = 0.88; 
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsSpeaking(false), 1200);
    }
  };

  const handleClaimPoints = async () => {
    if (pointsClaimed) return;
    
    // Reward of 150 points for completing a high-end 15 question test!
    const rewardXP = 150;
    
    try {
      if (user) {
        // Sync to Firestore Database
        await updatePointsInDB(user.uid, rewardXP, progress.points);
      }
      
      // Update global React app state
      onUpdateProgress({
        points: progress.points + rewardXP,
        cardsStudiedCount: progress.cardsStudiedCount + 5 // +5 custom card reviews
      });

      setPointsClaimed(true);
    } catch (err) {
      console.error("Error securing points synchronization:", err);
      // Still update React locally as recovery
      onUpdateProgress({
        points: progress.points + rewardXP
      });
      setPointsClaimed(true);
    }
  };

  const activeQuestion = currentQuestions[currentIndex];
  const percentScore = Math.round((score / currentQuestions.length) * 100);

  return (
    <div className="space-y-8" id="daily-quiz-framework">
      
      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="font-mono text-xs text-brand-gold tracking-[0.25em] uppercase font-bold flex items-center justify-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-brand-gold animate-bounce" /> CONVERSATIONAL QUIZ • DAILY QUESTS
        </span>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-brand-blue italic">
          15-Question Posture & Grammar Test
        </h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto" />
        <p className="text-sm font-sans text-gray-500 max-w-2xl mx-auto">
          Challenge your phonetic intuition, classic prose structure, and vocabulary alignment. Earn <span className="text-brand-gold font-bold">+150 Academic XP</span> upon validation!
        </p>
      </div>

      {!quizStarted && !quizEnded ? (
        /* Setup / Welcome view */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-brand-slate shadow-sm space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto text-brand-gold">
              <Trophy className="w-8 h-8 animate-pulse" />
            </div>
            
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-brand-blue">
                Select Your Linguistic Tier
              </h3>
              <p className="text-xs text-gray-400">
                The Institute recommends taking the tier corresponding to your current milestone.
              </p>
            </div>
          </div>

          {/* Tier Buttons */}
          <div className="grid grid-cols-2 gap-3.5">
            {["A1", "A2", "B1/B2", "C1/C2"].map((lvl) => {
              const isRecommended = getAutoLevel() === lvl;
              const isSelected = selectedLevel === lvl;
              
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? "bg-brand-blue border-brand-gold text-brand-ivory shadow-md"
                      : "bg-brand-slate/30 border-brand-slate hover:border-brand-gold/30 text-brand-charcoal"
                  }`}
                >
                  {isRecommended && (
                    <span className="absolute top-2 right-2 px-1.5 py-0.5 bg-brand-gold text-brand-ivory text-[8px] font-mono uppercase rounded font-bold">
                      Recommended
                    </span>
                  )}
                  
                  <span className="text-lg font-display font-semibold italic">{lvl}</span>
                  <p className="text-[10px] font-mono uppercase tracking-wider opacity-80 mt-1">
                    {lvl === "A1" && "Absolute Beginner"}
                    {lvl === "A2" && "Basic Articulation"}
                    {lvl === "B1/B2" && "Intermediate Flow"}
                    {lvl === "C1/C2" && "Classical Mastery"}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-brand-slate/40 p-4 rounded-xl border border-brand-slate text-xs text-gray-500 space-y-1">
            <p className="font-bold text-brand-blue flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-brand-gold" /> Quiz Rules & Parameters:
            </p>
            <ul className="list-disc list-inside space-y-0.5 pl-1">
              <li>Exactly **15 highly polished multiple-choice questions** matching the selected tier.</li>
              <li>Track accuracy and review native Parisian phonetic patterns live.</li>
              <li>Speak questions aloud with synthesized french accent helper.</li>
              <li>Submit and claim beautiful **150 XP** straight to your profile.</li>
            </ul>
          </div>

          <button
            onClick={handleStartQuiz}
            className="w-full py-4 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-xs uppercase font-bold tracking-widest rounded-xl transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
          >
            <span>Start the Quiz ({selectedLevel})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : quizEnded ? (
        /* End / Results Screen */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-brand-slate shadow-sm space-y-8 text-center">
          
          <div className="space-y-4">
            <span className="text-6xl inline-block font-bold">🎉</span>
            <div className="space-y-1">
              <span className="font-mono text-xs text-brand-gold tracking-[0.2em] uppercase font-bold">
                COMPLETED • LVL.{selectedLevel}
              </span>
              <h3 className="font-display text-3xl font-bold text-brand-blue italic">
                Evaluation Completed
              </h3>
              <p className="text-xs text-gray-400">
                Your conversational posture score has been successfully cataloged.
              </p>
            </div>
          </div>

          {/* Performance Stats Dashboard */}
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div className="bg-brand-slate/30 p-4 rounded-2xl border border-brand-slate text-center">
              <p className="text-[9px] font-mono text-gray-400 uppercase">Score</p>
              <p className="text-2xl font-display font-semibold text-brand-blue mt-1">
                {score} / 15
              </p>
            </div>
            <div className="bg-brand-slate/30 p-4 rounded-2xl border border-brand-slate text-center">
              <p className="text-[9px] font-mono text-gray-400 uppercase">Accuracy</p>
              <p className="text-2xl font-display font-semibold text-brand-blue mt-1">
                {percentScore}%
              </p>
            </div>
            <div className="bg-brand-slate/30 p-4 rounded-2xl border border-brand-slate text-center">
              <p className="text-[9px] font-mono text-gray-400 uppercase">Pari-Rank</p>
              <p className="text-2xl font-display font-semibold text-brand-gold mt-1">
                {percentScore >= 90 ? "Elite" : percentScore >= 70 ? "Noble" : "Initiate"}
              </p>
            </div>
          </div>

          {/* Reward block */}
          <div className="bg-brand-slate/40 p-5 rounded-2xl border border-brand-gold/40 max-w-md mx-auto space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-gold fill-brand-gold/15" />
                <span className="text-xs font-mono text-brand-blue font-bold uppercase">
                  Quest Reward:
                </span>
              </div>
              <span className="px-3 py-1 bg-brand-gold text-brand-ivory text-xs font-mono font-bold rounded">
                +150 Academic XP
              </span>
            </div>

            {pointsClaimed ? (
              <div className="p-2.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-xs font-mono font-bold uppercase">
                ✓ XP Points Credited on Profile
              </div>
            ) : (
              <button
                onClick={handleClaimPoints}
                className="w-full py-2.5 bg-brand-gold hover:bg-brand-blue text-brand-ivory text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2 shadow"
              >
                <span>Claim My Academic Points</span>
                <Award className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Navigation linkers */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4 max-w-md mx-auto">
            <button
              onClick={() => {
                setQuizStarted(false);
                setQuizEnded(false);
              }}
              className="flex-1 py-3 bg-brand-slate/40 hover:bg-brand-slate text-brand-blue font-mono text-xs uppercase font-bold rounded-xl transition-all cursor-pointer"
            >
              Take Another Tier
            </button>
            
            <button
              onClick={() => onSetView("tableau")}
              className="flex-[1.5] py-3 bg-brand-blue hover:bg-brand-gold text-brand-ivory font-mono text-xs uppercase font-bold tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Return to Tableau
            </button>
          </div>

        </div>
      ) : (
        /* Quiz active progress screen */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-brand-slate shadow-sm space-y-6">
          
          {/* Progress row */}
          <div className="flex items-center justify-between border-b border-brand-slate pb-4 flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-2 font-mono text-gray-500">
              <span className="px-2 py-0.5 bg-brand-slate text-brand-blue font-semibold rounded uppercase">
                Tier {selectedLevel}
              </span>
              <span>Question {currentIndex + 1} of {currentQuestions.length}</span>
            </div>

            {/* Speaking voice assist */}
            <button
              onClick={() => handleHearSpeech(activeQuestion.text)}
              className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase font-bold transition-all flex items-center gap-1.5 ${
                isSpeaking
                  ? "bg-brand-gold text-brand-ivory animate-pulse"
                  : "bg-brand-slate text-brand-blue hover:bg-brand-blue hover:text-white"
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{isSpeaking ? "Speaking..." : "Read Aloud"}</span>
            </button>
          </div>

          {/* Micro Progress Bar */}
          <div className="w-full bg-brand-slate h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-brand-gold h-full rounded-full transition-all duration-300" 
              style={{ width: `${((currentIndex + 1) / currentQuestions.length) * 100}%` }}
            />
          </div>

          {/* The Question Text */}
          <div className="space-y-2">
            <p className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-semibold">LA QUESTION :</p>
            <h3 className="font-sans font-semibold text-lg text-brand-blue leading-normal">
              {activeQuestion.text}
            </h3>
          </div>

          {/* The Multi choice options */}
          <div className="space-y-2.5">
            {activeQuestion.options.map((opt, oIdx) => {
              const isSelected = selectedOption === oIdx;
              
              // Correctness visual styles
              let btnStyle = "bg-white border-brand-slate hover:bg-brand-slate/20 hover:border-brand-blue/30 text-brand-charcoal";
              
              if (isSelected) {
                btnStyle = "bg-brand-slate/80 border-brand-blue text-brand-blue font-bold pl-6 shadow-sm";
              }

              if (isAnswered) {
                const correctIdx = activeQuestion.correctIndex;
                if (oIdx === correctIdx) {
                  btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-700 font-bold pl-6";
                } else if (isSelected && oIdx !== correctIdx) {
                  btnStyle = "bg-red-50 border-red-500 text-red-700 font-bold pl-6";
                } else {
                  btnStyle = "bg-white border-brand-slate opacity-60 text-gray-400";
                }
              }

              return (
                <button
                  key={oIdx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(oIdx)}
                  className={`w-full p-4 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                >
                  <span className="font-sans flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-brand-slate-pure bg-gray-100 flex items-center justify-center font-mono font-bold text-[10px] shrink-0">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>{opt}</span>
                  </span>

                  {isAnswered && oIdx === activeQuestion.correctIndex && (
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 ml-2" />
                  )}
                  {isAnswered && isSelected && oIdx !== activeQuestion.correctIndex && (
                    <XCircle className="w-4.5 h-4.5 text-red-500 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Corrective explanation console panel */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-brand-slate/35 p-4 rounded-xl border border-brand-slate text-xs space-y-2 mt-4"
              >
                <p className="font-mono text-xs uppercase font-bold tracking-wider text-brand-blue/80 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-brand-gold" /> Academic Explanation & Posture:
                </p>
                <p className="text-gray-600 leading-normal font-sans italic">
                  {activeQuestion.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action triggers */}
          <div className="flex justify-between items-center pt-2 gap-4 border-t border-brand-slate/40">
            <div className="text-left">
              <span className="text-[9px] font-mono text-gray-400 uppercase">Live accuracy</span>
              <p className="text-xs font-semibold text-brand-blue font-sans">{score} answered correctly</p>
            </div>

            {!isAnswered ? (
              <button
                onClick={handleVerifyAnswer}
                disabled={selectedOption === null}
                className="px-6 py-2.5 bg-brand-gold hover:bg-brand-blue disabled:bg-gray-100 disabled:text-gray-400 text-brand-ivory text-xs font-mono uppercase font-bold tracking-wider rounded-xl transition-all cursor-pointer"
              >
                Verify Answer
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 bg-brand-blue hover:bg-brand-gold text-brand-ivory text-xs font-mono uppercase font-bold tracking-wider rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow"
              >
                <span>{currentIndex + 1 === currentQuestions.length ? "Finish Test" : "Next Question"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
