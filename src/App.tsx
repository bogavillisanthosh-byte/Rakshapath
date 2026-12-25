import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { DEFENCE_PATHWAYS } from './data/defenceData';
import type { DefencePathway, EligibilityCriteria, ServiceBranchId } from './types/defence';
import { Header, type PageId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ForcesShowcase } from './components/ForcesShowcase';
import { EligibilityFinder } from './components/EligibilityFinder';
import { PathwaysDirectory } from './components/PathwaysDirectory';
import { SelectionGuide } from './components/SelectionGuide';
import { BTechAdvisorSection } from './components/BTechAdvisorSection';
import { RetirementSection } from './components/RetirementSection';
import { ContactSection } from './components/ContactSection';
import { PathwayDetailDrawer } from './components/PathwayDetailDrawer';
import { CompareModal } from './components/CompareModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { Footer } from './components/Footer';

const STORAGE_SAVED_KEY = 'rakshapath_saved_v1';

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_SAVED_KEY);
    if (!raw) return ['nda-army', 'navy-btech'];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedBranch, setSelectedBranch] = useState<'all' | ServiceBranchId>('all');
  const [criteria, setCriteria] = useState<EligibilityCriteria>({
    stream: 'PCM',
    age: 18,
    gender: 'all',
    level: 'all',
    hasJee: 'yes',
  });

  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  const [activePathway, setActivePathway] = useState<DefencePathway | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    if (!compareNotice) return;
    const timer = window.setTimeout(() => setCompareNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [compareNotice]);

  const savedPathways = useMemo(
    () => DEFENCE_PATHWAYS.filter((p) => savedIds.includes(p.id)),
    [savedIds],
  );

  const comparedPathways = useMemo(
    () => DEFENCE_PATHWAYS.filter((p) => compareIds.includes(p.id)),
    [compareIds],
  );

  const handleNavigate = (page: PageId, anchorId?: string) => {
    setActivePage(page);
    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setCompareNotice('You can compare up to 3 pathways side by side. Remove one first.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleSelectBranchFromShowcase = (branchId: ServiceBranchId) => {
    setSelectedBranch(branchId);
    handleNavigate('eligibility', 'pathways');
  };

  const handleJumpToPathway = (pathwayId: string) => {
    const target = DEFENCE_PATHWAYS.find((p) => p.id === pathwayId);
    if (target) setActivePathway(target);
  };

  const handleCompareSaved = () => {
    if (savedIds.length === 0) return;
    setCompareIds(savedIds.slice(0, 3));
    setIsCompareOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F6F1] text-[#1C1917]">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* Always show a quiet back-to-Home breadcrumb bar on subpages */}
        {activePage !== 'home' && (
          <div className="border-b border-[#E2DDD3] bg-[#F8F6F1]">
            <div className="mx-auto max-w-[1200px] px-6 py-3">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors duration-150 hover:text-[#1B3B2B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Home &amp; Search
              </button>
            </div>
          </div>
        )}

        {activePage === 'home' && (
          <HeroSection
            onNavigate={handleNavigate}
            onOpenDetail={setActivePathway}
          />
        )}

        {activePage === 'services' && (
          <ForcesShowcase onSelectBranch={handleSelectBranchFromShowcase} />
        )}

        {activePage === 'eligibility' && (
          <>
            <EligibilityFinder
              criteria={criteria}
              onChangeCriteria={setCriteria}
              savedIds={savedIds}
              compareIds={compareIds}
              onToggleSave={handleToggleSave}
              onToggleCompare={handleToggleCompare}
              onOpenDetail={setActivePathway}
            />
            <PathwaysDirectory
              selectedBranch={selectedBranch}
              onSelectBranch={setSelectedBranch}
              savedIds={savedIds}
              compareIds={compareIds}
              onToggleSave={handleToggleSave}
              onToggleCompare={handleToggleCompare}
              onOpenDetail={setActivePathway}
              onOpenShortlist={() => setIsShortlistOpen(true)}
            />
          </>
        )}

        {activePage === 'btech' && (
          <BTechAdvisorSection onJumpToPathway={handleJumpToPathway} />
        )}

        {activePage === 'retirement' && <RetirementSection />}

        {activePage === 'selection' && (
          <SelectionGuide onOpenDetail={setActivePathway} />
        )}

        {activePage === 'contact' && <ContactSection />}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Compact Comparison Tray (only visible when comparing 1–3 pathways) */}
      {comparedPathways.length > 0 && (
        <div
          className="fixed right-4 bottom-4 left-4 z-30 mx-auto max-w-2xl rounded-md border border-[#1B3B2B] bg-[#1C1917] px-4 py-3 text-[#F8F6F1] shadow-lg sm:px-5"
          role="region"
          aria-label="Comparison tray"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <span className="font-mono text-[#D6B485] tabular-nums whitespace-nowrap">
                {comparedPathways.length}/3 selected:
              </span>
              <span className="truncate text-[#F8F6F1]">
                {comparedPathways.map((p) => p.shortTitle).join(' · ')}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="inline-flex h-8 w-8 items-center justify-center rounded text-[#A8A29E] hover:bg-white/10 hover:text-[#F8F6F1]"
                aria-label="Clear comparison selection"
              >
                <X className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="min-h-[34px] rounded bg-[#F8F6F1] px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] transition-colors duration-150 hover:bg-[#EFECE4] whitespace-nowrap"
              >
                Compare Now
              </button>
            </div>
          </div>
          {compareNotice && (
            <p className="mt-2 border-t border-white/15 pt-2 text-xs text-[#D6B485]">
              {compareNotice}
            </p>
          )}
        </div>
      )}

      {/* Detail Slide-over Drawer */}
      <PathwayDetailDrawer
        pathway={activePathway}
        onClose={() => setActivePathway(null)}
        isSaved={activePathway ? savedIds.includes(activePathway.id) : false}
        isCompared={activePathway ? compareIds.includes(activePathway.id) : false}
        onToggleSave={handleToggleSave}
        onToggleCompare={handleToggleCompare}
      />

      {/* Side-by-Side Comparison Modal */}
      <CompareModal
        pathways={comparedPathways}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onOpenDetail={setActivePathway}
      />

      {/* Saved Shortlist Drawer */}
      <ShortlistDrawer
        isOpen={isShortlistOpen}
        onClose={() => setIsShortlistOpen(false)}
        pathways={savedPathways}
        onRemove={(id) => setSavedIds((prev) => prev.filter((item) => item !== id))}
        onClearAll={() => setSavedIds([])}
        onOpenDetail={setActivePathway}
        onOpenCompareAll={handleCompareSaved}
      />
    </div>
  );
}
