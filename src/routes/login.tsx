import { createFileRoute } from "@tanstack/react-router";

import { AuthenticationPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Sign In", "Sign-in is prepared for a future authentication integration."),
  component: () => <AuthenticationPage mode="login" />,
});