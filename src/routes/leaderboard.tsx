import { createFileRoute } from "@tanstack/react-router";

import { LeaderboardPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/leaderboard")({
  head: () => pageHead("Leaderboard", "View student rankings when real result data is available."),
  component: LeaderboardPage,
});