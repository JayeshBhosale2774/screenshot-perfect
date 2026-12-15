import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { AvailableQuizzesPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

const searchSchema = z.object({
  q: z.string().optional(),
  subject: z.string().optional(),
  duration: z.string().optional(),
});

export const Route = createFileRoute("/quizzes")({
  validateSearch: searchSchema,
  head: () => pageHead("Available Quizzes", "Search and filter available quizzes."),
  component: QuizzesRoute,
});

function QuizzesRoute() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <AvailableQuizzesPage
      filters={filters}
      onSearchChange={(q) => navigate({ to: ".", search: (previous) => ({ ...previous, q: q || undefined }) })}
      onSubjectChange={(subject) => navigate({ to: ".", search: (previous) => ({ ...previous, subject: subject || undefined }) })}
      onDurationChange={(duration) => navigate({ to: ".", search: (previous) => ({ ...previous, duration: duration || undefined }) })}
      onReset={() => navigate({ to: ".", search: {} })}
    />
  );
}