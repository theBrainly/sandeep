import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  // Track scroll for background effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      {/* Top Navbar - Desktop */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-4"
          }`}
      >
        <div className="container mx-auto px-4">
          <div
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-full border transition-all duration-500"
            style={{
              background: scrolled ? "var(--glass-bg)" : "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              backdropFilter: "blur(20px)",
              boxShadow: scrolled ? `0 8px 32px var(--shadow-color)` : "none"
            }}
          >
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 px-2"
            >
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-primary-foreground text-sm">S3D</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-foreground tracking-wide">SANDEEP</span>
                <span className="hidden md:block text-[9px] text-muted-foreground tracking-[0.2em] uppercase">3D Visualization</span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-secondary/50 hover:bg-secondary transition-all duration-300 text-foreground"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              {/* CTA Button - Desktop */}
              <Button
                size="sm"
                className="hidden lg:flex rounded-full px-5 font-medium"
                onClick={() => navigate('/contact')}
              >
                Get Quote
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-secondary/50 text-foreground"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation - Full Screen Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(30px)",
            }}
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Menu Content */}
          <div className="relative h-full flex flex-col p-6">
            {/* Close Button */}
            <div className="flex justify-between items-center mb-12">
              <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                  <span className="font-heading font-bold text-primary-foreground text-sm">S3D</span>
                </div>
                <span className="font-heading font-bold text-foreground">SANDEEP</span>
              </Link>
              <button
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center"
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 flex flex-col justify-center gap-2">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 animate-fade-in ${isActive(item.href)
                      ? "bg-primary"
                      : "hover:bg-secondary/50"
                    }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className={`text-sm font-medium ${isActive(item.href) ? "text-primary-foreground/60" : "text-muted-foreground"
                    }`}>
                    0{index + 1}
                  </span>
                  <span className={`text-2xl font-heading font-bold ${isActive(item.href) ? "text-primary-foreground" : "text-foreground"
                    }`}>
                    {item.label}
                  </span>
                  <ArrowRight className={`w-5 h-5 ml-auto transition-transform group-hover:translate-x-1 ${isActive(item.href) ? "text-primary-foreground" : "text-muted-foreground"
                    }`} />
                </button>
              ))}
            </nav>

            {/* Bottom Section */}
            <div className="pt-8 border-t border-border space-y-4">
              {/* Theme Toggle in Menu */}
              <div className="flex items-center justify-between px-4">
                <span className="text-sm text-muted-foreground">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-foreground"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-4 h-4" />
                      <span className="text-sm">Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4" />
                      <span className="text-sm">Dark</span>
                    </>
                  )}
                </button>
              </div>

              <Button
                size="lg"
                className="w-full rounded-full font-medium"
                onClick={() => { navigate('/contact'); setIsMenuOpen(false); }}
              >
                Get a Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
