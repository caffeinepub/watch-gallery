import { Outlet, Link } from '@tanstack/react-router';
import { Watch } from 'lucide-react';

export default function Layout() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' ? window.location.hostname : 'watch-gallery';

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <Watch className="h-8 w-8 text-luxury-gold" strokeWidth={1.5} />
            <span className="font-serif text-2xl font-light tracking-wide text-foreground">
              Elite Chrono
            </span>
          </Link>
          <nav className="flex items-center gap-8">
            <Link
              to="/"
              className="font-sans text-sm font-light uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Collection
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <Watch className="h-6 w-6 text-luxury-gold" strokeWidth={1.5} />
              <span className="font-serif text-lg font-light tracking-wide text-foreground">
                Elite Chrono
              </span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground md:items-end">
              <p className="font-light">
                Built with <span className="text-luxury-gold">♥</span> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-normal text-foreground transition-colors hover:text-luxury-gold"
                >
                  caffeine.ai
                </a>
              </p>
              <p className="font-light">© {currentYear} Elite Chrono. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
