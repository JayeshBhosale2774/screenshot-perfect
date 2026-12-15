import { createFileRoute } from "@tanstack/react-router";

import { TeacherSectionPage } from "@/components/quizmaster/teacher-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/teacher/quizzes")({
  head: () => pageHead("Manage Quizzes", "View quizzes when real quiz data is available."),
  component: () => <TeacherSectionPage section="manage" />,
});