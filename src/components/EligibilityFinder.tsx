import { Bookmark, Check, RotateCcw, ArrowRight, AlertCircle } from 'lucide-react';
import { DEFENCE_PATHWAYS } from '../data/defenceData';
import { evaluateEligibility } from '../lib/eligibility';
import type { CareerLevel, DefencePathway, EligibilityCriteria } from '../types/defence';

interface EligibilityFinderProps {
  criteria: EligibilityCriteria;
  onChangeCriteria: (next: EligibilityCriteria) => void;
  savedIds: string[];
  compareIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenDetail: (pathway: DefencePathway) => void;
}

const STREAM_OPTIONS: Array<{ value: EligibilityCriteria['stream']; label: string }> = [
  { value: 'all', label: 'All Streams' },
  { value: 'PCM', label: 'PCM (Maths)' },
  { value: 'PCB', label: 'PCB (Bio)' },
  { value: 'Arts/Commerce', label: 'Arts / Commerce' },
];

const GENDER_OPTIONS: Array<{ value: EligibilityCriteria['gender']; label: string }> = [
  { value: 'all', label: 'Any' },
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
];

const LEVEL_OPTIONS: Array<{ value: 'all' | CareerLevel; label: string }> = [
  { value: 'all', label: 'All Levels' },
  { value: 'officer', label: 'Officer' },
  { value: 'other_ranks', label: 'Other Ranks' },
  { value: 'medical', label: 'Medical' },
];

const DEFAULT_CRITERIA: EligibilityCriteria = {
  stream: 'PCM',
  age: 18,
  gender: 'all',
  level: 'all',
  hasJee: 'yes',
};

