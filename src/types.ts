export interface Activity {
  title: string;
  description: string;
  justification: string;
  image?: string;
  link?: string;
  pdf?: string;
  skills?: string;
  code?: string;
  codeLanguage?: string;
}

export interface Subject {
  id: string;
  name: string;
  activities: Activity[];
}

export interface Certificate {
  name: string;
  description: string;
  icon?: string;
}

export interface TrimesterData {
  general: Subject[];
  technical: Subject[];
}

