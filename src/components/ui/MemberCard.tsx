import { motion } from 'framer-motion';

interface MemberCardProps {
  name: string;
  initials: string;
  role: string;
  department: string;
  year: string;
  size?: 'lg' | 'sm';
}

export function MemberCard({ name, initials, role, department, year, size = 'sm' }: MemberCardProps) {
  const isLg = size === 'lg';
  const cardPadding = isLg ? 'p-6 sm:p-8 md:p-10' : 'p-5 sm:p-6 md:p-8';
  const avatarSize = isLg ? 'h-16 w-16 text-2xl sm:h-20 sm:w-20 sm:text-3xl md:h-24 md:w-24 md:text-4xl' : 'h-14 w-14 text-xl sm:h-16 sm:w-16 sm:text-2xl';
  const nameSize = isLg ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg';
  const roleSize = isLg ? 'text-[0.55rem] sm:text-[0.625rem]' : 'text-[0.5rem] sm:text-[0.5625rem]';

  return (
    <motion.div
      className={`relative z-[1] flex cursor-default flex-col items-center gap-5 border border-[#A78BFA] bg-[#111111] text-center sm:gap-6 ${cardPadding}`}
      whileHover={{
        scale: 1.05,
        borderColor: '#ffffff',
        boxShadow: '0 0 40px rgba(167,139,250,0.5)',
        zIndex: 10,
      }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className={`flex items-center justify-center border border-[#A78BFA] bg-black font-display font-black text-[#A78BFA] ${avatarSize}`}
      >
        {initials}
      </div>

      <div className="space-y-1">
        <h3 className={`font-display font-black uppercase leading-tight text-white ${nameSize}`}>
          {name}
        </h3>
        <p className={`font-mono font-bold uppercase tracking-[0.18em] text-[#A78BFA] sm:tracking-[0.2em] ${roleSize}`}>
          {role}
        </p>
      </div>

      <div className="mt-auto flex w-full items-center justify-between border-t border-white/10 pt-4 font-mono text-[0.5rem] uppercase text-gray-600 sm:text-[0.5625rem]">
        <span>{department}</span>
        <span>{year}</span>
      </div>
    </motion.div>
  );
}