export function EligibilityFinder({
  criteria,
  onChangeCriteria,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onOpenDetail,
}: EligibilityFinderProps) {
  const evaluated = DEFENCE_PATHWAYS.map((pathway) => ({
    pathway,
    result: evaluateEligibility(pathway, criteria),
  }));

  const eligibleList = evaluated.filter((item) => item.result.eligible);
  const ineligibleList = evaluated.filter((item) => !item.result.eligible);

  return (
    <section id="eligibility" className="border-b border-[#E2DDD3] bg-[#F8F6F1]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="max-w-2xl border-b border-[#E2DDD3] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            02. Interactive Eligibility Finder
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
            Find which entries match your profile
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            Adjust your Class 12 stream, current age, and exam status to see every qualifying
            route right now. Exact birth-date cut-offs vary slightly by notification cycle.
          </p>
        </div>

        {/* 2-Zone Interactive Stage */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Zone: Parameter Controls */}
          <div className="lg:col-span-4">
            <div className="rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between border-b border-[#EFECE4] pb-4">
                <h3 className="font-display text-lg font-medium text-[#1C1917]">
                  Your Details
                </h3>
                <button
                  type="button"
                  onClick={() => onChangeCriteria(DEFAULT_CRITERIA)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors duration-150 hover:text-[#1C1917] whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <div className="mt-6 space-y-6">
                {/* Stream Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917]">
                    Class 12 Stream
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-md bg-[#EFECE4] p-1">
                    {STREAM_OPTIONS.map((opt) => {
                      const active = criteria.stream === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onChangeCriteria({ ...criteria, stream: opt.value })}
                          className={`min-h-[38px] rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                            active
                              ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Age Slider */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="eligibility-age-slider"
                      className="text-xs font-semibold text-[#1C1917]"
                    >
                      Your Age (years)
                    </label>
                    <span className="font-mono text-sm font-medium text-[#1B3B2B] tabular-nums">
                      {criteria.age.toFixed(1)} yrs
                    </span>
                  </div>
                  <input
                    id="eligibility-age-slider"
                    type="range"
                    min={16}
                    max={24}
                    step={0.5}
                    value={criteria.age}
                    onChange={(e) =>
                      onChangeCriteria({ ...criteria, age: parseFloat(e.target.value) })
                    }
                    className="editorial-range mt-3"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[11px] text-[#78716C] tabular-nums">
                    <span>16.0</span>
                    <span>18.0</span>
                    <span>20.0</span>
                    <span>22.0</span>
                    <span>24.0</span>
                  </div>
                </div>

                {/* Gender Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917]">
                    Gender
                  </label>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-md bg-[#EFECE4] p-1">
                    {GENDER_OPTIONS.map((opt) => {
                      const active = criteria.gender === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onChangeCriteria({ ...criteria, gender: opt.value })}
                          className={`min-h-[38px] rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                            active
                              ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Career Level Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917]">
                    Career Track
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-md bg-[#EFECE4] p-1">
                    {LEVEL_OPTIONS.map((opt) => {
                      const active = criteria.level === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onChangeCriteria({ ...criteria, level: opt.value })}
                          className={`min-h-[38px] rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                            active
                              ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* JEE Main Toggle */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917]">
                    Appearing / Appeared in JEE Main?
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-md bg-[#EFECE4] p-1">
                    <button
                      type="button"
                      onClick={() => onChangeCriteria({ ...criteria, hasJee: 'yes' })}
                      className={`min-h-[38px] rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                        criteria.hasJee === 'yes'
                          ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      Yes / Planning
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeCriteria({ ...criteria, hasJee: 'no' })}
                      className={`min-h-[38px] rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                        criteria.hasJee === 'no'
                          ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      No
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[#78716C]">
                    Required only for Army TES and Navy 10+2 B.Tech entries.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Zone: Live Results Stage */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E2DDD3] pb-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-medium text-[#1B3B2B] tabular-nums">
                  {eligibleList.length}
                </span>
                <span className="text-sm font-medium text-[#1C1917]">
                  {eligibleList.length === 1 ? 'matching pathway found' : 'matching pathways found'}
                </span>
                <span className="text-xs text-[#78716C]">
                  out of {DEFENCE_PATHWAYS.length} post-12th routes
                </span>
              </div>
              <span className="text-xs text-[#57534E]">
                {criteria.stream === 'all' ? 'All streams' : criteria.stream}
                <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                <span className="font-mono tabular-nums">{criteria.age.toFixed(1)} yrs</span>
                {criteria.gender !== 'all' && (
                  <>
                    <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                    {criteria.gender}
                  </>
                )}
              </span>
            </div>

            {eligibleList.length === 0 ? (
              <div className="mt-6 rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-8 text-center">
                <AlertCircle className="mx-auto h-7 w-7 text-[#8C6239]" strokeWidth={1.5} />
                <h3 className="mt-3 font-display text-xl font-medium text-[#1C1917]">
                  No direct Class 12 entries match this exact age and filter
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
                  If you are above 22 years, consider graduate entries such as CDS, AFCAT,
                  CAPF (Assistant Commandant), or NCC Special Entry listed below.
                </p>
                <button
                  type="button"
                  onClick={() => onChangeCriteria(DEFAULT_CRITERIA)}
                  className="mt-5 rounded-md bg-[#1B3B2B] px-4 py-2 text-sm font-medium text-[#F8F6F1] hover:bg-[#142D20]"
                >
                  Reset Profile Filters
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[#E2DDD3]">
                {eligibleList.map(({ pathway, result }) => {
                  const isSaved = savedIds.includes(pathway.id);
                  const isCompared = compareIds.includes(pathway.id);
                  return (
                    <li
                      key={pathway.id}
                      className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-start"
                    >
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#78716C]">
                          <span className="font-semibold text-[#1B3B2B] inline-flex items-center gap-1">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            Eligible
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pathway.branchLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{pathway.levelLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {pathway.minAge}–{pathway.maxAge} yrs
                          </span>
                        </div>

                        <h4 className="mt-1.5 font-display text-lg font-medium text-[#1C1917]">
                          <button
                            type="button"
                            onClick={() => onOpenDetail(pathway)}
                            className="text-left transition-colors duration-150 hover:text-[#1B3B2B] focus-visible:outline-none focus-visible:underline"
                          >
                            {pathway.title}
                          </button>
                        </h4>

                        <p className="mt-1 text-xs text-[#57534E]">
                          {pathway.streamLabel}
                          <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                          {pathway.conductingBody}
                          <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                          {pathway.cycleSummary}
                        </p>

                        {result.conditionalNote && (
                          <p className="mt-1.5 text-xs text-[#8C6239]">
                            Note: {result.conditionalNote}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2 sm:pt-1">
                        <button
                          type="button"
                          onClick={() => onToggleCompare(pathway.id)}
                          className={`min-h-[36px] rounded border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                            isCompared
                              ? 'border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F1]'
                              : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#1C1917] hover:border-[#1C1917]'
                          }`}
                        >
                          {isCompared ? 'Comparing' : 'Compare'}
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleSave(pathway.id)}
                          aria-label={isSaved ? `Remove ${pathway.title} from shortlist` : `Save ${pathway.title}`}
                          aria-pressed={isSaved}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded border transition-colors duration-150 ${
                            isSaved
                              ? 'border-[#1B3B2B] bg-[#EFECE4] text-[#1B3B2B]'
                              : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                          }`}
                        >
                          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenDetail(pathway)}
                          aria-label={`View details for ${pathway.title}`}
                          className="inline-flex h-9 items-center gap-1 rounded px-2.5 text-xs font-medium text-[#1B3B2B] hover:bg-[#EFECE4] whitespace-nowrap"
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Quiet disclosure of non-matching routes with exact reasons */}
            {ineligibleList.length > 0 && (
              <details className="mt-6 border-t border-[#E2DDD3] pt-4">
                <summary className="cursor-pointer select-none text-xs font-medium text-[#57534E] hover:text-[#1C1917]">
                  Show {ineligibleList.length} other routes that do not match your current filters
                </summary>
                <ul className="mt-4 divide-y divide-[#EFECE4] rounded-md border border-[#E2DDD3] bg-[#FFFFFF] px-5">
                  {ineligibleList.map(({ pathway, result }) => (
                    <li
                      key={pathway.id}
                      className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenDetail(pathway)}
                          className="text-left text-sm font-medium text-[#57534E] hover:text-[#1C1917] hover:underline"
                        >
                          {pathway.title}
                        </button>
                        <p className="text-xs text-[#78716C]">
                          {result.reasons.join(' · ')}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#78716C] tabular-nums whitespace-nowrap">
                        {pathway.minAge}–{pathway.maxAge} yrs
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
