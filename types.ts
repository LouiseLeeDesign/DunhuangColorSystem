export interface ColorData {
  id: string;
  name: string; // Chinese name e.g., 朱砂
  pinyin: string; // e.g., Zhusha
  hex: string;
  rgb: string;
  cmyk: string;
  poem: string; // A poetic line
  poemAuthor?: string;
  category: 'Red' | 'Blue' | 'Green' | 'Yellow' | 'White' | 'Black';
  textColor: 'text-white' | 'text-stone-900'; // For contrast
}

export interface AnalysisState {
  loading: boolean;
  content: string | null;
  error: string | null;
}
