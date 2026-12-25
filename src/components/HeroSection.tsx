import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { DEFENCE_PATHWAYS, HERO_IMAGE_URL } from '../data/defenceData';
import { POST_BTECH_ENTRIES } from '../data/careerGuidanceData';
import type { DefencePathway } from '../types/defence';
import type { PageId } from './Header';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
  onOpenDetail: (pathway: DefencePathway) => void;
}

const REFERENCE_STATS = [
  { value: '14', label: 'Post-12th Entries', detail: 'Army, Navy, Air Force, Coast Guard & Medical' },
  { value: '8', label: 'After B.Tech Routes', detail: 'TGC, SSC Tech, AFCAT, CDS, ICG & DRDO' },
  { value: '54–60 yrs', label: 'Permanent Retirement', detail: '4-yr Agniveer term (25% retained permanently)' },
  { value: 'CSE & ECE', label: 'Top B.Tech Groups', detail: 'Best modern job market & defence fit' },
];

const SECTION_SHORTCUTS: Array<{
  page: PageId;
  index: string;
  title: string;
  description: string;
}> = [
  {
    page: 'services',
    index: '01',
    title: 'Defence Services',
    description: 'Explore Army, Navy, Air Force, Coast Guard, and Medical Corps academies and roles.',
  },
  {
    page: 'eligibility',
    index: '02',
    title: 'Eligibility & All 14 Pathways',
    description: 'Match your Class 12 stream, age, and JEE status to qualifying entries and compare them.',
  },
  {
    page: 'btech',
    index: '03',
    title: 'B.Tech & After B.Tech Guide',
    description: 'See which engineering group is best nowadays and all 8 officer routes after graduation.',
  },
  {
    page: 'retirement',
    index: '04',
    title: 'Retirement Time & Pension',
    description: 'Check retirement ages, pension rules, and 4-year Agniveer exit terms by branch and rank.',
  },
  {
    page: 'selection',
    index: '05',
    title: 'Selection & SSB Process',
    description: 'Day-by-day SSB breakdown, physical fitness benchmarks, and annual exam calendar.',
  },
  {
    page: 'contact',
    index: '06',
    title: 'Service Contacts & Helpdesks',
    description: 'Official phone numbers, recruiting portals, emails, and your personal inquiry log.',
  },
];

