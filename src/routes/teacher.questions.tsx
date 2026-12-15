import { createFileRoute } from "@tanstack/react-router";

import { TeacherSectionPage } from "@/components/quizmaster/teacher-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/teacher/questions")({
  head: () => pageHead("Add Questions", "Add real quiz questions after quiz content is configured."),
  component: () => <TeacherSectionPage section="questions" />,
});