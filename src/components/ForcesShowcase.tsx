import { ArrowUpRight } from 'lucide-react';
import { DEFENCE_BRANCHES } from '../data/defenceData';
import type { ServiceBranchId } from '../types/defence';
import { EditorialImage } from './EditorialImage';
import { BranchEmblem } from './BranchEmblem';

interface ForcesShowcaseProps {
  onSelectBranch: (branchId: ServiceBranchId) => void;
}

export function ForcesShowcase({ onSelectBranch }: ForcesShowcaseProps) {
  const primaryBranches = DEFENCE_BRANCHES.slice(0, 3);
  const secondaryBranches = DEFENCE_BRANCHES.slice(3);

  return (
    <section id="services" className="border-b border-[#E2DDD3] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              01. Overview of Services
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
              Five uniformed services open after Class 12
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">
            Select any branch below to filter the complete directory of officer, technical,
            and medical entries.
          </p>
        </div>

        {/* Tier 1: Primary 3 Armed Forces with documentary photography */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {primaryBranches.map((branch) => (
            <article
              key={branch.id}
              className="group flex flex-col justify-between border-b border-[#E2DDD3] pb-6 md:border-b-0 md:pb-0"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  className="block w-full overflow-hidden rounded-md border border-[#E2DDD3] bg-[#EFECE4] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] focus-visible:ring-offset-2"
                >
                  <EditorialImage
                    src={branch.imageUrl}
                    alt={branch.imageAlt}
                    fallbackTitle={branch.name}
                    fallbackAccent={branch.accentHex}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#78716C]">
                  <span>{branch.pathwayCountLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{branch.domain.split('&')[0].trim()}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-medium text-[#1C1917]">
                  <button
                    type="button"
                    onClick={() => onSelectBranch(branch.id)}
                    className="text-left transition-colors duration-150 hover:text-[#1B3B2B] focus-visible:outline-none focus-visible:underline"
                  >
                    {branch.name}
                  </button>
                </h3>

                <p className="mt-1 font-display text-sm italic text-[#8C6239]">
                  “{branch.motto}”
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {branch.overview}
                </p>
              </div>

              <div className="mt-5 border-t border-[#EFECE4] pt-4">
                <p className="text-xs text-[#78716C]">
                  Key academies: <span className="text-[#1C1917]">{branch.primaryAcademy}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] transition-colors duration-150 hover:text-[#142D20] whitespace-nowrap focus-visible:outline-none focus-visible:underline"
                >
                  View {branch.shortName} entries
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Secondary Services — clean typographic archival entries with geometric SVG emblems */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E2DDD3] pt-10 md:grid-cols-2">
          {secondaryBranches.map((branch) => (
            <article
              key={branch.id}
              className="group flex flex-col justify-between gap-5 rounded-md border border-[#E2DDD3] bg-[#F8F6F1] p-6 sm:flex-row sm:items-start"
            >
              <div className="shrink-0">
                <BranchEmblem branch={branch.id} className="h-12 w-12" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-[#78716C]">
                  <span>{branch.pathwayCountLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{branch.headquarters}</span>
                </div>

                <h3 className="mt-1.5 font-display text-xl font-medium text-[#1C1917]">
                  <button
                    type="button"
                    onClick={() => onSelectBranch(branch.id)}
                    className="text-left transition-colors duration-150 hover:text-[#1B3B2B] focus-visible:outline-none focus-visible:underline"
                  >
                    {branch.name}
                  </button>
                </h3>

                <p className="mt-1 font-display text-xs italic text-[#8C6239]">
                  “{branch.motto}” ({branch.mottoMeaning})
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {branch.overview}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] hover:text-[#142D20] whitespace-nowrap focus-visible:outline-none focus-visible:underline"
                >
                  Explore {branch.shortName} routes
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
