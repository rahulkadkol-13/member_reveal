export function Footer() {
  return (
    <footer className="border-t border-white bg-black px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-12 md:flex-row">
        <div>
          <span className="font-ethnocentric text-2xl font-black uppercase tracking-tighter sm:text-3xl">Atraic</span>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-3 border-t border-white/10 pt-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-8 lg:mt-20">
        <span className="font-mono text-[9px] uppercase text-gray-600">ATRAIC Systems / Unauthorized access prohibited</span>
        <span className="font-mono text-[9px] uppercase text-[#A78BFA]">© 2026</span>
      </div>
    </footer>
  );
}
