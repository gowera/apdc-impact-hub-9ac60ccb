import { useState } from "react";
import { NavLink } from "./NavLink";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import logo from "@/assets/logo-apdc.jpg";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Accueil" },
    { to: "/about", label: "À Propos" },
    { to: "/programs", label: "Nos Programmes" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3">
            <img src={logo} alt="APDC Logo" className="h-14 w-14 object-contain" />
            <div className="hidden md:block">
              <div className="font-bold text-lg text-foreground">APDC</div>
              <div className="text-xs text-muted-foreground">Actions pour la Paix</div>
            </div>
          </NavLink>

          {/* Desktop Navigation (Large screens only) */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-foreground hover:text-primary transition-colors font-medium text-base"
                activeClassName="text-primary"
              >
                {link.label}
              </NavLink>
            ))}
            <ThemeToggle />
            <NavLink to="/donate">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Faire un Don
              </Button>
            </NavLink>
          </div>

          {/* Tablet/Mobile Menu Buttons */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            {/* Donate button visible on tablet, hidden on mobile */}
            <NavLink to="/donate" className="hidden md:block">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Faire un Don
              </Button>
            </NavLink>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 space-y-3 animate-fade-in">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="block py-2 text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {/* Donate button only in mobile menu (hidden on tablet since it's outside) */}
            <NavLink to="/donate" onClick={() => setIsOpen(false)} className="md:hidden">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-2">
                Faire un Don
              </Button>
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
