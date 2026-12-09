import { useMemo } from "react";
import { AppShell } from "@innova/design-system";
import type { Area, ScreenId } from "./navigation/types";
import {
  APP_SHELL_SCREENS,
  defaultScreenForArea,
  screensForShowcaseArea,
  showcaseAreaForScreen,
} from "./navigation/areas";
import { breadcrumbsForScreen } from "./navigation/breadcrumbs";
import { buildShellNav } from "./navigation/buildShellNav";
import { useScreenRoute } from "./navigation/useScreenRoute";
import { useShellAppearance } from "./navigation/useShellAppearance";
import { AppearanceFab } from "./components/AppearanceFab";
import {
  SHOWCASE_CHROME_HEIGHT_PX,
  ShowcaseChrome,
} from "./components/ShowcaseChrome";
import { ThemeToggle } from "./components/ThemeToggle";
import { LandingPage } from "./screens/LandingPage";
import { StorePage } from "./screens/StorePage";
import { ComponentsPage } from "./screens/ComponentsPage";
import {
  CheckEmailPage,
  ForgotPasswordPage,
  InviteAcceptPage,
  LockScreenPage,
  LoginPage,
  ResetPasswordPage,
  SignupPage,
  TwoFactorPage,
  VerifyEmailPage,
} from "./screens/auth/AuthScreens";
import {
  BillingPage,
  DashboardPage,
  NotificationsPage,
  ProfilePage,
  RecordDetailPage,
  RecordFormPage,
  RecordsListPage,
  SettingsPage,
  TeamPage,
} from "./screens/app/AppScreens";
import {
  AnalyticsDashboardPage,
  OpsDashboardPage,
} from "./screens/app/DashboardScreens";
import {
  CalendarPage,
  ChatPage,
  MailboxPage,
  ProjectsPage,
  TasksPage,
  TicketsPage,
} from "./screens/apps/ModuleScreens";
import { FilesPage } from "./screens/apps/FilesPage";
import {
  ComingSoonPage,
  EmptyCollectionPage,
  ForbiddenPage,
  LoadingPage,
  MaintenancePage,
  NotFoundPage,
  OfflinePage,
  ServerErrorPage,
  SessionExpiredPage,
} from "./screens/system/SystemScreens";

export function App() {
  const [screen, setScreen] = useScreenRoute("landing");
  const {
    brand,
    theme,
    navLayout,
    accent,
    setBrand,
    setTheme,
    toggleDark,
    setNavLayout,
    setAccent,
  } = useShellAppearance();
  const area = showcaseAreaForScreen(screen);
  const chromeScreens = screensForShowcaseArea(area);

  const navigate = (next: ScreenId) => setScreen(next);
  const selectArea = (nextArea: Area) => setScreen(defaultScreenForArea(nextArea));
  const selectScreen = (next: ScreenId) => setScreen(next);

  const shellNav = useMemo(
    () => buildShellNav(screen, navigate),
    [screen],
  );

  const breadcrumb = useMemo(
    () => breadcrumbsForScreen(screen, navigate),
    [screen],
  );

  const content = renderScreen(screen, navigate);
  const usesShell = APP_SHELL_SCREENS.has(screen) && screen !== "loading";

  const wrapped = usesShell ? (
    <AppShell
      navItems={shellNav}
      breadcrumb={breadcrumb}
      theme={theme}
      navLayout={navLayout}
      brand={brand}
      stickyTopOffsetPx={SHOWCASE_CHROME_HEIGHT_PX}
      onLogoClick={() => navigate("dashboard")}
      onLogout={() => navigate("login")}
      onOpenProfile={() => navigate("profile")}
      onOpenSettings={() => navigate("settings")}
      onOpenNotifications={() => navigate("notifications")}
      topbarExtra={
        <ThemeToggle theme={theme} onToggleDark={toggleDark} />
      }
      notifications={[
        {
          id: "n1",
          text: "Novo convite de equipe",
          read: false,
          timeLabel: "há 12 min",
        },
        {
          id: "n2",
          text: "Fatura INV-2042 disponível",
          read: false,
          timeLabel: "há 1 h",
        },
        {
          id: "n3",
          text: "Release DS Apple publicado",
          read: true,
          timeLabel: "ontem",
        },
      ]}
    >
      {content}
    </AppShell>
  ) : (
    content
  );

  return (
    <div
      className="min-h-screen bg-ds-canvas"
      data-ds-theme={theme}
      data-ds-brand={brand}
    >
      <ShowcaseChrome
        area={area}
        screen={screen}
        screens={chromeScreens}
        onAreaChange={selectArea}
        onScreenChange={selectScreen}
      />
      {wrapped}
      <AppearanceFab
        brand={brand}
        theme={theme}
        navLayout={navLayout}
        accent={accent}
        onBrandChange={setBrand}
        onThemeChange={setTheme}
        onNavLayoutChange={setNavLayout}
        onAccentChange={setAccent}
      />
    </div>
  );
}

