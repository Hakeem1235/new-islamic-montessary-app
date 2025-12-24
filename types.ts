
export type Level = 'MON-1' | 'MON-2' | 'MON-3';
export type ModuleType = 'Qaida' | 'Surah' | 'Hadith' | 'Dua' | 'Seerah';
export type Language = 'en' | 'ur';
export type TestStatus = 'pass' | 'fail' | null;

export interface Ayah {
  arabicText: string;
  content: string;
  urduContent: string;
  referenceText: string;
}

export interface ModuleData {
  id: string;
  title: string;
  urduTitle?: string;
  arabicText?: string;
  content: string;
  urduContent?: string;
  referenceText?: string;
  ayahs?: Ayah[]; // Added for complete surahs
}

export interface AIResult {
  score: number;
  feedback_en: string;
  feedback_ur: string;
  status: 'correct' | 'incorrect';
}
