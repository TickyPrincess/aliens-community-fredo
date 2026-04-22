import Link from "next/link";
import { Radar, Search, FolderKanban, Users, Clock4 } from "lucide-react";

const links = [
  { href: "/explore", label: "Explore", icon: Radar },
  { href: "/fredo", label: "Fredo", icon: Search },
  { href: "/cases", label: "Cases", icon: FolderKanban },
  { href: "/timeline", label: "Timeline", icon: Clock4 },
  { href: "/community", label: "Community", icon: Users }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="text-sm font-semibold tracking-[0.18em] text-text">
          ALIENS COMMUNITY <span className="text-accent">/ FREDO</span>
        </Link>
        <nav className="hidden gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-subtext transition hover:bg-mutedPanel hover:text-text">
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
