import { createFileRoute } from "@tanstack/react-router";

import { TeacherDashboardPage } from "@/components/quizmaster/teacher-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/teacher/")({
  head: () => pageHead("Teacher Dashboard", "Teacher tools are prepared for future backend integration."),
  component: TeacherDashboardPage,
});