import { Icon } from '@iconify/react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <section className="sticky top-[104px] z-40 border-b border-white bg-black py-6 sm:top-[112px] sm:py-8 lg:top-20 lg:py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="relative flex items-center">
          <Icon icon="lucide:search" className="absolute left-4 text-lg text-gray-500 sm:left-6 sm:text-xl" />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search members by name"
            className="w-full border border-white bg-black py-4 pl-12 pr-4 font-mono text-xs uppercase tracking-[0.18em] text-white placeholder-gray-600 transition-colors focus:border-[#A78BFA] focus:outline-none sm:py-5 sm:pl-16 sm:pr-6 sm:text-sm sm:tracking-wider"
          />
        </div>
      </div>
    </section>
  );
}
