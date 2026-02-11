import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { SiWhatsapp } from "react-icons/si";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 20);
      setVisible(currentScroll < lastScroll || currentScroll < 80);
      setLastScroll(currentScroll);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <header
      data-testid="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between gap-4 h-16 md:h-20">
        <Link href="/" data-testid="link-home-logo">
          <span className="font-bold text-xl tracking-tight" style={{ color: "#8B9D83" }}>
            VPP<span className="text-foreground"> Group</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" data-testid="nav-desktop">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button
                variant="ghost"
                data-testid={`link-nav-${link.label.toLowerCase()}`}
                className={`text-sm font-medium ${
                  location === link.href
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
            <Button data-testid="button-header-whatsapp" className="gap-2" style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}>
              <SiWhatsapp className="w-4 h-4" />
              <span>WhatsApp</span>
            </Button>
          </a>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-background p-0">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="flex flex-col h-full">
              <div className="p-6 border-b border-border">
                <span className="font-bold text-xl" style={{ color: "#8B9D83" }}>
                  VPP<span className="text-foreground"> Group</span>
                </span>
              </div>
              <nav className="flex flex-col p-4 gap-1">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                    <Button
                      variant="ghost"
                      data-testid={`link-mobile-${link.label.toLowerCase()}`}
                      className={`w-full justify-start text-base h-12 ${
                        location === link.href
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </nav>
              <div className="mt-auto p-4 border-t border-border flex flex-col gap-2">
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                  <Button data-testid="button-mobile-whatsapp" className="w-full gap-2" style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}>
                    <SiWhatsapp className="w-4 h-4" />
                    WhatsApp
                  </Button>
                </a>
                <a href="tel:+919999999999">
                  <Button variant="outline" data-testid="button-mobile-call" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
