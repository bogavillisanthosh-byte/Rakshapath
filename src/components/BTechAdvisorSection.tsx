import { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { BTECH_GROUPS, POST_BTECH_ENTRIES, type PostBTechEntry } from '../data/careerGuidanceData';

interface BTechAdvisorSectionProps {
  onJumpToPathway: (pathwayId: string) => void;
}

const SERVICE_FILTERS: Array<'All' | PostBTechEntry['serviceFilter']> = [
  'All',
  'Army',
  'Navy',
  'Air Force',
  'Coast Guard',
  'DRDO / PSU',
];

export function BTechAdvisorSection({ onJumpToPathway }: BTechAdvisorSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(BTECH_GROUPS[0].id);
  const [postBTechFilter, setPostBTechFilter] = useState<'All' | PostBTechEntry['serviceFilter']>('All');
  const activeGroup = BTECH_GROUPS.find((g) => g.id === selectedId) ?? BTECH_GROUPS[0];
  const visiblePostBTech =
    postBTechFilter === 'All'
      ? POST_BTECH_ENTRIES
      : POST_BTECH_ENTRIES.filter((entry) => entry.serviceFilter === postBTechFilter);

  return (
    <section id="btech" className="border-b border-[#E2DDD3] bg-[#F8F6F1]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="max-w-2xl border-b border-[#E2DDD3] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            04. Engineering &amp; B.Tech Guidance
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
            Which B.Tech group is best for defence and jobs nowadays?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            Compare core engineering groups side by side across modern hiring demand,
            direct defence technical commissions, and retirement stability.
          </p>
        </div>

        {/* Direct Answer Summary Strip */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-6">
            <p className="text-xs font-medium text-[#8C6239]">
              Best Overall Job Opportunities Nowadays
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917]">
              Computer Science &amp; Engineering (CSE / Cyber)
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
              Leads the current job market in software, AI, cloud, and cybersecurity while
              also opening officer roles in the Army Corps of Signals, Navy IT/Cyber, and
              DRDO. Gives you the strongest backup plan alongside uniformed service.
            </p>
            <button
              type="button"
              onClick={() => setSelectedId('btech-cse')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] hover:underline"
            >
              Inspect CSE details
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-6">
            <p className="text-xs font-medium text-[#1B3B2B]">
              Best Group Specifically for Defence + Core Tech
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917]">
              Electronics &amp; Communication (ECE)
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
              Historically offers the largest combined vacancy pool across Navy 10+2 B.Tech,
              Air Force Technical, DRDO, ISRO, and BEL — while India’s expanding semiconductor
              and telecom industries create strong civilian opportunities.
            </p>
            <button
              type="button"
              onClick={() => setSelectedId('btech-ece')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] hover:underline"
            >
              Inspect ECE details
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Group Selector Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E2DDD3] pb-3">
          {BTECH_GROUPS.map((group) => {
            const active = group.id === selectedId;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedId(group.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1B3B2B] text-[#F8F6F1]'
                    : 'bg-[#EFECE4] text-[#57534E] hover:bg-[#E2DDD3] hover:text-[#1C1917]'
                }`}
              >
                {group.shortCode}
              </button>
            );
          })}
        </div>

        {/* Detailed Selected Group Panel */}
        <div className="mt-6 rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                <span className="font-semibold text-[#1B3B2B]">
                  {activeGroup.defenceDemandLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#8C6239]">
                  {activeGroup.marketDemandLabel}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-medium text-[#1C1917] lg:text-[1.75rem]">
                {activeGroup.branchName}
              </h3>

              <p className="mt-2 font-display text-base italic text-[#8C6239]">
                {activeGroup.verdict}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
                {activeGroup.whyPickThis}
              </p>

              <dl className="mt-6 divide-y divide-[#EFECE4] border-t border-[#EFECE4] text-sm">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[#78716C] sm:col-span-4">
                    Best Suited For
                  </dt>
                  <dd className="text-[#1C1917] sm:col-span-8">{activeGroup.bestFor}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[#78716C] sm:col-span-4">
                    Defence Wings / Corps
                  </dt>
                  <dd className="font-medium text-[#1C1917] sm:col-span-8">
                    {activeGroup.defenceCorps}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[#78716C] sm:col-span-4">
                    Entry Path After 12th
                  </dt>
                  <dd className="text-[#1C1917] sm:col-span-8">
                    {activeGroup.post12thToBtechPath}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium text-[#78716C] sm:col-span-4">
                    Retirement Snapshot
                  </dt>
                  <dd className="font-mono text-xs text-[#1B3B2B] sm:col-span-8">
                    {activeGroup.retirementSnapshot}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-[#EFECE4] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#78716C]">
                  In-Demand Roles Nowadays
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#1C1917]">
                  {activeGroup.modernRoles.map((role) => (
                    <li key={role} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B2B]" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-7 text-xs font-semibold tracking-wide text-[#78716C]">
                  Major Employers &amp; Organisations
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {activeGroup.topEmployers.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#EFECE4] pt-5">
                <button
                  type="button"
                  onClick={() => onJumpToPathway('army-tes')}
                  className="min-h-[38px] rounded-md bg-[#1B3B2B] px-4 py-2 text-xs font-medium text-[#F8F6F1] hover:bg-[#142D20] whitespace-nowrap"
                >
                  View Army TES (B.Tech)
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToPathway('navy-btech')}
                  className="min-h-[38px] rounded-md border border-[#D6CEBE] bg-[#F8F6F1] px-4 py-2 text-xs font-medium text-[#1C1917] hover:border-[#1B3B2B] whitespace-nowrap"
                >
                  View Navy 10+2 B.Tech
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All Direct Officer & R&D Options After Completing B.Tech */}
        <div id="after-btech" className="mt-16 border-t border-[#E2DDD3] pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#78716C]">
                After Completing B.Tech
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917] lg:text-[1.875rem]">
                8 direct ways to join defence after graduation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Even if you complete a regular B.Tech from any AICTE-recognised college,
                these officer commissions and R&amp;D tracks remain open up to ages 25–30.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-md bg-[#EFECE4] p-1">
              {SERVICE_FILTERS.map((svc) => {
                const active = postBTechFilter === svc;
                return (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => setPostBTechFilter(svc)}
                    className={`min-h-[34px] rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                      active
                        ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {svc}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-md border border-[#E2DDD3] bg-[#FFFFFF]">
            <table className="w-full min-w-[880px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2DDD3] bg-[#EFECE4]/50 text-xs font-medium text-[#57534E]">
                  <th className="px-5 py-3.5">Entry Pathway</th>
                  <th className="px-3 py-3.5">Age &amp; Gender</th>
                  <th className="px-3 py-3.5">Selection Mode</th>
                  <th className="px-3 py-3.5">Eligible B.Tech Groups</th>
                  <th className="px-3 py-3.5">Tenure / Retirement</th>
                  <th className="px-5 py-3.5 text-right">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-sm">
                {visiblePostBTech.map((entry) => (
                  <tr key={entry.id} className="hover:bg-[#F8F6F1]/70">
                    <td className="px-5 py-4 align-top">
                      <p className="text-xs text-[#78716C]">
                        {entry.service}
                        <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                        <span>{entry.cycle}</span>
                      </p>
                      <p className="mt-0.5 font-display text-base font-medium text-[#1C1917]">
                        {entry.title}
                      </p>
                      <p className="mt-1 text-xs text-[#57534E]">
                        {entry.entryRankOrRole} · {entry.academyOrOrg}
                      </p>
                    </td>

                    <td className="px-3 py-4 align-top">
                      <p className="font-mono text-xs font-medium text-[#1C1917] tabular-nums whitespace-nowrap">
                        {entry.ageRange}
                      </p>
                      <p className="mt-1 text-xs text-[#78716C]">{entry.gender}</p>
                    </td>

                    <td className="px-3 py-4 align-top">
                      <p className="text-xs font-medium text-[#1C1917]">
                        {entry.selectionMode}
                      </p>
                      <p className="mt-1 text-xs text-[#78716C]">{entry.commission}</p>
                    </td>

                    <td className="max-w-[210px] px-3 py-4 align-top text-xs leading-relaxed text-[#57534E]">
                      {entry.eligibleBranches}
                    </td>

                    <td className="px-3 py-4 align-top font-mono text-xs text-[#1B3B2B] tabular-nums">
                      {entry.retirementNote}
                    </td>

                    <td className="px-5 py-4 text-right align-top">
                      <a
                        href={entry.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline whitespace-nowrap"
                      >
                        {entry.portal}
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#78716C]">
            Tip: TGC, Army SSC Tech, and Navy SSC Tech shortlist directly on B.Tech marks
            with no separate written exam—keep your cumulative percentage strong (65%+).
          </p>
        </div>
      </div>
    </section>
  );
}
