import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Search, X } from 'lucide-react';
import { DEFENCE_BRANCHES, DEFENCE_PATHWAYS } from '../data/defenceData';
import type { CareerLevel, DefencePathway, ServiceBranchId } from '../types/defence';

interface PathwaysDirectoryProps {
  selectedBranch: 'all' | ServiceBranchId;
  onSelectBranch: (branch: 'all' | ServiceBranchId) => void;
  savedIds: string[];
  compareIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenDetail: (pathway: DefencePathway) => void;
  onOpenShortlist: () => void;
}

type SortKey = 'age' | 'cycle' | 'title';

export function PathwaysDirectory({
  selectedBranch,
  onSelectBranch,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onOpenDetail,
  onOpenShortlist,
}: PathwaysDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | CareerLevel>('all');
  const [sortKey, setSortKey] = useState<SortKey>('age');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DEFENCE_PATHWAYS.filter((item) => {
      if (selectedBranch !== 'all' && item.branch !== selectedBranch) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.shortTitle.toLowerCase().includes(q) ||
        item.branchLabel.toLowerCase().includes(q) ||
        item.streamLabel.toLowerCase().includes(q) ||
        item.conductingBody.toLowerCase().includes(q) ||
        item.academy.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortKey === 'age') return a.minAge - b.minAge || a.title.localeCompare(b.title);
      if (sortKey === 'cycle') return b.cyclePerYear - a.cyclePerYear || a.minAge - b.minAge;
      return a.title.localeCompare(b.title);
    });
  }, [selectedBranch, levelFilter, searchQuery, sortKey]);

  const hasFilters =
    selectedBranch !== 'all' || levelFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <section id="pathways" className="border-b border-[#E2DDD3] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DDD3] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              03. Complete Entry Directory
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
              All post-12th defence pathways
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenShortlist}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md border border-[#D6CEBE] bg-[#F8F6F1] px-4 py-2 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:border-[#1B3B2B] whitespace-nowrap shrink-0 md:self-auto"
          >
            <Bookmark className="h-4 w-4 text-[#1B3B2B]" />
            Saved Shortlist
            <span className="font-mono text-xs text-[#57534E] tabular-nums">
              ({savedIds.length})
            </span>
          </button>
        </div>

        {/* Workspace Toolbar: Branch Tabs + Search + Level + Sort */}
        <div className="mt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#E2DDD3] pb-3">
            <button
              type="button"
              onClick={() => onSelectBranch('all')}
              className={`relative pb-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                selectedBranch === 'all'
                  ? 'text-[#1B3B2B]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              All Branches
              {selectedBranch === 'all' && (
                <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#1B3B2B]" />
              )}
            </button>
            {DEFENCE_BRANCHES.map((branch) => {
              const active = selectedBranch === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  className={`relative pb-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active ? 'text-[#1B3B2B]' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {branch.shortName}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#1B3B2B]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exam, academy, stream, or body..."
                aria-label="Search defence pathways"
                className="min-h-[42px] w-full rounded-md border border-[#D6CEBE] bg-[#F8F6F1] py-2 pr-9 pl-9 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#78716C] hover:text-[#1C1917]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-md bg-[#EFECE4] p-1">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'officer', label: 'Officer' },
                    { id: 'other_ranks', label: 'Other Ranks' },
                    { id: 'medical', label: 'Medical' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLevelFilter(opt.id)}
                    className={`min-h-[34px] rounded px-3 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                      levelFilter === opt.id
                        ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-2 text-xs text-[#57534E]">
                <span>Sort</span>
                <select
                  value={sortKey}
                  onChange={(e) => setSortKey(e.target.value as SortKey)}
                  aria-label="Sort pathways"
                  className="min-h-[38px] rounded-md border border-[#D6CEBE] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1C1917] focus:border-[#1B3B2B] focus:outline-none"
                >
                  <option value="age">Minimum Age</option>
                  <option value="cycle">Annual Frequency</option>
                  <option value="title">Alphabetical</option>
                </select>
              </label>

              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectBranch('all');
                    setLevelFilter('all');
                    setSearchQuery('');
                  }}
                  className="text-xs font-medium text-[#1B3B2B] underline-offset-4 hover:underline whitespace-nowrap"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Directory Results */}
        <p className="mt-6 text-xs text-[#78716C]">
          Showing <span className="font-mono font-medium text-[#1C1917] tabular-nums">{filtered.length}</span>{' '}
          of <span className="font-mono tabular-nums">{DEFENCE_PATHWAYS.length}</span> entries
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-md border border-[#E2DDD3] bg-[#F8F6F1] p-10 text-center">
            <h3 className="font-display text-xl font-medium text-[#1C1917]">
              No pathways match your search
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">
              Try clearing your branch filter or searching for a broader keyword such as NDA,
              PCM, Navy, or Nursing.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectBranch('all');
                setLevelFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-md bg-[#1B3B2B] px-4 py-2 text-sm font-medium text-[#F8F6F1] hover:bg-[#142D20]"
            >
              Show All 14 Pathways
            </button>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1C1917] text-xs font-medium text-[#57534E]">
                  <th className="py-3 pr-4">Entry Pathway</th>
                  <th className="py-3 pr-4">Stream &amp; Academics</th>
                  <th className="py-3 pr-4">Age Window</th>
                  <th className="py-3 pr-4">Tenure / Commission</th>
                  <th className="py-3 pr-4">Cycle</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3]">
                {filtered.map((pathway) => {
                  const isSaved = savedIds.includes(pathway.id);
                  const isCompared = compareIds.includes(pathway.id);
                  return (
                    <tr
                      key={pathway.id}
                      className="group transition-colors duration-150 hover:bg-[#F8F6F1]"
                    >
                      <td className="py-5 pr-4 align-top">
                        <div className="flex items-center gap-2 text-xs text-[#78716C]">
                          <span className="font-mono tabular-nums">{pathway.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{pathway.branchLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{pathway.gender}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenDetail(pathway)}
                          className="mt-1 text-left font-display text-lg font-medium text-[#1C1917] transition-colors duration-150 hover:text-[#1B3B2B] focus-visible:outline-none focus-visible:underline"
                        >
                          {pathway.title}
                        </button>
                        <p className="mt-1 text-xs text-[#57534E]">{pathway.entryRank}</p>
                      </td>

                      <td className="py-5 pr-4 align-top">
                        <p className="text-sm font-medium text-[#1C1917]">
                          {pathway.streamLabel}
                        </p>
                        <p className="mt-1 max-w-[24ch] text-xs text-[#78716C]">
                          {pathway.minPercentage}
                        </p>
                      </td>

                      <td className="py-5 pr-4 align-top font-mono text-sm text-[#1C1917] tabular-nums whitespace-nowrap">
                        {pathway.minAge}–{pathway.maxAge} yrs
                      </td>

                      <td className="py-5 pr-4 align-top">
                        <p className="text-xs font-medium text-[#1C1917]">
                          {pathway.commission}
                        </p>
                        <p className="mt-1 text-xs text-[#78716C]">
                          {pathway.conductingBody}
                        </p>
                      </td>

                      <td className="py-5 pr-4 align-top font-mono text-xs text-[#57534E] tabular-nums whitespace-nowrap">
                        {pathway.cyclePerYear}× / year
                      </td>

                      <td className="py-5 text-right align-top">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onToggleCompare(pathway.id)}
                            className={`min-h-[34px] rounded border px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                              isCompared
                                ? 'border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F1]'
                                : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#1C1917] hover:border-[#1C1917]'
                            }`}
                          >
                            {isCompared ? 'Added' : 'Compare'}
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleSave(pathway.id)}
                            aria-label={isSaved ? `Unsave ${pathway.title}` : `Save ${pathway.title}`}
                            aria-pressed={isSaved}
                            className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded border transition-colors duration-150 ${
                              isSaved
                                ? 'border-[#1B3B2B] bg-[#EFECE4] text-[#1B3B2B]'
                                : 'border-[#D6CEBE] bg-[#FFFFFF] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenDetail(pathway)}
                            aria-label={`Open full details for ${pathway.title}`}
                            className="inline-flex h-[34px] items-center gap-1 rounded px-2 text-xs font-medium text-[#1B3B2B] hover:bg-[#EFECE4] whitespace-nowrap"
                          >
                            View
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
