export interface SchoolNotification {
  id: string;
  message: string;
  level: "info" | "urgent" | "holiday";
  timestamp: string; // ISO String
  active: boolean;
}

export interface SubjectMark {
  subjectName: string;
  scored: number;
  total: number;
}

export interface StudentResult {
  id: string;
  rollNumber: string;
  studentName: string;
  gradeClass: string;
  examTerm: string;
  marks: SubjectMark[];
  status: "Pass" | "Fail";
  remarks: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  location: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  thumbnail?: string;
}

export interface SchoolSettings {
  heroTitle: string;
  heroSubtitle: string;
  telephone: string;
  address: string;
  email: string;
  curriculum: string;
  admissionsOpen: boolean;
  founderMessage: string;
  vision: string;
  milestones: { title: string; desc: string; year: string }[];
}
