import { useState } from 'react';
import {
  DEFENCE_PATHWAYS,
  GRADUATION_HORIZON,
  MONTHS_SHORT,
  PHYSICAL_BENCHMARKS,
  SELECTION_STAGES,
} from '../data/defenceData';
import type { DefencePathway } from '../types/defence';

interface SelectionGuideProps {
  onOpenDetail: (pathway: DefencePathway) => void;
}

export function SelectionGuide({ onOpenDetail }: SelectionGuideProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = SELECTION_STAGES[activeStageIdx];

  const calendarPathways = DEFENCE_PATHWAYS.slice(0, 8);

  return (
    <section id="selection" className="border-b border-[#E2DDD3] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        {/* Part A: 4-Stage Selection Pipeline */}
        <div className="max-w-2xl border-b border-[#E2DDD3] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            06. Selection Process &amp; Preparation
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
            How candidates are tested and commissioned
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            Understanding the sequence from application to academy reporting removes uncertainty
            and lets you train academic, verbal, and physical readiness together.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Stage Tabs */}
          <div className="flex flex-col divide-y divide-[#E2DDD3] border-t border-b border-[#E2DDD3] lg:col-span-5">
            {SELECTION_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`flex flex-col items-start gap-1 py-5 px-4 text-left transition-colors duration-150 ${
                    active ? 'bg-[#F8F6F1]' : 'hover:bg-[#F8F6F1]/60'
                  }`}
                >
                  <div className="flex w-full items-center justify-between text-xs text-[#78716C]">
                    <span className="font-mono font-medium tabular-nums">
                      Stage {stage.index}
                    </span>
                    <span>{stage.duration}</span>
                  </div>
                  <span
                    className={`font-display text-lg font-medium ${
                      active ? 'text-[#1B3B2B]' : 'text-[#1C1917]'
                    }`}
                  >
                    {stage.title}
                  </span>
                  <span className="text-xs text-[#78716C]">{stage.appliesTo}</span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="rounded-md border border-[#E2DDD3] bg-[#F8F6F1] p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE4] pb-4 text-xs text-[#78716C]">
              <span className="font-mono font-medium text-[#1B3B2B] tabular-nums">
                Stage {currentStage.index} of 04
              </span>
              <span>
                {currentStage.duration}
                <span aria-hidden="true" className="mx-1.5 text-[#C9C1B2]">·</span>
                {currentStage.appliesTo}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-medium text-[#1C1917]">
              {currentStage.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {currentStage.summary}
            </p>

            <dl className="mt-6 divide-y divide-[#EFECE4] border-t border-[#EFECE4]">
              {currentStage.details.map((detail) => (
                <div key={detail.name} className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-sm font-semibold text-[#1C1917] sm:col-span-4">
                    {detail.name}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#57534E] sm:col-span-8">
                    {detail.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Part B: Physical Fitness Standards Benchmark Table */}
        <div className="mt-16 border-t border-[#E2DDD3] pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#78716C]">
                Physical Benchmarks
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917]">
                Standard qualifying fitness targets
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#57534E]">
              Minimum qualifying timings for Other Ranks rallies and tests. Officer cadets
              face equivalent endurance norms during academy training.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-md border border-[#E2DDD3] bg-[#FFFFFF]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2DDD3] bg-[#EFECE4]/50 text-xs font-medium text-[#57534E]">
                  <th className="px-5 py-3">Entry Route</th>
                  <th className="px-4 py-3">Candidate</th>
                  <th className="px-4 py-3">1.6 km Run</th>
                  <th className="px-4 py-3">Push-ups</th>
                  <th className="px-4 py-3">Sit-ups</th>
                  <th className="px-5 py-3">Pull-ups / Squats / Jumps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-sm">
                {PHYSICAL_BENCHMARKS.map((row) => (
                  <tr key={`${row.entry}-${row.gender}`}>
                    <td className="px-5 py-3.5 font-medium text-[#1C1917]">{row.entry}</td>
                    <td className="px-4 py-3.5 text-xs text-[#57534E]">{row.gender}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#1C1917] tabular-nums">
                      {row.run1600m}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#57534E] tabular-nums">
                      {row.pushUps}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#57534E] tabular-nums">
                      {row.sitUps}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#57534E] tabular-nums">
                      {row.chinUpsSquats}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Part C: Typical Annual Notification & Exam Calendar */}
        <div className="mt-16 border-t border-[#E2DDD3] pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#78716C]">
                Annual Recruitment Cadence
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917]">
                Typical 12-month notification and exam window
              </h3>
            </div>
            <div className="flex items-center gap-5 text-xs text-[#57534E]">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-4 rounded-xs bg-[#D6B485]" aria-hidden="true" />
                Notification Window
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-4 rounded-xs bg-[#1B3B2B]" aria-hidden="true" />
                Written Exam / SSB
              </span>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-md border border-[#E2DDD3] bg-[#FFFFFF]">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2DDD3] bg-[#EFECE4]/50 text-xs font-medium text-[#57534E]">
                  <th className="px-5 py-3">Entry Scheme</th>
                  {MONTHS_SHORT.map((m) => (
                    <th key={m} className="px-2 py-3 text-center font-mono text-[11px] font-medium">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {calendarPathways.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-3.5 text-sm font-medium text-[#1C1917]">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(p)}
                        className="text-left hover:text-[#1B3B2B] hover:underline"
                      >
                        {p.shortTitle}
                      </button>
                    </td>
                    {MONTHS_SHORT.map((m, monthIdx) => {
                      const isNotif = p.notificationMonths.includes(monthIdx);
                      const isExam = p.examMonths.includes(monthIdx);
                      return (
                        <td key={m} className="px-1.5 py-3 text-center">
                          {isExam ? (
                            <span
                              title={`${p.shortTitle} — Typical exam/SSB window (${m})`}
                              className="mx-auto block h-5 w-full rounded-xs bg-[#1B3B2B]"
                            >
                              <span className="sr-only">Exam in {m}</span>
                            </span>
                          ) : isNotif ? (
                            <span
                              title={`${p.shortTitle} — Typical notification release (${m})`}
                              className="mx-auto block h-5 w-full rounded-xs bg-[#D6B485]"
                            >
                              <span className="sr-only">Notification in {m}</span>
                            </span>
                          ) : (
                            <span className="mx-auto block h-1 w-1 rounded-full bg-[#E2DDD3]" aria-hidden="true" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#78716C]">
            Schedule reflects historical annual cycles; always verify exact cut-off dates and
            notification releases on official recruiting portals.
          </p>
        </div>

        {/* Part D: Beyond 12th — Graduate Horizon Note */}
        <div className="mt-16 border-t border-[#E2DDD3] pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              Looking Ahead
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917]">
              Major officer pathways if you pursue graduation first
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Missing an age window after Class 12 does not close the door to a uniform. These
              national entries open during your final year of college.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GRADUATION_HORIZON.map((entry) => (
              <div
                key={entry.name}
                className="flex flex-col justify-between border-t border-[#1C1917]/20 pt-4"
              >
                <div>
                  <p className="font-mono text-xs text-[#78716C] tabular-nums">
                    {entry.authority} · {entry.age}
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-medium text-[#1C1917]">
                    {entry.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                    {entry.note}
                  </p>
                </div>
                <p className="mt-3 text-xs font-medium text-[#8C6239]">{entry.timing}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
