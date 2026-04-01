interface SectionHeaderProps {
  label: string;
}

export function SectionHeader({ label }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex items-center gap-3 sm:mb-12 sm:gap-4 lg:mb-16">
      <div className="h-px flex-1 bg-white/20" />
      <h2 className="text-center font-display text-2xl font-black uppercase tracking-tighter sm:text-3xl lg:text-4xl">{label}</h2>
      <div className="h-px flex-1 bg-white/20" />
    </div>
  );
}