function renderScreen(screen: ScreenId, navigate: (screen: ScreenId) => void) {
  switch (screen) {
    case "landing":
      return (
        <LandingPage
          onOpenStore={() => navigate("store")}
          onOpenComponents={() => navigate("components")}
          onGoHome={() => navigate("landing")}
        />
      );
    case "store":
      return (
        <StorePage
          onOpenComponents={() => navigate("components")}
          onGoHome={() => navigate("landing")}
        />
      );
    case "components":
      return (
        <ComponentsPage
          onOpenStore={() => navigate("store")}
          onOpenLanding={() => navigate("landing")}
        />
      );
    case "login":
      return <LoginPage onNavigate={navigate} />;
    case "signup":
      return <SignupPage onNavigate={navigate} />;
    case "forgot":
      return <ForgotPasswordPage onNavigate={navigate} />;
    case "check-email":
      return <CheckEmailPage onNavigate={navigate} />;
    case "reset":
      return <ResetPasswordPage onNavigate={navigate} />;
    case "lock":
      return <LockScreenPage onNavigate={navigate} />;
    case "verify":
      return <VerifyEmailPage onNavigate={navigate} />;
    case "invite":
      return <InviteAcceptPage onNavigate={navigate} />;
    case "two-factor":
      return <TwoFactorPage onNavigate={navigate} />;
    case "dashboard":
      return <DashboardPage onNavigate={navigate} />;
    case "analytics":
      return <AnalyticsDashboardPage onNavigate={navigate} />;
    case "ops":
      return <OpsDashboardPage onNavigate={navigate} />;
    case "records":
      return <RecordsListPage onNavigate={navigate} />;
    case "record-detail":
      return <RecordDetailPage onNavigate={navigate} />;
    case "record-form":
      return <RecordFormPage onNavigate={navigate} />;
    case "notifications":
      return <NotificationsPage />;
    case "profile":
      return <ProfilePage onNavigate={navigate} />;
    case "settings":
      return <SettingsPage />;
    case "team":
      return <TeamPage />;
    case "billing":
      return <BillingPage />;
    case "tasks":
    case "tasks-board":
      return <TasksPage view="board" onNavigate={navigate} />;
    case "tasks-list":
      return <TasksPage view="list" onNavigate={navigate} />;
    case "calendar":
      return <CalendarPage />;
    case "mailbox":
    case "mailbox-inbox":
      return <MailboxPage folder="inbox" onNavigate={navigate} />;
    case "mailbox-sent":
      return <MailboxPage folder="sent" onNavigate={navigate} />;
    case "mailbox-drafts":
      return <MailboxPage folder="drafts" onNavigate={navigate} />;
    case "chat":
      return <ChatPage />;
    case "tickets":
    case "tickets-queue":
      return <TicketsPage view="queue" onNavigate={navigate} />;
    case "tickets-resolved":
      return <TicketsPage view="resolved" onNavigate={navigate} />;
    case "files":
      return <FilesPage />;
    case "projects":
    case "projects-active":
      return <ProjectsPage view="active" onNavigate={navigate} />;
    case "projects-archive":
      return <ProjectsPage view="archive" onNavigate={navigate} />;
    case "not-found":
      return <NotFoundPage onNavigate={navigate} />;
    case "forbidden":
      return <ForbiddenPage onNavigate={navigate} />;
    case "server-error":
      return <ServerErrorPage onNavigate={navigate} />;
    case "maintenance":
      return <MaintenancePage onNavigate={navigate} />;
    case "offline":
      return <OfflinePage onNavigate={navigate} />;
    case "session-expired":
      return <SessionExpiredPage onNavigate={navigate} />;
    case "coming-soon":
      return <ComingSoonPage onNavigate={navigate} />;
    case "empty":
      return <EmptyCollectionPage onNavigate={navigate} />;
    case "loading":
      return <LoadingPage />;
    default:
      return <NotFoundPage onNavigate={navigate} />;
  }
}
