import { Link } from "react-router";
import { Home } from "lucide-react";

export function NotFound() {
  return (
    <div className="w-full min-h-[calc(100vh-16rem)] flex items-center justify-center bg-muted">
      <div className="text-center px-4">
        <div className="mb-8">
          <h1 className="text-9xl text-primary mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl mb-4 text-foreground">
            Seite nicht gefunden
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Die gesuchte Seite existiert leider nicht. Kehren Sie zur Startseite zurück
            oder besuchen Sie unsere Galerie.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
          >
            <Home className="w-5 h-5" />
            Zur Startseite
          </Link>
          <Link
            to="/galerie"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            Zur Galerie
          </Link>
        </div>
      </div>
    </div>
  );
}
