import { useState, Suspense } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Instagram, Facebook } from "lucide-react";
import { ScrollToTop } from "./ScrollToTop";
import { LoadingScreen } from "./LoadingScreen";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [whatsappVisible, setWhatsappVisible] = useState(true);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Galerie", href: "/galerie" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      {/* Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20 md:h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/Logo_1_Logo_RGB-removebg-preview.png"
                alt="Upcycling by Katja Holzheuer"
                className="h-12 sm:h-16 md:h-20 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-md transition-colors text-sm md:text-base ${
                    isActive(item.href)
                      ? "bg-primary text-white"
                      : "text-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-foreground" />
              ) : (
                <Menu className="h-6 w-6 text-foreground" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-2 border-t border-border">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md mb-1 text-sm transition-colors ${
                    isActive(item.href)
                      ? "bg-primary text-white"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Suspense fallback={<LoadingScreen />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 items-start">
            {/* Left - Upcycling Info */}
            <div className="text-center md:text-left">
              <h3 className="text-base sm:text-lg md:text-xl mb-2 sm:mb-3 text-foreground">Upcycling by Katja Holzheuer</h3>
              <p className="text-xs sm:text-sm text-muted-foreground italic line-clamp-3">
                Nachhaltiger Schmuck und Deko aus upgecycelten Kaffeekapseln seit 2014
              </p>
            </div>

            {/* Middle - Logo & Social Links */}
            <div className="flex flex-col items-center gap-2 sm:gap-4">
              <img
                src="/images/Logo_1_Logo_RGB-removebg-preview.png"
                alt="Upcycling by Katja Holzheuer"
                className="h-12 sm:h-16 md:h-20 w-auto"
              />
              <div className="flex gap-3 sm:gap-4">
                <a
                  href="https://www.instagram.com/upcycling_by_katjaholzheuer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-primary/40 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all text-primary"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 sm:w-5 h-4 sm:h-5" />
                </a>
                <a
                  href="https://www.facebook.com/UpcyclingKatjaHolzheuer/?locale=de_DE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-primary/40 flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all text-primary"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 sm:w-5 h-4 sm:h-5" />
                </a>
              </div>
            </div>

            {/* Right - Contact */}
            <div className="text-center md:text-left">
              <h3 className="text-base sm:text-lg md:text-lg mb-2 sm:mb-3 text-foreground">Kontakt</h3>
              <div className="space-y-0.5 sm:space-y-1 text-xs sm:text-sm text-muted-foreground">
                <p className="truncate">Katja Holzheuer</p>
                <p className="truncate">Auf der Breite 28</p>
                <p className="truncate">89129 Langenau</p>
                <p className="truncate">
                  <a href="tel:015206706311" className="hover:text-primary transition-colors">
                    0152 06706311
                  </a>
                </p>
                <p className="truncate">
                  <a href="mailto:katja@holzheuer.info" className="hover:text-primary transition-colors">
                    katja@holzheuer.info
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border mt-4 sm:mt-6 md:mt-8 pt-3 sm:pt-4 md:pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm text-muted-foreground text-center">
              <p className="text-xs sm:text-sm">
                &copy; {new Date().getFullYear()} Upcycling. Alle Rechte vorbehalten.
              </p>
              <div className="flex gap-3 sm:gap-4">
                <Link to="/impressum" className="hover:text-primary transition-colors text-xs sm:text-sm">
                  Impressum
                </Link>
                <Link to="/datenschutz" className="hover:text-primary transition-colors text-xs sm:text-sm">
                  Datenschutz
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      {whatsappVisible && (
        <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40">
          <a
            href="https://wa.me/4915206706311"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-16 h-16 md:w-14 md:h-14 bg-primary rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Kontakt via WhatsApp"
            title="Kontakt via WhatsApp"
          >
            <img
              src="/images/whatsapp.png"
              alt="WhatsApp"
              className="w-9 h-9 md:w-8 md:h-8"
            />
          </a>

          {/* Close Button (Mobile only) */}
          <button
            onClick={() => setWhatsappVisible(false)}
            className="md:hidden absolute -top-3 -right-3 w-6 h-6 bg-gray-600 hover:bg-gray-800 text-white rounded-full flex items-center justify-center text-sm transition-all"
            aria-label="WhatsApp Button schließen"
            title="Button ausblenden"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
