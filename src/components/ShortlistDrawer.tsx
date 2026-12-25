import { useEffect } from 'react';
import { ArrowRight, Trash2, X } from 'lucide-react';
import type { DefencePathway } from '../types/defence';

interface ShortlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pathways: DefencePathway[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onOpenDetail: (pathway: DefencePathway) => void;
  onOpenCompareAll: () => void;
}

export function ShortlistDrawer({
  isOpen,
  onClose,
  pathways,
  onRemove,
  onClearAll,
  onOpenDetail,
  onOpenCompareAll,
}: ShortlistDrawerProps) {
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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-title"
    >
      <button
        type="button"
        aria-label="Close shortlist"
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/40 backdrop-blur-[1px]"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E2DDD3] bg-[#F8F6F1] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E2DDD3] px-6 py-4">
          <div>
            <p className="text-xs text-[#78716C]">Saved in this browser</p>
            <h2 id="shortlist-title" className="font-display text-xl font-medium text-[#1C1917]">
              Your Shortlist ({pathways.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2DDD3] bg-[#FFFFFF] text-[#1C1917] hover:bg-[#EFECE4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {pathways.length === 0 ? (
            <div className="rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-8 text-center">
              <p className="font-display text-lg font-medium text-[#1C1917]">
                No saved pathways yet
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Bookmark any entry route from the Eligibility Finder or Directory to keep
                a quick study shortlist here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2DDD3]">
              {pathways.map((p) => (
                <li key={p.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="flex-1">
                    <p className="text-xs text-[#78716C]">
                      {p.branchLabel}
                      <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                      <span className="font-mono tabular-nums">
                        {p.minAge}–{p.maxAge} yrs
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDetail(p);
                      }}
                      className="mt-1 text-left font-display text-lg font-medium text-[#1C1917] hover:text-[#1B3B2B] hover:underline"
                    >
                      {p.title}
                    </button>
                    <p className="mt-1 text-xs text-[#57534E]">
                      {p.streamLabel} · {p.cycleSummary}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDetail(p);
                      }}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline"
                    >
                      Open full details
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(p.id)}
                    aria-label={`Remove ${p.title}`}
                    className="mt-1 rounded p-1.5 text-[#78716C] hover:bg-[#EFECE4] hover:text-[#1C1917]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {pathways.length > 0 && (
          <div className="flex items-center justify-between gap-3 border-t border-[#E2DDD3] bg-[#FFFFFF] px-6 py-4">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
            >
              Clear all
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCompareAll();
              }}
              className="min-h-[40px] rounded-md bg-[#1B3B2B] px-4 py-2 text-sm font-medium text-[#F8F6F1] hover:bg-[#142D20]"
            >
              Compare saved ({Math.min(pathways.length, 3)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
