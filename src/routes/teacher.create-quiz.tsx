import { createFileRoute } from "@tanstack/react-router";

import { TeacherSectionPage } from "@/components/quizmaster/teacher-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/teacher/create-quiz")({
  head: () => pageHead("Create Quiz", "Prepare quiz details for future storage."),
  component: () => <TeacherSectionPage section="create" />,
});