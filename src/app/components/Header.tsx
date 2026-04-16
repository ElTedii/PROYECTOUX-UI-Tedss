import { Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-foreground group-hover:opacity-80 transition-opacity flex items-center justify-center">
              <span className="text-background text-xl font-light">Y</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm tracking-[0.2em] uppercase text-foreground">Yale School</span>
              <span className="text-xs tracking-[0.15em] text-muted-foreground">of Art</span>
            </div>
          </Link>

          {/* Right Side - Theme Toggle + Menu */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted transition-colors rounded-sm"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-foreground" />
              )}
            </button>

            {/* Hamburger Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg">
          <nav className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
            <ul className="space-y-6">
              <li>
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/directorio"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Departamentos
                </Link>
              </li>
              <li>
                <Link
                  to="/admisiones"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Admisiones
                </Link>
              </li>
              <li>
                <Link
                  to="/galeria"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Galería
                </Link>
              </li>
              <li>
                <Link
                  to="/facultad"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Facultad
                </Link>
              </li>
              <li>
                <Link
                  to="/eventos"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Eventos
                </Link>
              </li>
              <li>
                <Link
                  to="/acerca"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Acerca
                </Link>
              </li>
              <li>
                <Link
                  to="/contacto"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl text-foreground hover:text-muted-foreground transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}