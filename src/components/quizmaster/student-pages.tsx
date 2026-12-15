import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  ChartNoAxesColumnIncreasing,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  GraduationCap,
  History,
  Home,
  LogOut,
  Menu,
  Search,
  Trophy,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";

import { filterQuizRecords, quizRecords, type QuizFilters } from "@/lib/quizmaster-data";

type AppMode = "student" | "teacher";
type NavEntry = {
  id: string;
  label: string;
  to: "/" | "/quizzes" | "/attempts" | "/leaderboard" | "/profile" | "/teacher" | "/teacher/create-quiz" | "/teacher/quizzes" | "/teacher/questions" | "/teacher/upload" | "/teacher/results";
  icon: LucideIcon;
};

const studentNavigation: NavEntry[] = [
  { id: "dashboard", label: "Dashboard", to: "/", icon: Home },
  { id: "quizzes", label: "Available Quizzes", to: "/quizzes", icon: ClipboardList },
  { id: "attempts", label: "My Attempts", to: "/attempts", icon: History },
  { id: "leaderboard", label: "Leaderboard", to: "/leaderboard", icon: Trophy },
  { id: "profile", label: "Profile", to: "/profile", icon: UserRound },
];

const teacherNavigation: NavEntry[] = [
  { id: "teacher", label: "Teacher Dashboard", to: "/teacher", icon: Home },
  { id: "create", label: "Create Quiz", to: "/teacher/create-quiz", icon: ClipboardList },
  { id: "manage", label: "Manage Quizzes", to: "/teacher/quizzes", icon: BookOpen },
  { id: "questions", label: "Add Questions", to: "/teacher/questions", icon: CheckCircle2 },
  { id: "upload", label: "Upload Questions", to: "/teacher/upload", icon: BookOpen },
  { id: "results", label: "Student Results", to: "/teacher/results", icon: ChartNoAxesColumnIncreasing },
];

function QuizIllustration() {
  return (
    <svg className="qm-banner-art" viewBox="0 0 420 190" fill="none" aria-hidden="true">
      <path className="qm-art-leaf" d="M52 157c-38-16-47-43-41-63 25 3 48 22 52 50-7-43 2-68 19-82 21 22 22 52 3 81 17-28 37-41 56-39 4 29-8 54-40 70L52 157Z" />
      <path className="qm-art-leaf" d="M315 145c9-47 34-77 68-86 10 29-1 60-30 83 25-18 46-23 62-14-12 30-34 47-68 51l-32-34Z" />
      <path d="M107 154 126 27c1-8 8-14 16-14h190c8 0 14 7 12 15l-19 126H107Z" fill="#6540E9" />
      <path d="m121 145 17-116h187l-17 116H121Z" fill="#FCFBFF" />
      <text x="184" y="64" fill="#4733A5" fontSize="25" fontWeight="800" fontFamily="system-ui, sans-serif">QUIZ</text>
      <rect x="153" y="77" width="19" height="19" rx="3" stroke="#8A73E8" strokeWidth="3" />
      <path d="m157 86 5 5 9-11" stroke="#6540E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M183 85h91M183 94h61" stroke="#D8D1F8" strokeWidth="6" strokeLinecap="round" />
      <rect x="149" y="109" width="19" height="19" rx="3" stroke="#BDB4E9" strokeWidth="3" />
      <path d="M180 117h76M180 126h56" stroke="#E3DEF8" strokeWidth="6" strokeLinecap="round" />
      <path d="M104 155h219" stroke="#33206F" strokeWidth="9" strokeLinecap="round" />
      <path d="M294 144h109v13H294z" fill="#F59B37" />
      <path d="M298 157h107v12H298z" fill="#E86E54" />
      <path d="M297 137h106" stroke="#FFD084" strokeWidth="5" />
      <path d="M304 144v13M319 144v13M334 144v13M350 144v13" stroke="#FFE7C1" strokeWidth="3" />
      <path d="M310 157v12M326 157v12M344 157v12M361 157v12" stroke="#F7B1A2" strokeWidth="3" />
    </svg>
  );
}

function QuizBanner({ title, description }: { title: string; description: string }) {
  return (
    <section className="qm-banner" aria-label={title}>
      <div className="qm-banner-copy">
        <h2 className="qm-banner-title">{title}</h2>
        <p className="qm-banner-subtitle">{description}</p>
      </div>
      <QuizIllustration />
    </section>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="qm-empty-state">
      <span className="qm-empty-icon"><Icon aria-hidden="true" /></span>
      <h3 className="qm-empty-title">{title}</h3>
      <p className="qm-empty-copy">{description}</p>
    </div>
  );
}

