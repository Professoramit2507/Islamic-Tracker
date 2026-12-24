
import React from "react";
import { Play, Pause, Loader2 } from "lucide-react";

const AyahCard = ({
  ayah,
  surahNumber,
  isPlaying,
  audioLoading,
  onPlay,
}) => {
  const arabicText =
    surahNumber !== 1 &&
    surahNumber !== 9 &&
    ayah.number === 1
      ? ayah.arabic
          .replace(
            "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
            ""
          )
          .trim()
      : ayah.arabic;

  return (
    <div
      className={`p-4 rounded-xl border transition-all space-y-3 ${
        isPlaying
          ? "border-purple-300 bg-purple-50/40"
          : "border-slate-50 hover:border-purple-100/70 hover:bg-slate-50/30"
      }`}
    >
      <div className="flex flex-row-reverse items-start gap-4 justify-between">
        <div className="flex flex-col items-center gap-1.5 shrink-0 mt-1">
          <div className="w-6 h-6 rounded-full bg-purple-50 text-purple-900 font-mono text-[10px] font-bold flex items-center justify-center border border-purple-100">
            {ayah.number}
          </div>

          <button
            type="button"
            onClick={() => onPlay(ayah)}
            title={isPlaying ? "আয়াত থামান" : "আয়াত শুনুন"}
            aria-label={isPlaying ? "আয়াত থামান" : "আয়াত শুনুন"}
            className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isPlaying
                ? "bg-purple-900 text-white border-purple-900"
                : "bg-white text-purple-800 border-purple-200 hover:bg-purple-100"
            }`}
          >
            {isPlaying && audioLoading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-3 h-3" />
            ) : (
              <Play className="w-3 h-3 ml-0.5" />
            )}
          </button>
        </div>

        <p className="text-right text-xl font-serif font-bold text-slate-800 leading-relaxed tracking-wide select-none">
          {arabicText}
        </p>
      </div>

      <div className="pt-2 border-t border-dashed border-slate-100">
        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          <span className="text-purple-900/60 font-bold mr-1">
            [{ayah.number}]
          </span>{" "}
          {ayah.bangla}
        </p>
      </div>
    </div>
  );
};

export default AyahCard;