export function HeroSection({ onNavigate, onOpenDetail }: HeroSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const instantGuidance = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return null;

    const isBtechQuery =
      /\b(b\.?\s*tech|btech|engineering|engg|cse|computer|ece|electronics|mechanical|aerospace|electrical|civil|group|branch|job opportunity|best job|after btech|after graduation)\b/.test(
        q,
      );
    const isRetirementQuery =
      /\b(retire|retirement|pension|tenure|seva nidhi|how many years|service years|exit)\b/.test(
        q,
      );
    const isContactQuery =
      /\b(contact|phone|helpline|email|office|support|number|helpdesk)\b/.test(q);
    const isSelectionQuery =
      /\b(ssb|interview|physical|run|pushup|medical|height|calendar|exam date)\b/.test(q);

    const postBTechMatches = POST_BTECH_ENTRIES.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.service.toLowerCase().includes(q) ||
        entry.eligibleBranches.toLowerCase().includes(q) ||
        entry.selectionMode.toLowerCase().includes(q),
    ).slice(0, 3);

    const pathwayMatches = DEFENCE_PATHWAYS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.shortTitle.toLowerCase().includes(q) ||
        p.branchLabel.toLowerCase().includes(q) ||
        p.streamLabel.toLowerCase().includes(q) ||
        p.academy.toLowerCase().includes(q) ||
        p.conductingBody.toLowerCase().includes(q),
    ).slice(0, 4);

    return {
      isBtechQuery,
      isRetirementQuery,
      isContactQuery,
      isSelectionQuery,
      postBTechMatches,
      pathwayMatches,
    };
  }, [searchTerm]);

  const hasInstantResults =
    instantGuidance &&
    (instantGuidance.isBtechQuery ||
      instantGuidance.isRetirementQuery ||
      instantGuidance.isContactQuery ||
      instantGuidance.isSelectionQuery ||
      instantGuidance.postBTechMatches.length > 0 ||
      instantGuidance.pathwayMatches.length > 0);

  return (
    <section id="home" className="bg-[#F8F6F1]">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        {/* Prominent Home Search & Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#78716C]">
                Home
                <span aria-hidden="true" className="mx-2 text-[#C9C1B2]">·</span>
                Indian Defence Career Handbook (After 12th &amp; B.Tech)
              </p>

              <h1 className="text-balance mt-4 font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1917]">
                Search every pathway to serve in uniform.
              </h1>

              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#57534E]">
                Start here to explore Class 12 entries, find the best B.Tech group and
                post-B.Tech commissions, check retirement timelines, or look up official
                recruiting contacts.
              </p>

              {/* Prominent Primary Search Bar */}
              <div className="mt-8">
                <label htmlFor="home-defence-search" className="sr-only">
                  Search defence services, B.Tech groups, retirement ages, or contacts
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#1B3B2B]" />
                  <input
                    id="home-defence-search"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search NDA, B.Tech best group, after B.Tech, retirement time, contact..."
                    className="min-h-[54px] w-full rounded-lg border border-[#1B3B2B]/40 bg-[#FFFFFF] py-3 pr-11 pl-12 text-base text-[#1C1917] shadow-xs placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/20"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1.5 text-[#78716C] hover:bg-[#EFECE4] hover:text-[#1C1917]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Quick search prompts */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#78716C]">
                  <span>Popular searches:</span>
                  {[
                    'B.Tech best group',
                    'After B.Tech',
                    'Retirement time',
                    'NDA',
                    'Service contact',
                  ].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchTerm(term)}
                      className="font-medium text-[#1B3B2B] underline-offset-4 hover:underline whitespace-nowrap"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                {/* Live Instant Search Results Panel */}
                {instantGuidance && (
                  <div className="mt-4 rounded-lg border border-[#E2DDD3] bg-[#FFFFFF] p-5 shadow-sm">
                    {!hasInstantResults ? (
                      <p className="text-sm text-[#57534E]">
                        No direct match for “{searchTerm}”. Try{' '}
                        <button
                          type="button"
                          onClick={() => setSearchTerm('B.Tech')}
                          className="font-medium text-[#1B3B2B] underline"
                        >
                          B.Tech
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => setSearchTerm('After B.Tech')}
                          className="font-medium text-[#1B3B2B] underline"
                        >
                          After B.Tech
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => setSearchTerm('Retirement')}
                          className="font-medium text-[#1B3B2B] underline"
                        >
                          Retirement
                        </button>
                        , or{' '}
                        <button
                          type="button"
                          onClick={() => setSearchTerm('NDA')}
                          className="font-medium text-[#1B3B2B] underline"
                        >
                          NDA
                        </button>
                        .
                      </p>
                    ) : (
                      <div className="space-y-4 text-sm">
                        {instantGuidance.isBtechQuery && (
                          <div className="border-b border-[#EFECE4] pb-4 last:border-b-0 last:pb-0">
                            <p className="text-xs font-semibold text-[#1B3B2B]">
                              B.Tech Group Recommendation &amp; Opportunities
                            </p>
                            <p className="mt-1.5 leading-relaxed text-[#57534E]">
                              <strong className="text-[#1C1917]">CSE / Cyber</strong> offers
                              the best overall job opportunities nowadays across tech, AI,
                              and military cyber units.{' '}
                              <strong className="text-[#1C1917]">ECE</strong> is the single
                              strongest group specifically for defence technical vacancies
                              (Navy, Air Force, DRDO, ISRO &amp; semiconductors).
                            </p>
                            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
                              <button
                                type="button"
                                onClick={() => onNavigate('btech')}
                                className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:underline"
                              >
                                Open B.Tech group comparison
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onNavigate('btech', 'after-btech')}
                                className="inline-flex items-center gap-1 font-medium text-[#8C6239] hover:underline"
                              >
                                See 8 ways to join after B.Tech
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        )}

                        {instantGuidance.isRetirementQuery && (
                          <div className="border-b border-[#EFECE4] pb-4 last:border-b-0 last:pb-0">
                            <p className="text-xs font-semibold text-[#1B3B2B]">
                              Defence Retirement Time &amp; Pension
                            </p>
                            <p className="mt-1.5 leading-relaxed text-[#57534E]">
                              Agniveer serves <strong className="text-[#1C1917]">4 years</strong>{' '}
                              (25% absorbed permanently). Permanent Other Ranks serve{' '}
                              <strong className="text-[#1C1917]">15–22 years</strong> (pensionable),
                              officers retire at{' '}
                              <strong className="text-[#1C1917]">54–60 years</strong> (Service
                              Chiefs at 62), and Coast Guard retires at{' '}
                              <strong className="text-[#1C1917]">57 years</strong>.
                            </p>
                            <button
                              type="button"
                              onClick={() => onNavigate('retirement')}
                              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline"
                            >
                              Open full Retirement &amp; Tenure table
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                        {instantGuidance.isContactQuery && (
                          <div className="border-b border-[#EFECE4] pb-4 last:border-b-0 last:pb-0">
                            <p className="text-xs font-semibold text-[#1B3B2B]">
                              Official Recruiting Contacts &amp; Helpdesks
                            </p>
                            <p className="mt-1.5 leading-relaxed text-[#57534E]">
                              Army Recruiting: <span className="font-mono">011-26175473</span> ·
                              Navy Toll-Free: <span className="font-mono">1800-419-2929</span> ·
                              UPSC: <span className="font-mono">011-23385271</span> ·
                              IAF CASB: <span className="font-mono">020-25503105</span>.
                            </p>
                            <button
                              type="button"
                              onClick={() => onNavigate('contact')}
                              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline"
                            >
                              Open Contact page &amp; inquiry form
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                        {instantGuidance.isSelectionQuery && (
                          <div className="border-b border-[#EFECE4] pb-4 last:border-b-0 last:pb-0">
                            <p className="text-xs font-semibold text-[#1B3B2B]">
                              Selection Stages, SSB &amp; Physical Standards
                            </p>
                            <p className="mt-1.5 leading-relaxed text-[#57534E]">
                              Officer selection involves a written exam or JEE/NEET shortlist,
                              5-day SSB Interview, Medical Board, and Merit List. Other Ranks
                              complete an online CBT followed by 1.6 km run &amp; PFT.
                            </p>
                            <button
                              type="button"
                              onClick={() => onNavigate('selection')}
                              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline"
                            >
                              Open Selection &amp; SSB guide
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                        {instantGuidance.postBTechMatches.length > 0 && (
                          <div className="border-b border-[#EFECE4] pb-4 last:border-b-0 last:pb-0">
                            <p className="text-xs font-semibold text-[#78716C]">
                              Matching Entries After B.Tech
                            </p>
                            <ul className="mt-2 space-y-2">
                              {instantGuidance.postBTechMatches.map((entry) => (
                                <li key={entry.id} className="flex items-center justify-between gap-3">
                                  <button
                                    type="button"
                                    onClick={() => onNavigate('btech', 'after-btech')}
                                    className="text-left font-medium text-[#1C1917] hover:text-[#1B3B2B] hover:underline"
                                  >
                                    {entry.title}
                                  </button>
                                  <span className="font-mono text-xs text-[#78716C] tabular-nums whitespace-nowrap">
                                    {entry.ageRange}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {instantGuidance.pathwayMatches.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-[#78716C]">
                              Matching Post-12th Entry Routes
                            </p>
                            <ul className="mt-2 space-y-2">
                              {instantGuidance.pathwayMatches.map((p) => (
                                <li key={p.id} className="flex items-center justify-between gap-3">
                                  <button
                                    type="button"
                                    onClick={() => onOpenDetail(p)}
                                    className="text-left font-medium text-[#1C1917] hover:text-[#1B3B2B] hover:underline"
                                  >
                                    {p.title}
                                  </button>
                                  <span className="font-mono text-xs text-[#78716C] tabular-nums whitespace-nowrap">
                                    {p.minAge}–{p.maxAge} yrs
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('eligibility')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1B3B2B] px-6 py-3 text-sm font-medium text-[#F8F6F1] transition-colors duration-150 hover:bg-[#142D20] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
              >
                Check Eligibility
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('btech')}
                className="group relative py-2 text-sm font-medium text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
              >
                Explore B.Tech &amp; after B.Tech options
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-px bg-[#C9C1B2] transition-colors duration-150 group-hover:bg-[#1C1917]"
                />
              </button>
            </div>
          </div>

          <figure className="flex flex-col lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#EFECE4] lg:flex-1">
              <EditorialImage
                src={HERO_IMAGE_URL}
                alt="Grand stone building and parade square of a defence training academy at golden hour"
                fallbackTitle="National Defence Academy Grounds"
                loading="eager"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#78716C]">
              <span className="font-display italic">
                Fig. 1 — Morning parade ground at a defence officer academy.
              </span>
              <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                10+2 &amp; B.Tech
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Full-width 4-Column Reference Strip */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E2DDD3] pt-8 md:grid-cols-4">
          {REFERENCE_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-mono text-2xl font-medium tracking-tight text-[#1C1917] tabular-nums lg:text-[1.75rem]">
                {stat.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#1C1917]">
                {stat.label}
              </span>
              <span className="mt-0.5 text-xs leading-relaxed text-[#78716C]">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Clean Directory Navigation Grid on Home */}
        <div className="mt-14 border-t border-[#E2DDD3] pt-10">
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            Explore Handbook Sections
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECTION_SHORTCUTS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group flex h-full flex-col justify-between rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-6 text-left transition-colors duration-150 hover:border-[#1B3B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#78716C]">
                    <span className="font-mono tabular-nums">{item.index}.</span>
                    <ArrowUpRight className="h-4 w-4 text-[#78716C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1B3B2B]" />
                  </div>
                  <h2 className="mt-3 font-display text-xl font-medium text-[#1C1917] group-hover:text-[#1B3B2B]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
