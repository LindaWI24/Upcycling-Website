export function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm z-50">
      <div className="flex flex-col items-center gap-6">
        {/* Animated spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
          <div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-secondary animate-spin"
            style={{ animationDuration: '1.5s' }}
          ></div>
        </div>

        {/* Logo or text */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Upcycling by Katja
          </h2>
          <p className="text-sm text-muted-foreground">
            Lädt gerade...
          </p>
        </div>

        {/* Animated dots */}
        <div className="flex gap-2">
          <div
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: '0s' }}
          ></div>
          <div
            className="w-2 h-2 bg-secondary rounded-full animate-bounce"
            style={{ animationDelay: '0.2s' }}
          ></div>
          <div
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: '0.4s' }}
          ></div>
        </div>
      </div>
    </div>
  );
}
