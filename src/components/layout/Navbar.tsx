import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Loans", href: "/loans" },
  { label: "Compare Banks", href: "/compare" },
  { label: "CIBIL Score", href: "/cibil" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" data-testid="link-logo" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-[hsl(222,47%,11%)] flex items-center justify-center shadow-sm group-hover:bg-[hsl(35,100%,55%)] transition-colors">
              <span className="text-white font-extrabold text-base leading-none">A</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-[hsl(222,47%,11%)] text-lg tracking-tight">ASY</span>
              <span className="text-[10px] font-semibold text-[hsl(35,100%,45%)] uppercase tracking-widest">Finance</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" data-testid="nav-desktop">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-colors",
                  location === link.href
                    ? "text-[hsl(35,100%,45%)] bg-[hsl(35,100%,97%)]"
                    : "text-[hsl(222,47%,25%)] hover:text-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,97%)]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              className="bg-[hsl(35,100%,55%)] hover:bg-[hsl(35,100%,48%)] text-[hsl(222,47%,11%)] font-bold px-6 shadow-none border-0"
              size="sm"
            >
              <Link href="/loans" data-testid="button-apply-nav">Apply Now</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            data-testid="button-mobile-menu"
            className="md:hidden p-2 rounded-lg text-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,96%)] transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          data-testid="nav-mobile"
          className="md:hidden bg-white border-t border-border shadow-lg px-4 py-4 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-testid={`link-mobile-${link.label.toLowerCase()}`}
              className={cn(
                "block px-4 py-3 rounded-lg text-sm font-semibold transition-colors",
                location === link.href
                  ? "text-[hsl(35,100%,45%)] bg-[hsl(35,100%,97%)]"
                  : "text-[hsl(222,47%,25%)] hover:bg-[hsl(222,47%,97%)]"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="mt-2 w-full bg-[hsl(35,100%,55%)] hover:bg-[hsl(35,100%,48%)] text-[hsl(222,47%,11%)] font-bold border-0 shadow-none"
          >
            <Link href="/loans" data-testid="button-apply-mobile">Apply Now</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
