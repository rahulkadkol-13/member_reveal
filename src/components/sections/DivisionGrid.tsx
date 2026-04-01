import { members, type Member, type Division } from '../../data/members';
import { MemberCard } from '../ui/MemberCard';
import { SectionHeader } from '../ui/SectionHeader';

interface DivisionGridProps {
  id: string;
  label: string;
  division: Division;
  searchQuery: string;
  columns?: string;
  cardSize?: 'lg' | 'sm';
}

export function DivisionGrid({
  id,
  label,
  division,
  searchQuery,
  columns = 'lg:grid-cols-5',
  cardSize = 'sm',
}: DivisionGridProps) {
  const divMembers = members.filter((m) => m.division === division);

  const matches = (m: Member) => {
    if (!searchQuery) {
      return true;
    }

    const q = searchQuery.toLowerCase();
    return [m.name, m.role, m.department].some((f) => f.toLowerCase().includes(q));
  };

  return (
    <section id={id} className="mb-16 scroll-mt-48 sm:mb-20 lg:mb-32 lg:scroll-mt-32">
      <SectionHeader label={label} />
      <div className={`grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:gap-12 ${columns}`}>
        {divMembers.map((m) => {
          const isMatch = matches(m);

          return (
            <div
              key={m.id}
              data-member-id={m.id}
              data-member-match={isMatch ? 'true' : 'false'}
              className="scroll-mt-40"
              style={{
                opacity: isMatch ? 1 : 0.2,
                pointerEvents: isMatch ? 'auto' : 'none',
                transition: 'opacity 0.3s',
              }}
            >
              <MemberCard
                name={m.name}
                initials={m.initials}
                role={m.role}
                department={m.department}
                year={m.year}
                size={cardSize}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
