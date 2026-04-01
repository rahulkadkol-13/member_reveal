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

  return (
    <motion.div
      className="relative z-[1] flex cursor-default flex-col items-center gap-6 border border-[#A78BFA] bg-[#111111] text-center"
      style={{ padding: isLg ? '2.5rem' : '2rem' }}
      whileHover={{
        scale: 1.05,
        borderColor: '#ffffff',
        boxShadow: '0 0 40px rgba(167,139,250,0.5)',
        zIndex: 10,
      }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className="flex items-center justify-center border border-[#A78BFA] bg-black font-display font-black text-[#A78BFA]"
        style={{
          width: isLg ? '6rem' : '4rem',
          height: isLg ? '6rem' : '4rem',
          fontSize: isLg ? '2.25rem' : '1.5rem',
        }}
      >
        {initials}
      </div>

      <div className="space-y-1">
        <h3
          className="font-display font-black uppercase leading-tight text-white"
          style={{ fontSize: isLg ? '1.5rem' : '1.125rem' }}
        >
          {name}
        </h3>
        <p
          className="font-mono font-bold uppercase tracking-[0.2em] text-[#A78BFA]"
          style={{ fontSize: isLg ? '0.625rem' : '0.5625rem' }}
        >
          {role}
        </p>
      </div>

      <div
        className="mt-auto flex w-full items-center justify-between border-t border-white/10 pt-4 font-mono uppercase text-gray-600"
        style={{ fontSize: '0.5rem' }}
      >
        <span>{department}</span>
        <span>{year}</span>
      </div>
    </motion.div>
  );
}
