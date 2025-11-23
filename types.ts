
export type YearLevel = '9' | '10';

export interface CurriculumItem {
  knowledge: string[];
  practices: string[];
}

export interface YearBasedContent {
  9: CurriculumItem;
  10: CurriculumItem;
}

export interface SubStrand {
  id: string;
  title: string;
  content: YearBasedContent;
}

export interface Strand {
  id: string;
  title: string;
  subStrands: SubStrand[];
}

export interface Selection {
  id: string;
  strandId: string;
  subStrandId: string;
  selectedKnowledge: string[];
  selectedPractices: string[];
}

export interface UnitPlan {
  title: string;
  yearLevel: YearLevel;
  duration: string;
  selectedTextStudy: string;
  textStudySelections: Selection[]; // Keeping strict curriculum selections
  languageStudySelections: Selection[]; // Keeping strict curriculum selections
  
  // New specific planning fields
  customTextKnowledge: string[];
  customTextPractices: string[];
  customLangKnowledge: string[];
  customLangPractices: string[];

  // Assessment
  formativeAssessment: string;
  summativeAssessment: string;
}
