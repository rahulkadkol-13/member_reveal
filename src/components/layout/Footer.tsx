export function Footer() {
  return (
    <footer className="border-t border-white bg-black px-6 py-20 lg:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-12 md:flex-row">
        <div>
          <span className="font-ethnocentric text-3xl font-black uppercase tracking-tighter">Atraic</span>
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1440px] items-center justify-between border-t border-white/10 pt-8">
        <span className="font-mono text-[9px] uppercase text-gray-600">ATRAIC Systems / Unauthorized access prohibited</span>
        <span className="font-mono text-[9px] uppercase text-[#A78BFA]">© 2026</span>
      </div>
    </footer>
  );
}
