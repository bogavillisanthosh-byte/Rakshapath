import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { DefencePathway } from '../types/defence';

interface CompareModalProps {
  pathways: DefencePathway[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
  onOpenDetail: (pathway: DefencePathway) => void;
}

export function CompareModal({
  pathways,
  isOpen,
  onClose,
  onRemove,
  onOpenDetail,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen || pathways.length === 0) return null;

  const rows: Array<{ label: string; render: (p: DefencePathway) => string }> = [
    { label: 'Service Branch', render: (p) => p.branchLabel },
    { label: 'Career Level', render: (p) => p.levelLabel },
    { label: 'Age Window', render: (p) => `${p.minAge}–${p.maxAge} years` },
    { label: 'Required Stream', render: (p) => p.streamLabel },
    { label: 'Minimum Marks', render: (p) => p.minPercentage },
    { label: 'Gender', render: (p) => p.gender },
    { label: 'National Exam Gate', render: (p) => (p.requiresJee ? 'JEE Main required' : p.requiresNeet ? 'NEET UG required' : 'Own written exam / CBT') },
    { label: 'Tenure / Commission', render: (p) => p.commission },
    { label: 'Exam Frequency', render: (p) => p.cycleSummary },
    { label: 'Training Academy', render: (p) => p.academy },
    { label: 'Training Duration', render: (p) => p.trainingDuration },
    { label: 'Starting Rank', render: (p) => p.entryRank },
    { label: 'Pay & Allowances', render: (p) => p.paySummary },
    { label: 'Official Portal', render: (p) => p.officialPortal },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <button
        type="button"
        aria-label="Close comparison"
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/45 backdrop-blur-[1px]"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#FFFFFF] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E2DDD3] bg-[#F8F6F1] px-6 py-4">
          <div>
            <p className="text-xs text-[#78716C]">Side-by-Side Comparison</p>
            <h2 id="compare-modal-title" className="font-display text-2xl font-medium text-[#1C1917]">
              Comparing {pathways.length} entry routes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2DDD3] bg-[#FFFFFF] text-[#1C1917] hover:bg-[#EFECE4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead className="sticky top-0 bg-[#FFFFFF]">
              <tr className="border-b border-[#1C1917]">
                <th className="w-[180px] px-6 py-4 text-xs font-medium text-[#78716C]">
                  Attribute
                </th>
                {pathways.map((p) => (
                  <th key={p.id} className="px-5 py-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDetail(p);
                        }}
                        className="text-left font-display text-lg font-medium text-[#1C1917] hover:text-[#1B3B2B] hover:underline"
                      >
                        {p.shortTitle}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        aria-label={`Remove ${p.shortTitle} from comparison`}
                        className="rounded p-1 text-[#78716C] hover:bg-[#EFECE4] hover:text-[#1C1917]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4] text-sm">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="bg-[#F8F6F1]/60 px-6 py-3.5 text-xs font-medium text-[#57534E]">
                    {row.label}
                  </td>
                  {pathways.map((p) => (
                    <td
                      key={`${p.id}-${row.label}`}
                      className="px-5 py-3.5 align-top text-sm leading-relaxed text-[#1C1917]"
                    >
                      {row.render(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
