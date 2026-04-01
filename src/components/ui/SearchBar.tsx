import { Icon } from '@iconify/react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <section className="sticky top-20 z-40 border-b border-white bg-black py-12">
      <div className="mx-auto max-w-3xl px-6">
        <div className="relative flex items-center">
          <Icon icon="lucide:search" className="absolute left-6 text-xl text-gray-500" />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search members by name"
            className="w-full border border-white bg-black py-5 pl-16 pr-6 font-mono text-sm uppercase tracking-wider text-white placeholder-gray-600 transition-colors focus:border-[#A78BFA] focus:outline-none"
          />
        </div>
      </div>
    </section>
  );
}
