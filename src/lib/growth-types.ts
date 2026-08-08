export interface PublicStory {
  id: string;
  title: string;
  content: string;
  tags: string;
  titleEn?: string | null;
  contentEn?: string | null;
  tagsEn?: string | null;
  roleKey: string | null;
  author: string;
  createdAt: string;
  isSample?: boolean;
}

export type CourseStatus = "saved" | "in-progress" | "done";

export interface Goal {
  id: string;
  title: string;
  status: "active" | "done";
  targetDate: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface NextLesson {
  courseId: string;
  lessonId: string;
  titleEn: string;
  titleZh: string;
}

export interface ReviewRecord {
  id: string;
  weekStart: string;
  wentWell: string;
  blockers: string;
  nextFocus: string;
  createdAt: string;
}

export interface CoachMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface CoachSuggestion {
  zh: string;
  en: string;
  ja: string;
}
