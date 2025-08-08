export interface VocabularyEntry {
  English: string;
  "Egyptian Arabic": string;
  Transliteration: string;
}

export interface Progress {
  wordsLearned: string[];
  streak: number;
  lastDate: string | null;
  badges: string[];
}