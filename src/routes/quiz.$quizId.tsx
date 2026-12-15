import { createFileRoute } from "@tanstack/react-router";

import { QuizAttemptPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/quiz/$quizId")({
  head: () => pageHead("Quiz Attempt", "Quiz questions will appear when real quiz content is connected."),
  component: QuizAttemptPage,
});