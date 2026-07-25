import { Link, useLocation } from "@tanstack/react-router";
import { Home, Heart, MessageCircle, Award, User } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/feelings", label: "Feel", icon: Heart },
  { to: "/coach", label: "Coach", icon: MessageCircle },
  { to: "/plans", label: "Premium", icon: Award },
  { to: "/profile", label: "Me", icon: User },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-4 pb-5 pt-2">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="glass-card relative mx-auto flex max-w-md items-center justify-around px-2 py-2 shadow-2xl backdrop-blur-2xl">
        {items.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <Link
              key={to} to={to}
              className="group flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 transition-transform duration-200 ease-out active:scale-90"
            >
              <div className={`relative flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-300 ease-out ${active ? "bg-divine-gradient divine-glow scale-105" : "bg-transparent scale-100"}`}>
                {active && <span className="absolute -top-2 h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_2px_var(--color-primary)]" />}
                <Icon className={`h-[19px] w-[19px] transition-colors ${active ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"}`} strokeWidth={active ? 2.3 : 1.7} />
              </div>
              <span className={`text-[10px] font-medium tracking-wide transition-colors ${active ? "text-foreground" : "text-muted-foreground"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

