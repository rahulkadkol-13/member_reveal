const NAV_LINKS = [
  { href: '#technical', label: 'Technical' },
  { href: '#non-technical', label: 'Non Technical' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white bg-black">
      <nav className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <a href="#" className="group flex items-center justify-center lg:justify-start">
          <span className="font-ethnocentric text-xl font-black uppercase tracking-tighter sm:text-2xl">Atraic</span>
        </a>

        <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8 lg:w-auto lg:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[10px] uppercase tracking-[0.16em] transition-colors hover:text-[#A78BFA] sm:text-[11px]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden font-mono text-[10px] uppercase tracking-widest text-gray-500 lg:block">Registry_v2.4</div>
      </nav>
    </header>
  );
}
