export interface Flashcard {
  id: string;
  french: string;
  english: string;
  phonetic: string;
  tip: string;
  category: string;
  level: string;
}

export interface RoadmapModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  vocabulary: { fr: string; en: string; pronunciation?: string }[];
  keyConcept: string;
}

export interface RoadmapTier {
  id: string;
  title: string;
  subtitle: string;
  level: string;
  themeColor: string;
  description: string;
  modules: RoadmapModule[];
}

export interface BookChapter {
  title: string;
  fr: string[];
  en: string[];
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  coverImage?: string;
  difficulty: "Débutant" | "Intermédiaire" | "Avancé";
  chapters: BookChapter[];
}

export interface StellaChatMessage {
  sender: "user" | "stella";
  text: string;
  timestamp: string;
  correction?: {
    original: string;
    corrected: string;
    explanation: string;
  };
}

export interface ProgressMetric {
  streakDays: number;
  roadmapCompletedCount: number;
  cardsStudiedCount: number;
  points: number;
  timeSpentMinutes: number;
  lastActive: string;
  completedModuleIds: string[];
  bookmarkedFlashcardIds: string[];
}

export interface MilestoneComment {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  text: string;
  createdAt: string;
}

export interface Milestone {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  title: string;
  description: string;
  category: string;
  badge: string;
  likes: string[];
  comments: MilestoneComment[];
  createdAt: string;
}
