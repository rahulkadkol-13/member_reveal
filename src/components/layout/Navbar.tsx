const NAV_LINKS = [
  { href: '#technical', label: 'Technical' },
  { href: '#non-technical', label: 'Non Technical' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white bg-black">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <a href="#" className="group flex items-center gap-4">
          <span className="font-ethnocentric text-2xl font-black uppercase tracking-tighter">Atraic</span>
        </a>
        <div className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-[#A78BFA]"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-gray-500">Registry_v2.4</div>
      </nav>
    </header>
  );
}
