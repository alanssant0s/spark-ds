import { useMemo } from "react";
import { AppShell, BrandLockup, SparkMark } from "@ds";
import { SHOWCASE_BRAND } from "./appearance/options";
import { useShellAppearance } from "./appearance/useShellAppearance";
import { PageFooter } from "./components/PageFooter";
import { AppearanceFab } from "./components/appearance/AppearanceFab";
import {
  TopbarLeading,
  TopbarNav,
  TopbarTrailing,
  buildUserMenu,
} from "./components/TopbarActions";
import {
  BareRouteView,
  ShellRouteView,
  StandaloneRouteView,
} from "./components/RouteView";
import { buildNavItems } from "./routes/buildNavItems";
import { getRoute } from "./routes/registry";
import { useHashRoute } from "./routes/useHashRoute";

export function App() {
  const { slug, navigate } = useHashRoute();
  const route = getRoute(slug);

  /** Aparência: padrões do DS < opções da rota (páginas de layout) < ajustes do customizer. */
  const appearance = useShellAppearance(route?.shell);
  const { prefs, setPref } = appearance;
  const userMenu = useMemo(() => buildUserMenu(navigate), [navigate]);
  const navItems = useMemo(
    () => buildNavItems({ activeSlug: slug, navigate }),
    [slug, navigate],
  );

  if (route?.layout === "standalone")
    return <StandaloneRouteView slug={slug} />;
  if (route?.layout === "bare") return <BareRouteView slug={slug} />;

  const shell = route?.shell;

  return (
    <>
      <AppShell
        // Remonta só quando a rota pede um shell diferente (ex.: sidebar compacta).
        key={shell ? slug : "default"}
        brand={SHOWCASE_BRAND}
        theme={prefs.theme}
        navLayout={prefs.navLayout}
        defaultSidebarCollapsed={shell?.defaultSidebarCollapsed}
        variant={{
          ...shell?.variant,
          sidebarColor: prefs.sidebarColor,
          topbarColor: prefs.topbarColor,
          sidebarSize: prefs.sidebarSize,
          width: prefs.width,
          position: prefs.position,
        }}
        navItems={navItems}
        logo={<BrandLockup size={30} />}
        collapsedLogo={<SparkMark width={28} height={28} />}
        onLogoClick={() => navigate("index")}
        userName="Miguel Alves"
        userRole="Admin Head"
        userAvatarSrc="/images/users/user-1.jpg"
        userMenu={userMenu}
        topbarNav={<TopbarNav navigate={navigate} />}
        topbarExtra={
          <TopbarLeading
            theme={prefs.theme}
            onToggleTheme={() =>
              setPref("theme", prefs.theme === "dark" ? "light" : "dark")
            }
            navigate={navigate}
          />
        }
        topbarTrailing={<TopbarTrailing />}
        footer={<PageFooter />}
        searchPlaceholder="Quick Search..."
        notificationCount={5}
        notifications={[
          { id: "1", text: "Half day on 22 Oct is pending.", timeLabel: "2m" },
        ]}
      >
        <ShellRouteView slug={slug} breadcrumbPlacement={prefs.breadcrumb} />
      </AppShell>
      <AppearanceFab {...appearance} />
    </>
  );
}
