import { SyncStatusBadge } from "@/components/SyncStatusBadge";
import { cn } from "@/lib/utils";
import type { SleepStage } from "@/types/sleep";
import { Link, useLocation } from "@tanstack/react-router";
import { Activity, BarChart2, Info, Moon, Music2, Sunrise } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  stage?: SleepStage;
  /** When true, hides the bottom navigation (Sanctuary / State 1) */
  hideNav?: boolean;
}

const STAGE_GRADIENTS: Record<SleepStage, string> = {
  awake:
    "radial-gradient(ellipse 80% 60% at 30% 40%, oklch(0.25 0.14 260 / 0.8) 0%, oklch(0.10 0.06 260 / 0.6) 50%, oklch(0.08 0 0) 100%)",
  light:
    "radial-gradient(ellipse 80% 60% at 40% 35%, oklch(0.30 0.16 275 / 0.8) 0%, oklch(0.18 0.10 265 / 0.6) 50%, oklch(0.08 0 0) 100%)",
  deep: "radial-gradient(ellipse 80% 60% at 20% 50%, oklch(0.18 0.12 245 / 0.9) 0%, oklch(0.10 0.06 250 / 0.6) 60%, oklch(0.08 0 0) 100%)",
  rem: "radial-gradient(ellipse 80% 60% at 50% 30%, oklch(0.25 0.18 290 / 0.8) 0%, oklch(0.15 0.12 280 / 0.6) 50%, oklch(0.08 0 0) 100%)",
  waking:
    "radial-gradient(ellipse 80% 60% at 70% 60%, oklch(0.55 0.15 70 / 0.7) 0%, oklch(0.30 0.12 55 / 0.5) 40%, oklch(0.12 0.04 45 / 0.3) 70%, oklch(0.08 0 0) 100%)",
};

const navItems = [
  { to: "/sleep", label: "Sleep", icon: Moon },
  { to: "/soundscapes", label: "Sounds", icon: Music2 },
  { to: "/wake", label: "Wake", icon: Sunrise },
  { to: "/statistics", label: "Stats", icon: BarChart2 },
  { to: "/sensor", label: "Sensor", icon: Activity },
  { to: "/about", label: "About", icon: Info },
];

export function Layout({
  children,
  stage = "awake",
  hideNav = false,
}: LayoutProps) {
  const location = useLocation();

  return (
    <div className="relative min-h-svh flex flex-col overflow-hidden bg-background">
      {/* Animated circadian background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 transition-all ease-in-out"
        style={{
          transitionDuration: "4000ms",
          background: STAGE_GRADIENTS[stage],
        }}
      />
      {/* Ambient orbs */}
      <div
        aria-hidden="true"
        className="fixed top-[-10%] left-[-5%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full pointer-events-none z-0 opacity-20 animate-float"
        style={{
          background:
            stage === "waking"
              ? "radial-gradient(circle, oklch(0.72 0.18 70) 0%, transparent 70%)"
              : "radial-gradient(circle, oklch(0.45 0.12 260) 0%, transparent 70%)",
          filter: "blur(60px)",
          transition: "background 4s ease-in-out",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed bottom-[-5%] right-[-5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full pointer-events-none z-0 opacity-15"
        style={{
          background:
            "radial-gradient(circle, oklch(0.58 0.15 250) 0%, transparent 70%)",
          filter: "blur(50px)",
          animationDelay: "1.5s",
        }}
      />

      {/* Header — hidden in Sanctuary state */}
      {!hideNav && (
        <header className="relative z-10 flex items-center justify-between px-6 pt-safe-top pt-4 pb-3">
          <span className="font-display text-xl font-semibold tracking-widest text-foreground/90 select-none">
            KAIROS
          </span>
          <div className="flex items-center gap-3">
            <SyncStatusBadge />
            <div className="glass-card px-3 py-1.5">
              <span
                className={cn(
                  "text-xs font-mono uppercase tracking-widest animate-glow-pulse",
                  stage === "waking" ? "text-accent" : "text-primary",
                )}
              >
                {stage.replace("-", " ")}
              </span>
            </div>
          </div>
        </header>
      )}

      {/* Main content */}
      <main
        className={cn(
          "relative z-10 flex-1 overflow-y-auto",
          hideNav ? "" : "pb-28",
        )}
      >
        {children}
      </main>

      {/* Bottom navigation — hidden in Sanctuary state */}
      {!hideNav && (
        <nav
          data-ocid="app.nav"
          className="fixed bottom-0 inset-x-0 z-20 pb-safe-bottom"
          aria-label="Main navigation"
        >
          <div className="mx-4 mb-4 glass-panel px-2 pt-2 pb-1 flex flex-col items-stretch">
            <div className="flex items-center justify-around">
              {navItems.map(({ to, label, icon: Icon }) => {
                const active =
                  location.pathname === to ||
                  location.pathname.startsWith(`${to}/`);
                return (
                  <Link
                    key={to}
                    to={to}
                    data-ocid={`app.nav.${label.toLowerCase()}-link`}
                    className={cn(
                      "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-smooth min-w-[56px]",
                      active
                        ? "text-accent bg-accent/10"
                        : "text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
                    <span className="text-[10px] font-body font-medium tracking-wide">
                      {label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Caffeine attribution — always visible, even in Sanctuary (hideNav) mode */}
      <p className="fixed bottom-1.5 inset-x-0 z-30 text-center font-mono text-[9px] text-foreground/30 select-none pointer-events-none">
        Built with{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground/50 transition-colors duration-200 pointer-events-auto"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
