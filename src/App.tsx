import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Music, RotateCcw } from 'lucide-react';
import { PageHotspot, STORY_PAGES, StoryPageData } from './data/storyData';
import { FlipBook, FlipTransition } from './components/FlipBook';
import { GrandmotherPanel } from './components/GrandmotherPanel';
import { InteractionPopup } from './components/InteractionPopup';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isDesktopSpread, setIsDesktopSpread] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  // Always track current logical page number (2..8) so resize keeps the student on the exact page
  const [activePageNumber, setActivePageNumber] = useState(2);
  const [flipTransition, setFlipTransition] = useState<FlipTransition | null>(
    null
  );

  // Interactive discovery & sound effect state
  const [activeHotspot, setActiveHotspot] = useState<PageHotspot | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>(
    {}
  );
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const flipTimerRef = useRef<number | null>(null);

  // Keep layout responsive between 2-page desktop spread and 1-page mobile flip
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => setIsDesktopSpread(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Derive currentStep from activePageNumber
  const currentStep = useMemo(() => {
    if (isDesktopSpread) {
      return Math.min(3, Math.max(0, Math.floor((activePageNumber - 2) / 2)));
    }
    return Math.min(STORY_PAGES.length - 1, Math.max(0, activePageNumber - 2));
  }, [activePageNumber, isDesktopSpread]);

  // Visible StoryPageData items for GrandmotherPanel
  const visiblePages: StoryPageData[] = useMemo(() => {
    if (!isOpened) return [];
    if (isDesktopSpread) {
      const left = STORY_PAGES[currentStep * 2];
      const right = STORY_PAGES[currentStep * 2 + 1];
      return [left, right].filter(Boolean) as StoryPageData[];
    }
    const single = STORY_PAGES[currentStep];
    return single ? [single] : [];
  }, [isOpened, isDesktopSpread, currentStep]);

  const isClosingSpread = isOpened && isDesktopSpread && currentStep === 3;

  // Sync sound engine toggle
  useEffect(() => {
    soundEngine.sfxEnabled = sfxEnabled;
  }, [sfxEnabled]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const commitFlip = useCallback(
    (direction: 'next' | 'prev', fromStep: number, toStep: number) => {
      if (flipTransition || activeHotspot) return;
      soundEngine.playPageFlip();
      setFlipTransition({ direction, fromStep, toStep });

      const duration = isDesktopSpread ? 560 : 400;
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = window.setTimeout(() => {
        const targetPageNum = isDesktopSpread ? toStep * 2 + 2 : toStep + 2;
        setActivePageNumber(targetPageNum);
        setFlipTransition(null);
      }, duration);
    },
    [flipTransition, activeHotspot, isDesktopSpread]
  );

  const handleOpenBook = useCallback(() => {
    soundEngine.playOpenBook();
    setActivePageNumber(2);
    setIsOpened(true);
  }, []);

  const handleRestartToCover = useCallback(() => {
    soundEngine.playPageFlip();
    setActiveHotspot(null);
    setFlipTransition(null);
    setIsOpened(false);
    setActivePageNumber(2);
  }, []);

  const handleNext = useCallback(() => {
    if (!isOpened) {
      handleOpenBook();
      return;
    }
    const maxStep = isDesktopSpread ? 3 : STORY_PAGES.length - 1;
    if (currentStep < maxStep) {
      commitFlip('next', currentStep, currentStep + 1);
    }
  }, [isOpened, isDesktopSpread, currentStep, commitFlip, handleOpenBook]);

  const handlePrev = useCallback(() => {
    if (!isOpened) return;
    if (currentStep > 0) {
      commitFlip('prev', currentStep, currentStep - 1);
    }
  }, [isOpened, currentStep, commitFlip]);

  const handleJumpToStep = useCallback(
    (targetStep: number) => {
      if (targetStep === currentStep || flipTransition || activeHotspot) return;
      commitFlip(
        targetStep > currentStep ? 'next' : 'prev',
        currentStep,
        targetStep
      );
    },
    [currentStep, flipTransition, activeHotspot, commitFlip]
  );

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeHotspot) {
        if (e.key === 'Escape') setActiveHotspot(null);
        return;
      }
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeHotspot, handleNext, handlePrev]);

  const handleOpenHotspot = (hotspot: PageHotspot) => {
    soundEngine.playChime();
    setActiveHotspot(hotspot);
  };

  const handleSelectOption = (hotspotId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [hotspotId]: optionId }));
  };

  const handleClosePopup = () => {
    setActiveHotspot(null);
  };

  const completedIds = useMemo(
    () => Object.keys(selectedAnswers),
    [selectedAnswers]
  );

  return (
    <div className="min-h-[100dvh] reading-table-bg flex flex-col">
      {/* Slim Top Reading Header */}
      <header className="w-full border-b border-[#dccab0] bg-[#fbf7ee]/90 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 h-13 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#556f58] text-white flex items-center justify-center shrink-0 shadow-xs">
              <BookOpen className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h1 className="font-serif text-lg sm:text-xl font-bold text-[#3f1f14] truncate leading-none">
                Kim – Kiều Gặp Gỡ
              </h1>
              <p className="hidden sm:block text-[11px] text-[#75533a] mt-0.5 truncate">
                Truyện tranh tương tác cùng bà
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isOpened && (
              <button
                type="button"
                onClick={handleRestartToCover}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#d6c2a3] bg-[#f7f0e2] hover:bg-[#efe2ca] text-xs font-medium text-[#4d2a18] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="Quay lại bìa sách"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Bìa sách</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setSfxEnabled((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                sfxEnabled
                  ? 'border-[#cbb490] bg-[#f7f0e2] text-[#4d2a18] hover:bg-[#efe2ca]'
                  : 'border-[#e0d3bd] bg-[#f2eadb]/70 text-[#8b745d]'
              }`}
              aria-pressed={sfxEnabled}
              title={sfxEnabled ? 'Tắt tiếng lật trang' : 'Bật tiếng lật trang'}
            >
              <Music className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {sfxEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Reading Workspace */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px] gap-3 sm:gap-5 items-center justify-center">
        {/* Interactive Flipbook Stage */}
        <section
          aria-label="Cuốn truyện tranh lật trang"
          className="w-full flex items-center justify-center min-w-0"
        >
          <FlipBook
            isOpened={isOpened}
            isDesktopSpread={isDesktopSpread}
            currentStep={currentStep}
            flipTransition={flipTransition}
            completedIds={completedIds}
            onOpenBook={handleOpenBook}
            onNext={handleNext}
            onPrev={handlePrev}
            onOpenHotspot={handleOpenHotspot}
            onRestart={handleRestartToCover}
            onJumpToStep={handleJumpToStep}
          />
        </section>

        {/* Grandmother Companion Frame (beside the book on desktop, compact dock on mobile) */}
        <GrandmotherPanel
          isOpened={isOpened}
          visiblePages={visiblePages}
          isClosingSpread={isClosingSpread}
          completedIds={completedIds}
          onOpenHotspot={handleOpenHotspot}
        />
      </main>

      {/* Small Interactive Reading Popup right over the book */}
      <InteractionPopup
        hotspot={activeHotspot}
        selectedOptionId={
          activeHotspot ? selectedAnswers[activeHotspot.id] : undefined
        }
        onSelectOption={handleSelectOption}
        onClose={handleClosePopup}
      />
    </div>
  );
}
