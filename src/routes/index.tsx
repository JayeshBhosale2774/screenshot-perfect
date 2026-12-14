import { createFileRoute } from "@tanstack/react-router";

import { DashboardPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Student Dashboard", "View your quiz activity and current learning progress."),
  component: DashboardPage,
});
