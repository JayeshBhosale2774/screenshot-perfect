export interface QuizRecord {
  id: string;
  title: string;
  subject: string;
  questionCount: number;
  durationMinutes: number;
  totalMarks: number;
  availability?: "open" | "closed" | "upcoming";
}

export interface QuizFilters {
  q?: string | undefined;
  subject?: string | undefined;
  duration?: string | undefined;
}

// Real quiz data can be connected here later. The initial collection intentionally stays empty.
export const quizRecords: QuizRecord[] = [];

export function filterQuizRecords(
  records: readonly QuizRecord[],
  filters: QuizFilters,
): QuizRecord[] {
  const query = filters.q?.trim().toLocaleLowerCase();

  return records.filter((quiz) => {
    const matchesQuery =
      !query ||
      `${quiz.title} ${quiz.subject}`.toLocaleLowerCase().includes(query);
    const matchesSubject = !filters.subject || quiz.subject === filters.subject;
    const matchesDuration =
      !filters.duration || String(quiz.durationMinutes) === filters.duration;

    return matchesQuery && matchesSubject && matchesDuration;
  });
}