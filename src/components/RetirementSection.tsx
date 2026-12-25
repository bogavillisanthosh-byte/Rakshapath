import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { RETIREMENT_RULES } from '../data/careerGuidanceData';

export function RetirementSection() {
  const [query, setQuery] = useState('');

  const filteredRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RETIREMENT_RULES;
    return RETIREMENT_RULES.filter(
      (rule) =>
        rule.category.toLowerCase().includes(q) ||
        rule.rankOrEntry.toLowerCase().includes(q) ||
        rule.serviceTenure.toLowerCase().includes(q) ||
        rule.pensionOrExit.toLowerCase().includes(q) ||
        rule.notes.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <section id="retirement" className="border-b border-[#E2DDD3] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DDD3] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              05. Service Tenure &amp; Retirement Ages
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
              Retirement time, pension eligibility, and exit terms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              Defence retirement ages depend on rank, branch, and whether you enter under a
              Permanent Commission, Short Service, Coast Guard, or 4-year Agnipath scheme.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter rank, Agniveer, pension..."
              aria-label="Search retirement rules"
              className="min-h-[42px] w-full rounded-md border border-[#D6CEBE] bg-[#F8F6F1] py-2 pr-9 pl-9 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear retirement search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#78716C] hover:text-[#1C1917]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Key Snapshot Strip */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="border-t border-[#1C1917]/20 pt-4">
            <span className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              4 yrs
            </span>
            <p className="mt-1 text-sm font-semibold text-[#1C1917]">Agniveer Initial Tenure</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              Up to 25% are permanently absorbed into regular cadre; exiting candidates receive
              ₹11.71 lakh tax-free Seva Nidhi.
            </p>
          </div>
          <div className="border-t border-[#1C1917]/20 pt-4">
            <span className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              20 yrs
            </span>
            <p className="mt-1 text-sm font-semibold text-[#1C1917]">Officer Pension Milestone</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              Permanent Commission officers earn full lifetime pension after 20 years of
              qualifying service (15 yrs for Other Ranks).
            </p>
          </div>
          <div className="border-t border-[#1C1917]/20 pt-4">
            <span className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              54–60 yrs
            </span>
            <p className="mt-1 text-sm font-semibold text-[#1C1917]">Permanent Retirement Age</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              Most permanent officers and medical doctors retire between 54 and 60 years; Service
              Chiefs serve up to 62 years.
            </p>
          </div>
        </div>

        {/* Complete Retirement Matrix */}
        <div className="mt-10 overflow-x-auto rounded-md border border-[#E2DDD3]">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2DDD3] bg-[#F8F6F1] text-xs font-medium text-[#57534E]">
                <th className="px-5 py-3.5">Rank / Entry Category</th>
                <th className="px-3 py-3.5">Army</th>
                <th className="px-3 py-3.5">Navy</th>
                <th className="px-3 py-3.5">Air Force</th>
                <th className="px-3 py-3.5">Coast Guard</th>
                <th className="px-5 py-3.5">Pension / Exit Terms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4] bg-[#FFFFFF] text-sm">
              {filteredRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-[#F8F6F1]/60">
                  <td className="px-5 py-4 align-top">
                    <p className="text-xs text-[#78716C]">{rule.category}</p>
                    <p className="mt-0.5 font-medium text-[#1C1917]">{rule.rankOrEntry}</p>
                    <p className="mt-1 max-w-[34ch] text-xs leading-relaxed text-[#57534E]">
                      {rule.notes}
                    </p>
                  </td>
                  <td className="px-3 py-4 align-top font-mono text-xs text-[#1C1917] tabular-nums whitespace-nowrap">
                    {rule.armyAge}
                  </td>
                  <td className="px-3 py-4 align-top font-mono text-xs text-[#1C1917] tabular-nums whitespace-nowrap">
                    {rule.navyAge}
                  </td>
                  <td className="px-3 py-4 align-top font-mono text-xs text-[#1C1917] tabular-nums whitespace-nowrap">
                    {rule.airForceAge}
                  </td>
                  <td className="px-3 py-4 align-top font-mono text-xs text-[#1C1917] tabular-nums whitespace-nowrap">
                    {rule.coastGuardAge}
                  </td>
                  <td className="px-5 py-4 align-top text-xs leading-relaxed text-[#57534E]">
                    <p className="font-medium text-[#1B3B2B]">{rule.serviceTenure}</p>
                    <p className="mt-1">{rule.pensionOrExit}</p>
                  </td>
                </tr>
              ))}
              {filteredRules.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-sm text-[#57534E]">
                    No retirement records match “{query}”. Try searching for Agniveer,
                    Colonel, Coast Guard, or Medical.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
