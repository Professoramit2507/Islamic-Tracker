
import React from "react";

const SurahCard = ({ surah, onClick }) => {
  return (
    <button
      onClick={() => onClick(surah.number)}
      className="w-full p-3.5 bg-slate-50/60 hover:bg-purple-50/30 rounded-xl border border-slate-100 hover:border-purple-200 transition-all flex items-center justify-between gap-4 text-left"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-950 font-mono font-bold text-xs flex items-center justify-center border border-purple-100/60 shrink-0">
          {surah.number}
        </div>

        <div className="space-y-0.5">
          <h4 className="text-sm font-black text-slate-800 font-serif">
            {surah.englishName}
          </h4>

          <p className="text-[11px] text-slate-400 font-medium">
            অর্থ:{" "}
            <span className="text-slate-500 italic">
              {surah.englishNameTranslation}
            </span>
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <span className="block text-lg font-serif font-bold text-purple-950">
          {surah.name}
        </span>

        <span className="block text-[9px] font-mono font-bold text-slate-400">
          {surah.numberOfAyahs} Ayahs
        </span>
      </div>
    </button>
  );
};

export default SurahCard;
