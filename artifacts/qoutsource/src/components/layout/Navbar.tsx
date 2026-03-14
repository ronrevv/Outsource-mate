import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Global Services", href: "/global-services" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-border shadow-sm"
          : "bg-transparent",
        location === "/" && !isScrolled ? "text-white" : "text-foreground"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className={cn(
              "p-2 rounded-xl transition-colors",
              location === "/" && !isScrolled ? "bg-white/10" : "bg-primary/10"
            )}>
              <Building2 className={cn(
                "w-6 h-6",
                location === "/" && !isScrolled ? "text-white" : "text-primary"
              )} />
            </div>
            <span className="font-bold text-xl tracking-tight">
              QOutsource<span className={cn(
                location === "/" && !isScrolled ? "text-blue-300" : "text-primary"
              )}>Mate</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:opacity-70",
                  location === link.href
                    ? "font-semibold opacity-100"
                    : "opacity-80"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link href="/contact">
              <Button 
                variant={location === "/" && !isScrolled ? "secondary" : "default"}
                className={cn(
                  "rounded-full px-6 shadow-md hover:shadow-lg transition-all",
                  location === "/" && !isScrolled && "bg-white text-[#0F172A] hover:bg-white/90"
                )}
              >
                Get Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-lg transition-all duration-300 overflow-hidden",
          mobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "block px-3 py-3 rounded-md text-base font-medium text-foreground hover:bg-slate-50 transition-colors",
                location === link.href && "text-primary bg-primary/5"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 pb-2 px-3">
            <Link href="/contact" className="w-full block">
              <Button className="w-full rounded-xl">Get Consultation</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
