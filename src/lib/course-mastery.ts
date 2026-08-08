export interface MasteryLesson {
  completed: boolean;
  notes: string | null;
  quizCorrect: number | null;
  quizTotal: number | null;
}

export interface CourseMasteryInput {
  totalLessons: number;
  completedLessons: number;
  lessons: MasteryLesson[];
  reviewCount: number;
}

export interface CourseMastery {
  score: number | null;
  completion: number;
  quiz: number | null;
  notes: number;
  review: number;
  answeredQuizzes: number;
}

const EMPTY: CourseMastery = {
  score: null,
  completion: 0,
  quiz: null,
  notes: 0,
  review: 0,
  answeredQuizzes: 0,
};

export function computeCourseMastery(input: CourseMasteryInput): CourseMastery {
  if (input.totalLessons <= 0) return { ...EMPTY };
  const completion = Math.min(100, Math.round((input.completedLessons / input.totalLessons) * 100));
  const quizLessons = input.lessons.filter((lesson) => lesson.quizTotal != null && lesson.quizTotal > 0);
  const answeredQuizzes = quizLessons.length;
  const quiz = answeredQuizzes
    ? Math.min(
        100,
        Math.round(
          (quizLessons.reduce((sum, lesson) => sum + (lesson.quizCorrect || 0), 0) /
            quizLessons.reduce((sum, lesson) => sum + (lesson.quizTotal || 0), 0)) *
            100
        )
      )
    : null;
  const notes = Math.min(
    100,
    Math.round((input.lessons.filter((lesson) => lesson.notes && lesson.notes.trim()).length / input.totalLessons) * 100)
  );
  const review = Math.min(100, Math.round((Math.min(input.reviewCount, 3) / 3) * 100));
  const hasSignal = input.completedLessons > 0 || answeredQuizzes > 0 || notes > 0 || input.reviewCount > 0;
  if (!hasSignal) return { ...EMPTY, completion, quiz, notes, review, answeredQuizzes };
  const score = Math.round(completion * 0.4 + (quiz ?? 0) * 0.3 + notes * 0.1 + review * 0.2);
  return { score, completion, quiz, notes, review, answeredQuizzes };
}
