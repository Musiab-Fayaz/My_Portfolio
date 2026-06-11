export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-display font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-primary text-primary-foreground text-xs">
            MF
          </span>
          Musiab Fayaz
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Musiab Fayaz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
