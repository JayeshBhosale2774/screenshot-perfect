import { createFileRoute } from "@tanstack/react-router";

import { MyAttemptsPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/attempts")({
  head: () => pageHead("My Attempts", "Review quiz attempts when real result data is available."),
  component: MyAttemptsPage,
});