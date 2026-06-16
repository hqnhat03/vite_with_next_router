export interface SubjectLevel {
  id: number;
  subject_id: number;
  level: string;
}

export interface Subject {
  id: number;
  name: string;
  category: string;
  education_level: string;
  target_student: number;
  subject_levels: SubjectLevel[];
}
