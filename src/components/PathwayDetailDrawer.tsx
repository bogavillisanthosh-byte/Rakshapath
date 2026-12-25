import { useEffect } from 'react';
import { Bookmark, ExternalLink, X } from 'lucide-react';
import type { DefencePathway } from '../types/defence';

interface PathwayDetailDrawerProps {
  pathway: DefencePathway | null;
  onClose: () => void;
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
}

export function PathwayDetailDrawer({
  pathway,
  onClose,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
}: PathwayDetailDrawerProps) {
  useEffect(() => {
    if (!pathway) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [pathway, onClose]);

  if (!pathway) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pathway-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close details panel"
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/40 backdrop-blur-[1px]"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#E2DDD3] bg-[#F8F6F1] shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2DDD3] bg-[#F8F6F1]/95 px-6 py-4 backdrop-blur-sm">
          <div className="text-xs text-[#78716C]">
            <span className="font-mono tabular-nums">{pathway.code}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
            <span>{pathway.branchLabel}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
            <span>{pathway.levelLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2DDD3] bg-[#FFFFFF] text-[#1C1917] hover:bg-[#EFECE4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 px-6 py-7 sm:px-8">
          <h2
            id="pathway-drawer-title"
            className="text-balance font-display text-3xl font-medium leading-tight text-[#1C1917]"
          >
            {pathway.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
            {pathway.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(pathway.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                isSaved
                  ? 'bg-[#1B3B2B] text-[#F8F6F1]'
                  : 'border border-[#D6CEBE] bg-[#FFFFFF] text-[#1C1917] hover:border-[#1B3B2B]'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved to Shortlist' : 'Save Pathway'}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(pathway.id)}
              className={`min-h-[40px] rounded-md border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                isCompared
                  ? 'border-[#1B3B2B] bg-[#EFECE4] text-[#1B3B2B]'
                  : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#1C1917] hover:border-[#1C1917]'
              }`}
            >
              {isCompared ? 'Added to Compare' : 'Compare Side by Side'}
            </button>

            <a
              href={pathway.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 px-2 text-sm font-medium text-[#1B3B2B] hover:underline"
            >
              {pathway.officialPortal}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Accession-style Key Specifications Grid */}
          <div className="mt-8 border-t border-[#E2DDD3] pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-[#78716C]">
              Eligibility &amp; Service Specifications
            </h3>
            <dl className="mt-4 divide-y divide-[#E2DDD3] rounded-md border border-[#E2DDD3] bg-[#FFFFFF]">
              {[
                { label: 'Age Window', value: `${pathway.minAge} to ${pathway.maxAge} years` },
                { label: 'Academic Stream', value: pathway.streamLabel },
                { label: 'Minimum Marks', value: pathway.minPercentage },
                { label: 'Gender Eligibility', value: pathway.gender },
                { label: 'Conducting Authority', value: pathway.conductingBody },
                { label: 'Commission / Tenure', value: pathway.commission },
                { label: 'Training Academy', value: pathway.academy },
                { label: 'Training Duration', value: pathway.trainingDuration },
                { label: 'Entry Rank', value: pathway.entryRank },
                { label: 'Pay & Allowances', value: pathway.paySummary },
              ].map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium text-[#78716C] sm:col-span-4">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#1C1917] sm:col-span-8">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Selection Process */}
          <div className="mt-8">
            <h3 className="font-display text-xl font-medium text-[#1C1917]">
              Selection stages
            </h3>
            <ol className="mt-4 space-y-3">
              {pathway.selectionStages.map((stage, idx) => (
                <li
                  key={stage}
                  className="flex items-start gap-3 border-b border-[#E2DDD3] pb-3 text-sm text-[#1C1917]"
                >
                  <span className="font-mono text-xs font-medium text-[#8C6239] tabular-nums pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{stage}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Career Progression */}
          <div className="mt-8">
            <h3 className="font-display text-xl font-medium text-[#1C1917]">
              Career progression
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#57534E]">
              {pathway.careerProgression.map((step) => (
                <li key={step} className="flex items-baseline gap-2.5">
                  <span aria-hidden="true" className="text-[#8C6239]">—</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Preparation Focus */}
          <div className="mt-8 rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-5">
            <h3 className="font-display text-lg font-medium text-[#1C1917]">
              Where to focus your preparation
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#57534E]">
              {pathway.preparationFocus.map((tip) => (
                <li key={tip} className="flex items-baseline gap-2.5">
                  <span aria-hidden="true" className="text-[#1B3B2B]">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Highlights */}
          <div className="mt-6 pb-8">
            <h3 className="text-xs font-semibold tracking-wide text-[#78716C]">
              Key Notes
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#57534E]">
              {pathway.keyHighlights.map((hl) => (
                <li key={hl} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="text-[#8C6239]">·</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
