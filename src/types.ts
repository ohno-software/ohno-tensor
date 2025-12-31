export interface Phrase {
  text: string;
  correct: string;
  distractors: string[];
}

export interface CategoryData {
  category: string;
  phrases: Phrase[];
}
