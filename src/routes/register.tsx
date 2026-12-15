import { createFileRoute } from "@tanstack/react-router";

import { AuthenticationPage } from "@/components/quizmaster/student-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Create an Account", "Registration is prepared for a future authentication integration."),
  component: () => <AuthenticationPage mode="register" />,
});