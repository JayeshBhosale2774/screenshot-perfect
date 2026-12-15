import { createFileRoute } from "@tanstack/react-router";

import { TeacherSectionPage } from "@/components/quizmaster/teacher-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/teacher/results")({
  head: () => pageHead("Student Results", "View student results after real attempts are available."),
  component: () => <TeacherSectionPage section="results" />,
});