export interface Phrase {
  text: string;
  correct: string;
  distractors: string[];
}

export interface CategoryData {
  category: string;
  phrases: Phrase[];
  ageRange?: string;
  color?: string;
}

export interface CategoryManifestItem {
  name: string;
  file: string;
  ageRange?: string;
  color?: string;
}
