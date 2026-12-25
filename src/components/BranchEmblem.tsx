import type { ServiceBranchId } from '../types/defence';

interface BranchEmblemProps {
  branch: ServiceBranchId;
  className?: string;
}

export function BranchEmblem({ branch, className = 'h-10 w-10' }: BranchEmblemProps) {
  if (branch === 'coastguard') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="21" stroke="#3A5A6B" strokeWidth="1.25" />
        <circle cx="24" cy="24" r="14" stroke="#3A5A6B" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M24 10V34" stroke="#3A5A6B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 16H30" stroke="#3A5A6B" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M14 27C14 32.5 18.5 36 24 36C29.5 36 34 32.5 34 27"
          stroke="#3A5A6B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="10" r="2" fill="#8C6239" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="#6E3232" strokeWidth="1.25" />
      <path d="M24 12V36" stroke="#6E3232" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 24H36" stroke="#6E3232" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="24" r="15" stroke="#8C6239" strokeWidth="0.9" strokeOpacity="0.6" />
    </svg>
  );
}
