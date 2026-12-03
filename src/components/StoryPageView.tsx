import React from 'react';
import { Check, MessageCircleHeart, RotateCcw, Sparkles } from 'lucide-react';
import {
  ALL_DISCOVERY_IDS,
  CLOSING_REFLECTION,
  PageHotspot,
  StoryPageData,
} from '../data/storyData';
import { GrandmotherAvatar } from './GrandmotherAvatar';

interface StoryPageViewProps {
  page: StoryPageData;
  completedIds: string[];
  onOpenHotspot: (hotspot: PageHotspot) => void;
  side?: 'left' | 'right' | 'single';
}

export const StoryPageView: React.FC<StoryPageViewProps> = ({
  page,
  completedIds,
  onOpenHotspot,
  side = 'single',
}) => {
  const spineShadow =
    side === 'left'
      ? 'shadow-[inset_-14px_0_24px_-14px_rgba(45,26,14,0.34)]'
      : side === 'right'
        ? 'shadow-[inset_14px_0_24px_-14px_rgba(45,26,14,0.34)]'
        : '';

  return (
    <div className="relative w-full h-full select-none bg-[#f5efe2] overflow-hidden">
      {/* Exact preserved PDF page image */}
      <img
        src={page.imageUrl}
        alt={`Trang ${page.pageNumber}: ${page.shortTitle}`}
        draggable={false}
        className="w-full h-full object-fill block pointer-events-none"
      />

      {/* Interactive hotspots overlaid faithfully onto the page */}
      {page.hotspots.map((hs) => {
        const isDone = completedIds.includes(hs.id);

        if (hs.variant === 'embedded') {
          return (
            <button
              key={hs.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenHotspot(hs);
              }}
              aria-label={hs.buttonLabel}
              title={hs.buttonLabel}
              style={{
                left: `${hs.box.left}%`,
                top: `${hs.box.top}%`,
                width: `${hs.box.width}%`,
                height: `${hs.box.height}%`,
              }}
              className={`group absolute cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f5828] ${
                hs.box.roundedClass || 'rounded-xl'
              } ${
                isDone
                  ? 'ring-2 ring-[#4f7754]/70 bg-[#4f7754]/5'
                  : 'hotspot-invite ring-2 ring-[#b57b37]/75 hover:ring-[#8c5218] bg-[#f8d79b]/10 hover:bg-[#f8d79b]/20'
              }`}
            >
              <span
                className={`absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm border transition-transform group-hover:scale-110 ${
                  isDone
                    ? 'bg-[#4f7754] border-white text-white'
                    : 'bg-[#8f5828] border-[#fdf5e6] text-white'
                }`}
              >
                {isDone ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <Sparkles className="w-2.5 h-2.5" />
                )}
              </span>
            </button>
          );
        }

        return (
          <button
            key={hs.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenHotspot(hs);
            }}
            style={
              page.pageNumber === 7
                ? { right: '3%', bottom: '1.8%' }
                : { left: '50%', bottom: '1.8%', transform: 'translateX(-50%)' }
            }
            className={`absolute inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10.5px] font-semibold shadow-md transition-all cursor-pointer whitespace-nowrap ${
              isDone
                ? 'bg-[#eef4ed]/95 border-[#5a7d5e] text-[#28452b]'
                : 'bg-[#fbf5e8]/95 border-[#b1854c] text-[#4e2715] hover:bg-[#f3e5cb] hotspot-invite'
            }`}
          >
            {isDone ? (
              <Check className="w-3 h-3 text-[#4d7252]" />
            ) : (
              <MessageCircleHeart className="w-3 h-3 text-[#8d5222]" />
            )}
            <span>{hs.buttonLabel}</span>
          </button>
        );
      })}

      {/* Subtle page number badge in outer bottom margin */}
      <div
        className={`pointer-events-none absolute bottom-1.5 ${
          side === 'left' ? 'left-2.5' : 'right-2.5'
        } px-1.5 py-0.5 rounded bg-[#f7f0e2]/85 border border-[#d6c4a6]/70 text-[10px] font-semibold text-[#5c3d28]`}
      >
        {page.pageNumber}
      </div>

      {/* Book center crease shading */}
      {spineShadow && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${spineShadow}`}
        />
      )}
    </div>
  );
};

interface ClosingEndpaperViewProps {
  completedIds: string[];
  onOpenClosing: () => void;
  onRestart: () => void;
}

export const ClosingEndpaperView: React.FC<ClosingEndpaperViewProps> = ({
  completedIds,
  onOpenClosing,
  onRestart,
}) => {
  const closingDone = completedIds.includes(CLOSING_REFLECTION.id);

  return (
    <div className="relative w-full h-full bg-[#f4ede0] flex flex-col justify-between p-5 sm:p-7 select-none shadow-[inset_14px_0_24px_-14px_rgba(45,26,14,0.34)] border-l border-[#dfd0b6]/60">
      {/* Decorative classic corner frame */}
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#cdb896]/80" />
      <div className="pointer-events-none absolute inset-4 rounded-md border border-[#cdb896]/40" />

      <div className="relative z-10 flex flex-col items-center text-center my-auto px-2 space-y-4">
        <GrandmotherAvatar size="md" />

        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#845730]">
            Khép lại trang sách
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#472215]">
            Cảm Nhận Cùng Bà
          </h3>
        </div>

        <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#523324] max-w-[29ch]">
          Từ buổi du xuân rộn sắc hoa đến đêm trăng tĩnh lặng, cháu đã cùng Kim
          Trọng và Thúy Kiều đi qua những rung động đầu tiên thật dịu dàng.
        </p>

        <div className="w-full max-w-[260px] rounded-xl bg-[#fbf7ee] border border-[#d6c2a3] px-3.5 py-2.5 text-xs text-[#63432d]">
          Đã khám phá{' '}
          <strong className="text-[#3f1f14]">
            {completedIds.length} / {ALL_DISCOVERY_IDS.length}
          </strong>{' '}
          điểm gợi mở trong truyện
        </div>

        <div className="flex flex-col gap-2.5 w-full max-w-[240px] pt-1">
          <button
            type="button"
            onClick={onOpenClosing}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#556f58] hover:bg-[#465d49] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {closingDone ? 'Xem lại tổng kết' : 'Tổng kết cùng bà'}
            </span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#efe5d4] hover:bg-[#e5d6bd] border border-[#cdb897] text-[#4e2a18] text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đọc lại từ bìa sách</span>
          </button>
        </div>
      </div>

      <p className="relative z-10 text-center text-[11px] text-[#83644c] italic font-serif">
        “Kim – Kiều Gặp Gỡ” · Phỏng theo Truyện Kiều
      </p>
    </div>
  );
};