export function AppShell({
  active,
  title,
  mode = "student",
  children,
}: {
  active: string;
  title: string;
  mode?: AppMode;
  children: ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const navigation = mode === "teacher" ? teacherNavigation : studentNavigation;

  return (
    <div className="qm-app">
      <button
        className={`qm-mobile-backdrop ${sidebarOpen ? "qm-backdrop-open" : ""}`}
        aria-label="Close navigation"
        tabIndex={sidebarOpen ? 0 : -1}
        onClick={() => setSidebarOpen(false)}
      />
      <aside className={`qm-sidebar ${sidebarOpen ? "qm-sidebar-open" : ""}`}>
        <Link className="qm-brand" to={mode === "teacher" ? "/teacher" : "/"} onClick={() => setSidebarOpen(false)}>
          <GraduationCap className="qm-brand-mark" aria-hidden="true" />
          <span>
            <span className="qm-brand-name">QuizMaster</span>
            <span className="qm-brand-caption">Online Quiz System</span>
          </span>
        </Link>
        <nav className="qm-nav" aria-label={mode === "teacher" ? "Teacher navigation" : "Student navigation"}>
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === active;
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`qm-nav-link ${isActive ? "qm-nav-link-active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          {mode === "teacher" && (
            <Link className="qm-nav-link" to="/" onClick={() => setSidebarOpen(false)}>
              <UserRound aria-hidden="true" /><span>Student Workspace</span>
            </Link>
          )}
          <button
            className="qm-nav-link qm-nav-button"
            type="button"
            onClick={() => setNotice("Sign-in is not connected yet, so there is no session to end.")}
          >
            <LogOut aria-hidden="true" /><span>Logout</span>
          </button>
        </nav>
        <p className="qm-sidebar-foot">{mode === "teacher" ? "Teacher workspace" : "Your learning workspace"}</p>
      </aside>

      <div className="qm-main">
        <header className="qm-topbar">
          <button
            className="qm-icon-button qm-mobile-menu"
            type="button"
            aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((open) => !open)}
          >
            {sidebarOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <h1 className="qm-topbar-title">{title}</h1>
          <div className="qm-topbar-actions">
            <div className="qm-popover-wrap">
              <button
                className="qm-icon-button"
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen((open) => !open);
                  setProfileOpen(false);
                }}
              >
                <Bell aria-hidden="true" />
              </button>
              {notificationsOpen && (
                <div className="qm-popover" role="status">
                  <p className="qm-popover-copy">No notifications yet.</p>
                </div>
              )}
            </div>
            <span className="qm-topbar-divider" aria-hidden="true" />
            <div className="qm-popover-wrap">
              <button
                className="qm-profile-button"
                type="button"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen((open) => !open);
                  setNotificationsOpen(false);
                }}
              >
                <span className="qm-avatar"><UserRound aria-hidden="true" /></span>
                <span>{mode === "teacher" ? "Teacher" : "Student"}</span>
                <ChevronDown aria-hidden="true" size={17} />
              </button>
              {profileOpen && (
                <div className="qm-popover">
                  <p className="qm-popover-copy">Profile details are not connected yet.</p>
                  <Link className="qm-popover-link" to="/profile">View Profile</Link>
                  <Link className="qm-popover-link" to="/login">Sign in</Link>
                </div>
              )}
            </div>
          </div>
        </header>
        {notice && (
          <div className="qm-inline-notice" role="status">
            <span>{notice}</span>
            <button type="button" aria-label="Dismiss message" onClick={() => setNotice("")}>×</button>
          </div>
        )}
        <main className="qm-content">{children}</main>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, value, label, variant = "" }: { icon: LucideIcon; value: string; label: string; variant?: string }) {
  return (
    <article className="qm-stat-card">
      <span className={`qm-stat-icon ${variant}`}><Icon aria-hidden="true" /></span>
      <div>
        <div className="qm-stat-value">{value}</div>
        <div className="qm-stat-label">{label}</div>
      </div>
    </article>
  );
}

export function DashboardPage() {
  return (
    <AppShell active="dashboard" title="Student Dashboard">
      <QuizBanner
        title="Welcome!"
        description="Attempt quizzes, track your scores and check your rank on the leaderboard."
      />
      <section className="qm-stat-grid" aria-label="Quiz summary">
        <StatCard icon={ClipboardList} value="--" label="Available Quizzes" />
        <StatCard icon={CheckCircle2} value="--" label="Quizzes Attempted" variant="qm-stat-icon-green" />
        <StatCard icon={Trophy} value="--" label="Your Rank" variant="qm-stat-icon-amber" />
        <StatCard icon={ChartNoAxesColumnIncreasing} value="--" label="Average Score" />
      </section>
      <section className="qm-dashboard-grid">
        <div className="qm-panel">
          <div className="qm-panel-heading">
            <h2 className="qm-panel-title"><ClipboardList aria-hidden="true" />Available Quizzes</h2>
            <Link className="qm-text-link" to="/quizzes">View All <span aria-hidden="true">→</span></Link>
          </div>
          {quizRecords.length === 0 ? (
            <EmptyState icon={BookOpen} title="No quizzes available yet." description="Available quizzes will appear here when real quiz data is added." />
          ) : (
            <ul className="qm-quiz-preview-list">
              {quizRecords.slice(0, 3).map((quiz) => (
                <li className="qm-quiz-preview" key={quiz.id}>
                  <span className="qm-quiz-preview-icon"><BookOpen aria-hidden="true" /></span>
                  <span className="qm-quiz-preview-copy"><strong>{quiz.title}</strong><small>{quiz.durationMinutes} Minutes · {quiz.questionCount} Questions</small></span>
                  <Link className="qm-button" to="/quiz/$quizId" params={{ quizId: quiz.id }}>Attempt</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="qm-panel">
          <div className="qm-panel-heading">
            <h2 className="qm-panel-title"><History aria-hidden="true" />Recent Attempts</h2>
            <Link className="qm-text-link" to="/attempts">View All <span aria-hidden="true">→</span></Link>
          </div>
          <EmptyState icon={History} title="No attempts yet." description="Completed quiz attempts will appear here once they are available." />
        </div>
      </section>
    </AppShell>
  );
}

export function AvailableQuizzesPage({
  filters,
  onSearchChange,
  onSubjectChange,
  onDurationChange,
  onReset,
}: {
  filters: QuizFilters;
  onSearchChange: (value: string) => void;
  onSubjectChange: (value: string) => void;
  onDurationChange: (value: string) => void;
  onReset: () => void;
}) {
  const subjects = [...new Set(quizRecords.map((quiz) => quiz.subject))];
  const durations = [...new Set(quizRecords.map((quiz) => String(quiz.durationMinutes)))];
  const filteredQuizzes = filterQuizRecords(quizRecords, filters);
  const emptyMessage = quizRecords.length === 0 ? "No quizzes available yet." : "No quizzes match those filters.";

  return (
    <AppShell active="quizzes" title="Available Quizzes">
      <div className="qm-page-stack">
        <QuizBanner title="Available Quizzes" description="Take a quiz, test your knowledge and improve your rank!" />
        <div className="qm-filter-row" aria-label="Quiz filters">
          <label className="qm-input-wrap">
            <Search aria-hidden="true" />
            <input
              className="qm-input"
              type="search"
              aria-label="Search quizzes"
              placeholder="Search quiz by title or subject..."
              value={filters.q ?? ""}
              onChange={(event) => onSearchChange(event.currentTarget.value)}
            />
          </label>
          <label className="qm-select-wrap">
            <BookOpen aria-hidden="true" />
            <select className="qm-select" aria-label="Filter by subject" value={filters.subject ?? ""} disabled={subjects.length === 0} onChange={(event) => onSubjectChange(event.currentTarget.value)}>
              <option value="">All Subjects</option>
              {subjects.map((subject) => <option value={subject} key={subject}>{subject}</option>)}
            </select>
          </label>
          <label className="qm-select-wrap">
            <Clock3 aria-hidden="true" />
            <select className="qm-select" aria-label="Filter by duration" value={filters.duration ?? ""} disabled={durations.length === 0} onChange={(event) => onDurationChange(event.currentTarget.value)}>
              <option value="">All Durations</option>
              {durations.map((duration) => <option value={duration} key={duration}>{duration} Minutes</option>)}
            </select>
          </label>
          <button className="qm-button" type="button" onClick={onReset}><span aria-hidden="true">↻</span>Reset</button>
        </div>
        <div className="qm-table-wrap">
          <table className="qm-table">
            <thead>
              <tr>
                <th scope="col">Sr. No.</th>
                <th scope="col">Quiz Title</th>
                <th scope="col">Subject</th>
                <th scope="col">Total Questions</th>
                <th scope="col">Duration</th>
                <th scope="col">Total Marks</th>
                <th scope="col">Availability</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuizzes.length === 0 ? (
                <tr><td className="qm-table-empty" colSpan={8}>{emptyMessage}</td></tr>
              ) : filteredQuizzes.map((quiz, index) => (
                <tr key={quiz.id}>
                  <td>{index + 1}</td>
                  <td><strong>{quiz.title}</strong></td>
                  <td><span className="qm-chip">{quiz.subject}</span></td>
                  <td>{quiz.questionCount}</td>
                  <td>{quiz.durationMinutes} Min</td>
                  <td>{quiz.totalMarks}</td>
                  <td>{quiz.availability ?? "Open"}</td>
                  <td><Link className="qm-button" to="/quiz/$quizId" params={{ quizId: quiz.id }}>Attempt</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

function StudentTablePage({
  active,
  title,
  description,
  columns,
  emptyTitle,
  emptyDescription,
  icon,
}: {
  active: "attempts" | "leaderboard";
  title: string;
  description: string;
  columns: string[];
  emptyTitle: string;
  emptyDescription: string;
  icon: LucideIcon;
}) {
  const Icon = icon;
  return (
    <AppShell active={active} title={title}>
      <div className="qm-page-stack">
        <div className="qm-page-intro"><div><h2 className="qm-page-heading">{title}</h2><p className="qm-page-description">{description}</p></div></div>
        <div className="qm-table-wrap">
          <table className="qm-table">
            <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody><tr><td className="qm-table-empty" colSpan={columns.length}>{emptyTitle}</td></tr></tbody>
          </table>
        </div>
        <p className="qm-page-description">{emptyDescription}</p>
      </div>
    </AppShell>
  );
}

export function MyAttemptsPage() {
  return <StudentTablePage active="attempts" title="My Attempts" description="Review your completed quiz attempts." columns={["Quiz Name", "Attempt Date", "Score", "Percentage", "Result Status"]} emptyTitle="No attempts available yet." emptyDescription="Attempt history will appear here when real results are available." icon={History} />;
}

export function LeaderboardPage() {
  return <StudentTablePage active="leaderboard" title="Leaderboard" description="See student rankings and performance." columns={["Rank", "Student Name", "Total Score", "Performance"]} emptyTitle="No leaderboard data available yet." emptyDescription="Rankings will appear here after real result data is connected." icon={Trophy} />;
}

export function ProfilePage() {
  const profileFields = ["Student Name", "Email", "Roll Number", "Class"];
  return (
    <AppShell active="profile" title="Profile">
      <div className="qm-page-stack">
        <div className="qm-page-intro"><div><h2 className="qm-page-heading">Profile Information</h2><p className="qm-page-description">Your account details will appear here when an account is connected.</p></div></div>
        <section className="qm-panel">
          <div className="qm-profile-placeholder"><span className="qm-profile-large"><UserRound aria-hidden="true" /></span><div><h3 className="qm-panel-title">Student Profile</h3><p className="qm-page-description">No personal information has been provided.</p></div></div>
          <dl className="qm-profile-grid">
            {profileFields.map((field) => <div className="qm-profile-field" key={field}><dt>{field}</dt><dd>Not provided</dd></div>)}
          </dl>
        </section>
      </div>
    </AppShell>
  );
}

export function QuizAttemptPage() {
  return (
    <AppShell active="quizzes" title="Quiz Attempt">
      <section className="qm-panel">
        <EmptyState icon={ClipboardList} title="This quiz is not available yet." description="Quiz instructions, questions and the timer will appear after real quiz content is connected." />
        <div className="qm-center-action"><Link className="qm-button qm-button-secondary" to="/quizzes">Back to Available Quizzes</Link></div>
      </section>
    </AppShell>
  );
}

export function AuthenticationPage({ mode }: { mode: "login" | "register" }) {
  const [message, setMessage] = useState("");
  const isRegister = mode === "register";

  return (
    <main className="qm-auth-page">
      <section className="qm-auth-card">
        <Link className="qm-brand qm-auth-brand" to="/">
          <GraduationCap className="qm-brand-mark" aria-hidden="true" />
          <span><span className="qm-brand-name">QuizMaster</span><span className="qm-brand-caption">Online Quiz System</span></span>
        </Link>
        <h1 className="qm-auth-title">{isRegister ? "Create an account" : "Sign in"}</h1>
        <p className="qm-auth-copy">Account access is prepared, but authentication is not connected yet. Submitting will not create or sign in to an account.</p>
        <form className="qm-auth-form" onSubmit={(event) => { event.preventDefault(); setMessage("Authentication is not connected yet. No account information was saved."); }}>
          {isRegister && <label className="qm-field"><span className="qm-label">Full name</span><input className="qm-input" name="name" autoComplete="name" required /></label>}
          <label className="qm-field"><span className="qm-label">Email</span><input className="qm-input" type="email" name="email" autoComplete="email" required /></label>
          <label className="qm-field"><span className="qm-label">Password</span><input className="qm-input" type="password" name="password" autoComplete={isRegister ? "new-password" : "current-password"} minLength={8} required /></label>
          <button className="qm-button qm-auth-submit" type="submit">{isRegister ? "Create account" : "Sign in"}</button>
          {message && <p className="qm-status-note" role="status">{message}</p>}
        </form>
        <p className="qm-auth-switch">
          {isRegister ? "Already have an account? " : "New to QuizMaster? "}
          <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link>
        </p>
        <p className="qm-auth-switch"><Link to="/">Return to the dashboard</Link></p>
      </section>
    </main>
  );
}