import { createFileRoute } from "@tanstack/react-router";

import { ProfilePage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/profile")({
  head: () => pageHead("Profile", "View your profile information when account details are connected."),
  component: ProfilePage,
});