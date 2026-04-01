interface SectionHeaderProps {
  label: string;
}

export function SectionHeader({ label }: SectionHeaderProps) {
  return (
    <div className="mb-16 flex items-center gap-4">
      <div className="h-px flex-1 bg-white/20" />
      <h2 className="font-display text-4xl font-black uppercase tracking-tighter">{label}</h2>
      <div className="h-px flex-1 bg-white/20" />
    </div>
  );
}
