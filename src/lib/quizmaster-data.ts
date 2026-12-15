export interface QuizRecord {
  id: string;
  title: string;
  subject: string;
  questionCount: number;
  durationMinutes: number;
  totalMarks: number;
  availability?: "open" | "closed" | "upcoming";
  availabilityLabel?: string;
}

export interface QuizAttemptRecord {
  id: string;
  quizTitle: string;
  attemptedAt: string;
  score: number;
  totalMarks: number;
  percentage: number;
  resultStatus: string;
}

export interface LeaderboardRecord {
  rank: number;
  studentName: string;
  totalScore: number;
  performance: string;
}

export interface StudentResultRecord {
  id: string;
  studentName: string;
  quizTitle: string;
  score: number;
  totalMarks: number;
  percentage: number;
  resultStatus: string;
}

export interface QuizFilters {
  q?: string | undefined;
  subject?: string | undefined;
  duration?: string | undefined;
}

// These deterministic records are frontend-only examples and are never saved.
export const DEMO_DATA_NOTICE = "Sample data for preview only — nothing is saved.";

export const DEMO_QUIZ_RECORDS: QuizRecord[] = [
  { id: "web-development-basics", title: "Web Development Basics", subject: "Web Dev", questionCount: 20, durationMinutes: 30, totalMarks: 20, availability: "open" },
  { id: "dbms-fundamentals", title: "DBMS Fundamentals", subject: "DBMS", questionCount: 15, durationMinutes: 25, totalMarks: 15, availability: "open" },
  { id: "operating-system-quiz", title: "Operating System Quiz", subject: "OS", questionCount: 20, durationMinutes: 30, totalMarks: 20, availability: "open" },
  { id: "computer-networks", title: "Computer Networks", subject: "CN", questionCount: 15, durationMinutes: 20, totalMarks: 15, availability: "closed", availabilityLabel: "Closes in 2 Days" },
  { id: "computer-organization", title: "Computer Organization", subject: "COA", questionCount: 20, durationMinutes: 30, totalMarks: 20, availability: "upcoming", availabilityLabel: "Opens on 15 Jan" },
];

export const quizRecords = DEMO_QUIZ_RECORDS;

export const DEMO_ATTEMPTS: QuizAttemptRecord[] = [
  { id: "attempt-web-development", quizTitle: "Web Development Basics", attemptedAt: "Dec 12, 2026", score: 41, totalMarks: 50, percentage: 82, resultStatus: "Passed" },
  { id: "attempt-operating-systems", quizTitle: "Operating System Quiz", attemptedAt: "Dec 10, 2026", score: 19, totalMarks: 25, percentage: 76, resultStatus: "Passed" },
  { id: "attempt-dbms", quizTitle: "DBMS Fundamentals", attemptedAt: "Dec 8, 2026", score: 17, totalMarks: 25, percentage: 68, resultStatus: "Passed" },
];

export const DEMO_LEADERBOARD: LeaderboardRecord[] = [
  { rank: 1, studentName: "Aarav Patil", totalScore: 292, performance: "92%" },
  { rank: 2, studentName: "Nisha Kulkarni", totalScore: 258, performance: "86%" },
  { rank: 3, studentName: "Sample Student", totalScore: 226, performance: "75%" },
  { rank: 4, studentName: "Rohan Deshmukh", totalScore: 198, performance: "66%" },
];

export const DEMO_STUDENT_RESULTS: StudentResultRecord[] = [
  { id: "result-aarav-web", studentName: "Aarav Patil", quizTitle: "Web Development Basics", score: 18, totalMarks: 20, percentage: 90, resultStatus: "Passed" },
  { id: "result-nisha-dbms", studentName: "Nisha Kulkarni", quizTitle: "DBMS Fundamentals", score: 13, totalMarks: 15, percentage: 87, resultStatus: "Passed" },
  { id: "result-sample-os", studentName: "Sample Student", quizTitle: "Operating System Quiz", score: 19, totalMarks: 25, percentage: 76, resultStatus: "Passed" },
  { id: "result-rohan-networks", studentName: "Rohan Deshmukh", quizTitle: "Computer Networks", score: 11, totalMarks: 15, percentage: 73, resultStatus: "Passed" },
];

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