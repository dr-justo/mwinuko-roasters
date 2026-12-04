const LINKS = [
  ["#story", "Story"],
  ["#roast", "Roast"],
  ["#coffee", "Coffee"],
  ["#brew", "Brew"],
  ["#notes", "Notes and sources"],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-mark" aria-hidden="true">
          Mwinuko
        </p>
        <div className="footer-row">
          <p>Mwinuko is Swahili for elevation.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map(([href, name]) => (
              <a key={href} href={href}>
                {name}
              </a>
            ))}
            <a href="#top">Back to the top</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
