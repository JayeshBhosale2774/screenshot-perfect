import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  FileSpreadsheet,
  Plus,
  Upload,
  UsersRound,
} from "lucide-react";

import { AppShell } from "@/components/quizmaster/student-pages";

const teacherActions = [
  { title: "Create Quiz", description: "Prepare a quiz when your data source is connected.", href: "/teacher/create-quiz" as const, icon: Plus },
  { title: "Manage Quizzes", description: "View quizzes that have been created.", href: "/teacher/quizzes" as const, icon: ClipboardList },
  { title: "Add Questions", description: "Organize actual questions for a quiz.", href: "/teacher/questions" as const, icon: BookOpen },
  { title: "Upload Questions through Excel", description: "Prepare a spreadsheet upload for a future integration.", href: "/teacher/upload" as const, icon: FileSpreadsheet },
  { title: "View Student Results", description: "Results will appear after real attempts are available.", href: "/teacher/results" as const, icon: ChartNoAxesColumnIncreasing },
];

export function TeacherDashboardPage() {
  return (
    <AppShell active="teacher" title="Teacher Dashboard" mode="teacher">
      <div className="qm-page-stack">
        <div className="qm-page-intro">
          <div>
            <h2 className="qm-page-heading">Teacher Workspace</h2>
            <p className="qm-page-description">Manage quiz content and results. Saving is not available until a backend is configured.</p>
          </div>
        </div>
        <div className="qm-teacher-grid">
          {teacherActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link className="qm-teacher-card" to={action.href} key={action.title}>
                <span className="qm-teacher-card-icon"><Icon aria-hidden="true" /></span>
                <h3 className="qm-teacher-card-title">{action.title}</h3>
                <p className="qm-teacher-card-copy">{action.description}</p>
              </Link>
            );
          })}
          <article className="qm-teacher-card">
            <span className="qm-teacher-card-icon"><UsersRound aria-hidden="true" /></span>
            <h3 className="qm-teacher-card-title">Student Accounts</h3>
            <p className="qm-teacher-card-copy">Student details will be available after account data is connected.</p>
          </article>
        </div>
      </div>
    </AppShell>
  );
}

type TeacherSection = "create" | "manage" | "questions" | "upload" | "results";

const sectionInfo: Record<TeacherSection, { id: string; title: string; description: string }> = {
  create: { id: "create", title: "Create Quiz", description: "Enter quiz details. They will not be saved until the backend is connected." },
  manage: { id: "manage", title: "Manage Quizzes", description: "Review quizzes that have been created." },
  questions: { id: "questions", title: "Add Questions", description: "Question content must come from real material supplied by you." },
  upload: { id: "upload", title: "Upload Questions through Excel", description: "Choose a spreadsheet to prepare it locally; uploads are not connected." },
  results: { id: "results", title: "Student Results", description: "Review results after actual attempts are connected." },
};

export function TeacherSectionPage({ section }: { section: TeacherSection }) {
  const [notice, setNotice] = useState("");
  const [selectedFile, setSelectedFile] = useState("");
  const info = sectionInfo[section];

  return (
    <AppShell active={info.id} title={info.title} mode="teacher">
      <div className="qm-page-stack">
        <div className="qm-page-intro">
          <div><h2 className="qm-page-heading">{info.title}</h2><p className="qm-page-description">{info.description}</p></div>
          {section === "manage" && <Link className="qm-button" to="/teacher/create-quiz"><Plus aria-hidden="true" />Create Quiz</Link>}
        </div>

        {section === "create" && (
          <section className="qm-panel">
            <form className="qm-form-grid" onSubmit={(event) => { event.preventDefault(); setNotice("No quiz was saved because a backend is not configured."); }}>
              <label className="qm-field"><span className="qm-label">Quiz title</span><input className="qm-input" required /></label>
              <label className="qm-field"><span className="qm-label">Subject</span><input className="qm-input" required /></label>
              <label className="qm-field"><span className="qm-label">Duration (minutes)</span><input className="qm-input" type="number" min="1" required /></label>
              <label className="qm-field"><span className="qm-label">Total marks</span><input className="qm-input" type="number" min="1" required /></label>
              <label className="qm-field"><span className="qm-label">Total questions</span><input className="qm-input" type="number" min="1" required /></label>
              <div className="qm-field-full qm-form-actions"><button className="qm-button" type="submit">Save Quiz</button></div>
              {notice && <p className="qm-status-note qm-field-full" role="status">{notice}</p>}
            </form>
          </section>
        )}

        {section === "manage" && (
          <div className="qm-table-wrap">
            <table className="qm-table"><thead><tr><th scope="col">Quiz Title</th><th scope="col">Subject</th><th scope="col">Questions</th><th scope="col">Duration</th><th scope="col">Action</th></tr></thead>
              <tbody><tr><td className="qm-table-empty" colSpan={5}>No quizzes have been created yet.</td></tr></tbody>
            </table>
          </div>
        )}

        {section === "questions" && (
          <section className="qm-panel">
            <div className="qm-page-stack">
              <p className="qm-status-note">There are no quizzes to attach questions to yet. No questions have been added.</p>
              <div className="qm-form-actions"><Link className="qm-button" to="/teacher/create-quiz">Create Quiz</Link><Link className="qm-button qm-button-secondary" to="/teacher/upload"><Upload aria-hidden="true" />Upload Spreadsheet</Link></div>
            </div>
          </section>
        )}

        {section === "upload" && (
          <section className="qm-panel qm-page-stack">
            <label className="qm-field"><span className="qm-label">Question spreadsheet</span><input className="qm-input" type="file" accept=".xlsx,.xls,.csv" onChange={(event) => setSelectedFile(event.currentTarget.files?.[0]?.name ?? "")} /></label>
            <p className="qm-page-description">Selecting a file keeps it in this browser only. It will not be uploaded or saved.</p>
            {selectedFile && <p className="qm-status-note" role="status">Selected: {selectedFile}. Upload is not connected.</p>}
          </section>
        )}

        {section === "results" && (
          <div className="qm-table-wrap">
            <table className="qm-table"><thead><tr><th scope="col">Student</th><th scope="col">Quiz</th><th scope="col">Score</th><th scope="col">Result</th></tr></thead>
              <tbody><tr><td className="qm-table-empty" colSpan={4}>No student results available yet.</td></tr></tbody>
            </table>
          </div>
        )}
      </div>
    </AppShell>
  );
}