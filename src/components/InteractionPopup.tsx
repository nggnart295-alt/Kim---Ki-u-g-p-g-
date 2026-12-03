import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, X, Check } from 'lucide-react';
import { PageHotspot } from '../data/storyData';
import { GrandmotherAvatar } from './GrandmotherAvatar';
import { soundEngine } from '../utils/soundEngine';

interface InteractionPopupProps {
  hotspot: PageHotspot | null;
  selectedOptionId?: string;
  onSelectOption: (hotspotId: string, optionId: string) => void;
  onClose: () => void;
}

export const InteractionPopup: React.FC<InteractionPopupProps> = ({
  hotspot,
  selectedOptionId,
  onSelectOption,
  onClose,
}) => {
  const selectedOption = hotspot?.options.find(
    (opt) => opt.id === selectedOptionId
  );

  return (
    <AnimatePresence>
      {hotspot && (
        <motion.div
          key="popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#24130c]/55 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-hotspot-title"
        >
          <motion.div
            key={hotspot.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-2xl bg-[#fbf7ee] border border-[#cfb895] shadow-[0_22px_55px_rgba(28,14,8,0.42)] overflow-hidden text-[#3a2016]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with Bà portrait */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 bg-[#f2e8d6] border-b border-[#dfd0b6]">
              <div className="flex items-center gap-3 min-w-0">
                <GrandmotherAvatar size="sm" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c502b]">
                    Bà cùng cháu khám phá
                  </p>
                  <h3
                    id="popup-hotspot-title"
                    className="font-serif text-lg sm:text-xl font-bold text-[#3f1f14] truncate"
                  >
                    {hotspot.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#d1be9f] bg-[#fbf7ee] text-[#6b4226] hover:bg-[#efe2cc] transition-colors cursor-pointer shrink-0"
                title="Đóng hộp thoại"
                aria-label="Đóng hộp thoại"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-5 space-y-4 max-h-[75dvh] overflow-y-auto">
              {/* Lead-in from Bà */}
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#4f3124]">
                {hotspot.leadIn}
              </p>

              {/* Short Question */}
              <div className="rounded-xl bg-[#f4ebda] border border-[#dfd0b6] px-3.5 py-3">
                <p className="text-[14px] sm:text-[15px] font-semibold text-[#3c1e13] leading-snug">
                  {hotspot.question}
                </p>
              </div>

              {/* 2-3 Gentle Choices */}
              <div className="space-y-2">
                {hotspot.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playChime();
                        onSelectOption(hotspot.id, opt.id);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                        isSelected
                          ? 'bg-[#e7efe5] border-[#59775c] text-[#223925] shadow-sm'
                          : 'bg-[#fffdf9] border-[#ded0b9] text-[#3d2318] hover:border-[#9e7447] hover:bg-[#faf2e3]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-full shrink-0 flex items-center justify-center border text-xs font-semibold ${
                          isSelected
                            ? 'bg-[#547457] border-[#547457] text-white'
                            : 'border-[#c4b192] text-[#7c5838] bg-[#f8f2e6]'
                        }`}
                      >
                        {isSelected ? <Check className="w-3 h-3" /> : '•'}
                      </span>
                      <span className="text-[13.5px] sm:text-[14.5px] font-medium leading-snug">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Grandmother's warm feedback upon choice */}
              <AnimatePresence mode="wait">
                {selectedOption && (
                  <motion.div
                    key={selectedOption.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="rounded-xl bg-[#f5efe4] border border-[#c6ab82] p-3.5 sm:p-4 space-y-3"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.07em] text-[#7a4b25]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Lời bà chia sẻ</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#3d2217]">
                      {selectedOption.feedback}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 sm:px-5 bg-[#f2e8d6]/70 border-t border-[#dfd0b6] flex items-center justify-between gap-3">
              <span className="text-xs text-[#73533d]">
                {selectedOption
                  ? 'Cháu có thể chọn ý khác hoặc tiếp tục đọc sách'
                  : 'Chọn một gợi ý để nghe bà giải thích'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#556f58] hover:bg-[#465d49] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Tiếp tục đọc</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
