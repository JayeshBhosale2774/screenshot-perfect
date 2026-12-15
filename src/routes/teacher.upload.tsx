import { createFileRoute } from "@tanstack/react-router";

import { TeacherSectionPage } from "@/components/quizmaster/teacher-pages";
import { pageHead } from "@/lib/quizmaster-seo";

export const Route = createFileRoute("/teacher/upload")({
  head: () => pageHead("Upload Questions", "Spreadsheet upload is prepared for a future data integration."),
  component: () => <TeacherSectionPage section="upload" />,
});