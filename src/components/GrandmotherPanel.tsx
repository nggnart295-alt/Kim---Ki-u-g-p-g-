import React from 'react';
import { BookOpenCheck, MessageCircleHeart, Sparkles } from 'lucide-react';
import {
  ALL_DISCOVERY_IDS,
  CLOSING_REFLECTION,
  COVER_DATA,
  PageHotspot,
  StoryPageData,
} from '../data/storyData';
import { GrandmotherAvatar } from './GrandmotherAvatar';

interface GrandmotherPanelProps {
  isOpened: boolean;
  visiblePages: StoryPageData[];
  isClosingSpread: boolean;
  completedIds: string[];
  onOpenHotspot: (hotspot: PageHotspot) => void;
}

export const GrandmotherPanel: React.FC<GrandmotherPanelProps> = ({
  isOpened,
  visiblePages,
  isClosingSpread,
  completedIds,
  onOpenHotspot,
}) => {
  const primaryPage = visiblePages[0];
  const secondaryPage = visiblePages[1];

  const activeHotspots: PageHotspot[] = [
    ...visiblePages.flatMap((p) => p.hotspots),
    ...(isClosingSpread ? [CLOSING_REFLECTION] : []),
  ];

  const narrativeText = !isOpened
    ? COVER_DATA.baGreeting
    : isClosingSpread && primaryPage
      ? `${primaryPage.baNarration} Cháu đừng quên bấm “Tổng kết cùng bà” ở trang bên để cùng bà nhìn lại ý nghĩa câu chuyện nhé.`
      : visiblePages.map((p) => p.baNarration).join(' ');

  const hintTitle = !isOpened
    ? 'Trước khi mở sách'
    : secondaryPage
      ? `Gợi ý trang ${primaryPage.pageNumber}–${secondaryPage.pageNumber}`
      : primaryPage?.baHintTitle || 'Gợi ý của bà';

  const hintBody = !isOpened
    ? COVER_DATA.baPrompt
    : secondaryPage
      ? `${primaryPage.baHintText} ${secondaryPage.baHintText}`
      : primaryPage?.baHintText || '';

  return (
    <>
      {/* Desktop Companion Frame (never overlaps the book pages) */}
      <aside
        aria-label="Người bà đồng hành"
        className="hidden lg:flex flex-col justify-between rounded-2xl bg-[#fbf7ee] border border-[#d6c2a3] shadow-[0_14px_34px_rgba(61,35,20,0.09)] p-4 xl:p-5 h-full max-h-[calc(100dvh-116px)] overflow-y-auto"
      >
        <div className="space-y-4">
          {/* Portrait + Identity Header */}
          <div className="flex items-center gap-3.5 pb-3.5 border-b border-[#e5d8c2]">
            <GrandmotherAvatar size="md" />
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-xl font-bold text-[#3f1f14] leading-tight">
                Bà Đồng Hành
              </h2>
              <p className="text-xs text-[#75533a] mt-0.5">
                {!isOpened
                  ? 'Cùng cháu chuẩn bị đọc truyện'
                  : secondaryPage
                    ? `Đang đọc trang ${primaryPage.pageNumber} – ${secondaryPage.pageNumber}`
                    : `Đang đọc trang ${primaryPage?.pageNumber ?? 8}`}
              </p>
            </div>
          </div>

          {/* Bà's Narration Speech Bubble */}
          <div className="rounded-xl bg-[#f5ede0] border border-[#e2d3ba] p-3.5 space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c502b]">
              Lời dẫn của bà
            </span>
            <p className="text-[14px] leading-relaxed text-[#3d2317]">
              {narrativeText}
            </p>
          </div>

          {/* Literary Explanation / Observation Hint */}
          <div className="rounded-xl bg-[#fffdf8] border border-[#e5d9c4] p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#556f58]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{hintTitle}</span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#583b2c]">
              {hintBody}
            </p>
          </div>

          {/* Direct Discovery Triggers on Current Spread */}
          {isOpened && activeHotspots.length > 0 && (
            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c502b]">
                Điểm tương tác trên trang này
              </p>
              <div className="space-y-2">
                {activeHotspots.map((hs) => {
                  const done = completedIds.includes(hs.id);
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => onOpenHotspot(hs)}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        done
                          ? 'bg-[#edf3ec] border-[#8aa58d] text-[#28422b]'
                          : 'bg-[#f8f1e2] border-[#cca977] text-[#472515] hover:bg-[#f2e6cf]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        {done ? (
                          <BookOpenCheck className="w-4 h-4 text-[#4a6b4e] shrink-0" />
                        ) : (
                          <MessageCircleHeart className="w-4 h-4 text-[#8c572a] shrink-0" />
                        )}
                        <span className="text-[13px] font-semibold truncate">
                          {hs.buttonLabel}
                        </span>
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white/75 text-[#66452d] shrink-0 whitespace-nowrap">
                        Trang {hs.pageNumber}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Progress */}
        <div className="pt-3.5 mt-4 border-t border-[#e5d8c2] flex items-center justify-between text-xs text-[#6f4f38]">
          <span>Hành trình khám phá</span>
          <span className="font-semibold text-[#47291a]">
            {completedIds.length} / {ALL_DISCOVERY_IDS.length} điểm
          </span>
        </div>
      </aside>

      {/* Mobile Compact Companion Dock (strictly compact, never covers comic panels) */}
      <MobileGrandmotherDock
        isOpened={isOpened}
        narrativeText={narrativeText}
        hintText={hintBody}
        completedCount={completedIds.length}
        totalCount={ALL_DISCOVERY_IDS.length}
        activeHotspot={activeHotspots[0]}
        onOpenHotspot={onOpenHotspot}
      />
    </>
  );
};

interface MobileGrandmotherDockProps {
  isOpened: boolean;
  narrativeText: string;
  hintText: string;
  completedCount: number;
  totalCount: number;
  activeHotspot?: PageHotspot;
  onOpenHotspot: (hotspot: PageHotspot) => void;
}

const MobileGrandmotherDock: React.FC<MobileGrandmotherDockProps> = ({
  isOpened,
  narrativeText,
  hintText,
  completedCount,
  totalCount,
  activeHotspot,
  onOpenHotspot,
}) => {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <aside
      aria-label="Người bà đồng hành"
      className="lg:hidden w-full rounded-2xl bg-[#fbf7ee] border border-[#d6c2a3] shadow-sm px-3 py-2.5"
    >
      <div className="flex items-center gap-3">
        <GrandmotherAvatar size="sm" />
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="min-w-0 flex-1 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="font-serif text-base font-bold text-[#3f1f14]">
              Bà nhắn:
            </span>
            <span className="text-[11px] text-[#7a583f]">
              {completedCount}/{totalCount} điểm ·{' '}
              <span className="underline">
                {expanded ? 'Thu gọn' : 'Xem thêm'}
              </span>
            </span>
          </div>
          <p
            className={`text-[12.5px] leading-snug text-[#47291b] ${
              expanded ? '' : 'line-clamp-2'
            }`}
          >
            {narrativeText}
          </p>
        </button>
        <div className="flex items-center gap-1.5 shrink-0">
          {isOpened && activeHotspot && (
            <button
              type="button"
              onClick={() => onOpenHotspot(activeHotspot)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#556f58] text-white text-xs font-semibold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageCircleHeart className="w-3.5 h-3.5" />
              <span>Hỏi bà</span>
            </button>
          )}
        </div>
      </div>
      {expanded && hintText && (
        <p className="mt-2 pt-2 border-t border-[#e5d8c2] text-[12px] leading-relaxed text-[#5c3e2c]">
          {hintText}
        </p>
      )}
    </aside>
  );
};
