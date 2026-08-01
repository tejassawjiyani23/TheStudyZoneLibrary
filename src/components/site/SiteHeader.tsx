import { Link } from "@/lib/SimpleLink";
import { Button } from "@/components/ui/button";
import logo from "@/assets/Study_Zone_Library_Logo.webp";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/visit", label: "Visit Us" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/75 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-18 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="h-10 w-10 rounded-md bg-gold-soft/95 flex items-center justify-center overflow-hidden ring-1 ring-gold/40">
            <img src={logo} alt="The Study Zone Library logo" width={32} height={32} className="h-8 w-8 object-contain" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg text-foreground">The Study Zone</span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">Library · Amravati</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors relative py-1
                [&.active]:text-foreground [&.active]:after:content-[''] [&.active]:after:absolute [&.active]:after:-bottom-0.5 [&.active]:after:left-0 [&.active]:after:right-0 [&.active]:after:h-px [&.active]:after:bg-gold"
              activeProps={{ className: "active" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((prev) => !prev)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background/90 px-6 py-4 md:hidden mobile-menu">
          <div className="flex flex-col gap-3 items-center">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-sm text-muted-foreground mobile-menu-link w-full text-center" onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
