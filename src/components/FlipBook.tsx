import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  CLOSING_REFLECTION,
  COVER_DATA,
  PageHotspot,
  STORY_PAGES,
  StoryPageData,
} from '../data/storyData';
import { ClosingEndpaperView, StoryPageView } from './StoryPageView';

export type FlipTransition = {
  direction: 'next' | 'prev';
  fromStep: number;
  toStep: number;
};

interface FlipBookProps {
  isOpened: boolean;
  isDesktopSpread: boolean;
  currentStep: number; // spread index 0..3 on desktop, page index 0..6 on mobile
  flipTransition: FlipTransition | null;
  completedIds: string[];
  onOpenBook: () => void;
  onNext: () => void;
  onPrev: () => void;
  onOpenHotspot: (hotspot: PageHotspot) => void;
  onRestart: () => void;
  onJumpToStep: (step: number) => void;
}

export const FlipBook: React.FC<FlipBookProps> = ({
  isOpened,
  isDesktopSpread,
  currentStep,
  flipTransition,
  completedIds,
  onOpenBook,
  onNext,
  onPrev,
  onOpenHotspot,
  onRestart,
  onJumpToStep,
}) => {
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isOpened || flipTransition) return;
    const touch = e.touches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isOpened || flipTransition || !swipeStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - swipeStartRef.current.x;
    const dy = touch.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  const totalSteps = isDesktopSpread ? 4 : STORY_PAGES.length; // 4 spreads on desktop, 7 content pages (2..8) on mobile
  const canGoPrev = isOpened && currentStep > 0;
  const canGoNext = isOpened && currentStep < totalSteps - 1;

  const renderSpreadHalf = (
    spreadIdx: number,
    side: 'left' | 'right'
  ): React.ReactNode => {
    const leftPage: StoryPageData | undefined = STORY_PAGES[spreadIdx * 2];
    const rightPage: StoryPageData | undefined = STORY_PAGES[spreadIdx * 2 + 1];

    if (side === 'left') {
      return leftPage ? (
        <StoryPageView
          page={leftPage}
          completedIds={completedIds}
          onOpenHotspot={onOpenHotspot}
          side="left"
        />
      ) : null;
    }

    if (rightPage) {
      return (
        <StoryPageView
          page={rightPage}
          completedIds={completedIds}
          onOpenHotspot={onOpenHotspot}
          side="right"
        />
      );
    }

    // Final spread right page: warm Closing Endpaper (never blank PDF Page 9)
    return (
      <ClosingEndpaperView
        completedIds={completedIds}
        onOpenClosing={() => onOpenHotspot(CLOSING_REFLECTION)}
        onRestart={onRestart}
      />
    );
  };

  // Closed Cover View (Page 1)
  if (!isOpened) {
    return (
      <div className="flex flex-col items-center justify-center w-full gap-3.5 sm:gap-4">
        <div className="book-stage w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={onOpenBook}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenBook();
              }
            }}
            aria-label="Bìa truyện Kim – Kiều gặp gỡ. Nhấn để mở sách"
            className="group relative cursor-pointer w-full max-w-[min(86vw,430px)] sm:max-w-[min(440px,calc((100dvh-210px)*0.7068))] aspect-[1654/2340] rounded-r-xl rounded-l-[4px] overflow-hidden shadow-[14px_20px_38px_rgba(38,20,10,0.34),4px_0_0_#e4d7c1,7px_2px_0_#d1bf9f] border border-[#c5ae8a] transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Original Cover Artwork (Page 1) */}
            <img
              src={COVER_DATA.imageUrl}
              alt="Bìa truyện Kim – Kiều gặp gỡ"
              draggable={false}
              className="w-full h-full object-fill block select-none"
            />
            {/* Book spine crease on left edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-[#2c150c]/30 via-[#2c150c]/10 to-transparent"
            />
            {/* Subtle sheen on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </motion.div>
        </div>

        {/* Dedicated Open Book CTA directly below cover so artwork is 100% unobstructed */}
        <button
          type="button"
          onClick={onOpenBook}
          className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#4f6d53] hover:bg-[#415b45] active:scale-[0.98] text-white font-semibold text-base tracking-wide shadow-[0_10px_24px_rgba(45,67,48,0.28)] transition-all cursor-pointer whitespace-nowrap"
        >
          <BookOpen className="w-5 h-5" />
          <span>MỞ SÁCH</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center justify-center w-full gap-2.5 sm:gap-3"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Book Stage */}
      <div className="book-stage w-full flex justify-center">
        {isDesktopSpread ? (
          /* DESKTOP TWO-PAGE SPREAD */
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative w-full max-w-[min(100%,calc((100dvh-165px)*1.4137))] aspect-[3308/2340] rounded-lg bg-[#e6d7be] p-[6px] shadow-[0_20px_48px_rgba(38,20,10,0.28),0_4px_12px_rgba(38,20,10,0.14)] border border-[#b99e78]"
          >
            {/* Outer subtle page-thickness edges */}
            <div className="relative w-full h-full grid grid-cols-2 rounded-[4px] overflow-hidden bg-[#f4ede0]">
              {/* Left Static Base */}
              <div className="relative w-full h-full overflow-hidden">
                {flipTransition?.direction === 'prev'
                  ? renderSpreadHalf(flipTransition.toStep, 'left')
                  : renderSpreadHalf(currentStep, 'left')}
              </div>

              {/* Right Static Base */}
              <div className="relative w-full h-full overflow-hidden">
                {flipTransition?.direction === 'next'
                  ? renderSpreadHalf(flipTransition.toStep, 'right')
                  : renderSpreadHalf(currentStep, 'right')}
              </div>

              {/* Center Book Spine Seam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#6d4e35]/25 z-20"
              />

              {/* 3D Two-Way Flipping Leaf */}
              {flipTransition && flipTransition.direction === 'next' && (
                <motion.div
                  key={`flip-next-${flipTransition.fromStep}-${flipTransition.toStep}`}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -180 }}
                  transition={{ duration: 0.56, ease: [0.32, 0.08, 0.24, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="preserve-3d pointer-events-none absolute top-0 bottom-0 left-1/2 w-1/2 z-30"
                >
                  {/* Front face (old right page) */}
                  <div className="backface-hidden absolute inset-0 overflow-hidden shadow-[-10px_0_24px_rgba(30,15,5,0.25)]">
                    {renderSpreadHalf(flipTransition.fromStep, 'right')}
                  </div>
                  {/* Back face (new left page) */}
                  <div
                    style={{ transform: 'rotateY(180deg)' }}
                    className="backface-hidden absolute inset-0 overflow-hidden shadow-[10px_0_24px_rgba(30,15,5,0.25)]"
                  >
                    {renderSpreadHalf(flipTransition.toStep, 'left')}
                  </div>
                </motion.div>
              )}

              {flipTransition && flipTransition.direction === 'prev' && (
                <motion.div
                  key={`flip-prev-${flipTransition.fromStep}-${flipTransition.toStep}`}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: 180 }}
                  transition={{ duration: 0.56, ease: [0.32, 0.08, 0.24, 1] }}
                  style={{ transformOrigin: 'right center' }}
                  className="preserve-3d pointer-events-none absolute top-0 bottom-0 left-0 w-1/2 z-30"
                >
                  {/* Front face (old left page) */}
                  <div className="backface-hidden absolute inset-0 overflow-hidden shadow-[10px_0_24px_rgba(30,15,5,0.25)]">
                    {renderSpreadHalf(flipTransition.fromStep, 'left')}
                  </div>
                  {/* Back face (new right page) */}
                  <div
                    style={{ transform: 'rotateY(180deg)' }}
                    className="backface-hidden absolute inset-0 overflow-hidden shadow-[-10px_0_24px_rgba(30,15,5,0.25)]"
                  >
                    {renderSpreadHalf(flipTransition.toStep, 'right')}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          /* MOBILE / TABLET SINGLE-PAGE VIEW WITH SWIPE & 3D FLIP */
          <div className="relative w-full max-w-[min(94vw,calc((100dvh-260px)*0.7068))] aspect-[1654/2340] rounded-r-lg rounded-l-[3px] bg-[#e6d7be] p-[4px] shadow-[0_14px_34px_rgba(38,20,10,0.25),4px_0_0_#dccbb0] border border-[#b99e78]">
            <div className="relative w-full h-full overflow-hidden rounded-[3px] bg-[#f4ede0]">
              {/* Base page */}
              {(() => {
                const baseIdx =
                  flipTransition?.direction === 'next'
                    ? flipTransition.toStep
                    : currentStep;
                const basePage = STORY_PAGES[baseIdx];
                return basePage ? (
                  <StoryPageView
                    page={basePage}
                    completedIds={completedIds}
                    onOpenHotspot={onOpenHotspot}
                    side="single"
                  />
                ) : null;
              })()}

              {/* Mobile 3D Flipping Page */}
              {flipTransition && flipTransition.direction === 'next' && (
                <motion.div
                  key={`m-next-${flipTransition.fromStep}`}
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: -108, opacity: 0.15 }}
                  transition={{ duration: 0.4, ease: [0.32, 0.08, 0.24, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="pointer-events-none absolute inset-0 z-20 shadow-[8px_0_24px_rgba(25,12,4,0.3)]"
                >
                  <StoryPageView
                    page={STORY_PAGES[flipTransition.fromStep]}
                    completedIds={completedIds}
                    onOpenHotspot={() => {}}
                    side="single"
                  />
                </motion.div>
              )}

              {flipTransition && flipTransition.direction === 'prev' && (
                <motion.div
                  key={`m-prev-${flipTransition.toStep}`}
                  initial={{ rotateY: -108, opacity: 0.3 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: [0.32, 0.08, 0.24, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="pointer-events-none absolute inset-0 z-20 shadow-[8px_0_24px_rgba(25,12,4,0.3)]"
                >
                  <StoryPageView
                    page={STORY_PAGES[flipTransition.toStep]}
                    completedIds={completedIds}
                    onOpenHotspot={() => {}}
                    side="single"
                  />
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tactile Page Navigation Bar */}
      <div className="w-full max-w-2xl flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
            canGoPrev
              ? 'bg-[#fbf7ee] border-[#cbb490] text-[#492514] hover:bg-[#efe3cd] shadow-sm cursor-pointer'
              : 'bg-[#f0e8da]/60 border-[#e0d3bd] text-[#aa947c] cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Trang trước</span>
        </button>

        {/* Step dots + page indicator */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5">
            {Array.from({ length: totalSteps }).map((_, idx) => {
              const active = idx === currentStep;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onJumpToStep(idx)}
                  aria-label={
                    isDesktopSpread
                      ? `Trang ${idx * 2 + 2}`
                      : `Trang ${idx + 2}`
                  }
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'w-6 bg-[#6e4526]'
                      : 'w-2 bg-[#ccb798] hover:bg-[#9b744d]'
                  }`}
                />
              );
            })}
          </div>
          <span className="text-xs font-medium text-[#66462e] whitespace-nowrap">
            {isDesktopSpread
              ? currentStep === 3
                ? 'Trang 8 · Kết truyện'
                : `Trang ${currentStep * 2 + 2}–${currentStep * 2 + 3} / 8`
              : `Trang ${currentStep + 2} / 8`}
          </span>
        </div>

        {/* On mobile last page (Page 8), offer direct Closing Summary or Next */}
        {!isDesktopSpread && currentStep === totalSteps - 1 ? (
          <button
            type="button"
            onClick={() => onOpenHotspot(CLOSING_REFLECTION)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#556f58] hover:bg-[#465d49] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Tổng kết</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
              canGoNext
                ? 'bg-[#fbf7ee] border-[#cbb490] text-[#492514] hover:bg-[#efe3cd] shadow-sm cursor-pointer'
                : 'bg-[#f0e8da]/60 border-[#e0d3bd] text-[#aa947c] cursor-not-allowed'
            }`}
          >
            <span>Trang sau</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
